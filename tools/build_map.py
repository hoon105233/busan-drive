import json,math,collections as C,heapq,gzip,struct,time
import numpy as np, shapely
from shapely.geometry import shape,Point,LineString,Polygon,box,MultiPolygon
from shapely.ops import unary_union
from shapely.strtree import STRtree
from PIL import Image,ImageDraw
T0=time.time()
def log(*a): print(round(time.time()-T0,1),*a,flush=True)
LON0,LAT0=129.1415,35.1535
KX=111320*math.cos(math.radians(LAT0))*1.0012; KY=110950
def P(c): return ((c[0]-LON0)*KX,-(c[1]-LAT0)*KY)   # x east, z south
def proj(g): return shapely.transform(g,lambda a:np.c_[(a[:,0]-LON0)*KX,-(a[:,1]-LAT0)*KY])
X0,Z1=P((129.1035,35.1303)); X1,Z0=P((129.1800,35.1745)); DOM=box(X0,Z0,X1,Z1)
log('domain m',round(X1-X0),round(Z1-Z0))
rd=lambda f:[json.loads(l) for l in open(f+'.jsonl')]
SEG=rd('segment'); INF=rd('infrastructure')
MAIN={'trunk','secondary','tertiary'}; ALL=MAIN|{'residential','unclassified','living_street','service'}
SPD={'trunk':80,'secondary':50,'tertiary':50,'residential':30,'unclassified':30,'living_street':20,'service':20}
# ---------- edges
edges=[]; npos={}
def cut(pts,cum,a,b):
    out=[]
    def at(d):
        i=min(max(np.searchsorted(cum,d)-1,0),len(pts)-2); L=cum[i+1]-cum[i]; t=(d-cum[i])/L if L>0 else 0
        return (pts[i][0]+(pts[i+1][0]-pts[i][0])*t,pts[i][1]+(pts[i+1][1]-pts[i][1])*t)
    out.append(at(a)); out+= [pts[i] for i in range(len(pts)) if a+.05<cum[i]<b-.05]; out.append(at(b)); return out
for s in SEG:
    p=s['properties']; c=p['class']
    if p['subtype']!='road' or c not in ALL or p['subclass'] in('parking_aisle','driveway'): continue
    fl=[(f,r['between'] or [0,1]) for r in p['road_flags'] or [] for f in r['values']]
    tun=[b for f,b in fl if f=='is_tunnel']
    if c=='service' and tun: continue
    pts=[P(q) for q in s['geometry']['coordinates']]
    cum=np.r_[0,np.cumsum([math.dist(a,b) for a,b in zip(pts,pts[1:])])]; L=cum[-1]
    if L<1: continue
    d=0; bad=False
    for r in p['access_restrictions'] or []:
        w=r['when'] or {}
        if r['access_type']=='denied' and not w.get('mode') and not w.get('using') and not w.get('during') and not w.get('vehicle'):
            if w.get('heading')=='backward': d=1
            elif w.get('heading')=='forward': d=-1
    lv=[(r['value'],[v*L for v in (r['between'] or [0,1])]) for r in p['level_rules'] or []]
    br=[[v*L for v in b] for f,b in fl if f=='is_bridge']
    sp=[(r['max_speed'] or {}).get('value') for r in p['speed_limits'] or []]; sp=[x for x in sp if x]
    cs=sorted((k['at']*L,k['connector_id']) for k in p['connectors'])
    tn=[[v*L for v in b] for b in tun] if c=='trunk' else []
    for (a,na),(b,nb) in zip(cs,cs[1:]):
        if b-a<.3: continue
        mid=(a+b)/2
        spans=[(a,na,b,nb)]
        for t in tn:
            new=[]
            for (u,nu,v,nv) in spans:
                if t[1]<=u or t[0]>=v: new.append((u,nu,v,nv));continue
                if t[0]>u+15: new.append((u,nu,t[0],f'{na}t{t[0]:.0f}'))
                if t[1]<v-15: new.append((t[1],f'{na}t{t[1]:.0f}',v,nv))
            spans=new
        for (u,nu,v,nv) in spans:
            q=cut(pts,cum,u,v)
            ls=LineString(q)
            if not DOM.contains(ls):
                if ls.length<5 or not DOM.intersects(ls): continue
                # clip long ones
                it=ls.intersection(DOM)
                if it.geom_type!='LineString' or it.length<30: continue
                if math.dist(it.coords[0],q[0])>.1: nu=nu+'c';u=u+ls.project(Point(it.coords[0]))
                if math.dist(it.coords[-1],q[-1])>.1: nv=nv+'d'
                q=list(it.coords)
            m=(u+v)/2
            e=dict(a=nu,b=nv,pts=q,dir=d,cls=c,link=p['subclass']=='link',name=(p['names'] or {}).get('primary') or '',spd=max(sp) if sp else (SPD[c] if p['subclass']!='link' else 40),
                   lv=[(k,[x-u for x in r]) for k,r in lv],br=[[x-u for x in r] for r in br])
            edges.append(e)
# 지하차도가 잘린 끝을 옆의 지상 도로로 이어 준다
CE=[(e,k) for e in edges if e['name']=='센텀시티지하도로' for k in('a','b') if 't' in e[k][-6:] ]
for e,k in CE:
    out_=(k=='b')==(e['dir']!=-1); p=e['pts'][-1] if k=='b' else e['pts'][0]; r=e['pts'][-2] if k=='b' else e['pts'][1]
    dx,dz=p[0]-r[0],p[1]-r[1];l=math.hypot(dx,dz);dx/=l;dz/=l;best=None
    for f in edges:
        if f is e or f['cls'] not in('secondary','tertiary') or any(x>0 for x,_ in f['lv']): continue
        for n,q,u in((f['a'],f['pts'][0],f['pts'][1]),(f['b'],f['pts'][-1],f['pts'][-2])):
            v=(q[0]-p[0],q[1]-p[1]);D_=math.hypot(*v);fw=v[0]*dx+v[1]*dz
            if 25<D_<260 and fw>.8*D_ and (best is None or D_<best[0]): best=(D_,n,q)
    if best:
        D_,n,q=best;c=(p[0]+dx*D_*.5,p[1]+dz*D_*.5);cv=[((1-t)**2*p[0]+2*t*(1-t)*c[0]+t*t*q[0],(1-t)**2*p[1]+2*t*(1-t)*c[1]+t*t*q[1]) for t in np.linspace(0,1,7)]
        edges.append(dict(a=e[k],b=n,pts=cv,dir=1 if out_ else -1,cls='trunk',link=True,name='',spd=40,lv=[],br=[]));print('  tunnel end joined',round(D_),out_)
# drop tiny disconnected components
def adj():
    A=C.defaultdict(list)
    for i,e in enumerate(edges): A[e['a']].append(i);A[e['b']].append(i)
    return A
A=adj(); seen={};comp=[]
for i in range(len(edges)):
    if i in seen: continue
    st=[i];seen[i]=len(comp);n=[]
    while st:
        k=st.pop();n.append(k)
        for nd in(edges[k]['a'],edges[k]['b']):
            for j in A[nd]:
                if j not in seen: seen[j]=len(comp);st.append(j)
    comp.append(n)
keep=set(k for n in comp if len(n)>=6 for k in n)
edges=[e for i,e in enumerate(edges) if i in keep]; A=adj(); log('edges',len(edges),'nodes',len(A))
for e in edges:
    if e['dir']==-1: e['pts']=e['pts'][::-1];e['a'],e['b']=e['b'],e['a'];L=LineString(e['pts']).length;e['lv']=[(k,[L-r[1],L-r[0]]) for k,r in e['lv']];e['br']=[[L-r[1],L-r[0]] for r in e['br']];e['dir']=1
    e['pts']=list(shapely.simplify(LineString(e['pts']),.25).coords)
def plain(e): return not any(k>0 for k,_ in e['lv']) and not e['br'] and e['cls']!='trunk'
gone=set();A=adj()
def rev(e): e['pts']=e['pts'][::-1];e['a'],e['b']=e['b'],e['a']
for n in list(A):
    I_=[j for j in A[n] if j not in gone]
    if len(I_)!=2 or I_[0]==I_[1]: continue
    e,f=edges[I_[0]],edges[I_[1]]
    if not(plain(e) and plain(f)) or any(e[k]!=f[k] for k in('cls','link','name','dir')) or (e['a']==e['b']) or (f['a']==f['b']): continue
    if e['dir']:
        if e['b']!=n: e,f=f,e;I_=I_[::-1]
        if e['b']!=n or f['a']!=n: continue
    else:
        if e['b']!=n: rev(e)
        if f['a']!=n: rev(f)
    if e['a']==f['b']: continue
    e['pts']=e['pts']+f['pts'][1:];e['b']=f['b'];e['spd']=min(e['spd'],f['spd']);e['lv']=[];gone.add(I_[1])
    A[f['b']]=[I_[0] if j==I_[1] else j for j in A[f['b']]]
edges=[e for i,e in enumerate(edges) if i not in gone];log('merged',len(gone),'left',len(edges))
def smooth(p,R):
    if len(p)<3: return p
    r=[p[0]]
    for i in range(1,len(p)-1):
        a,b,c=p[i-1],p[i],p[i+1];l1,l2=math.dist(a,b),math.dist(b,c)
        if l1<.01 or l2<.01: continue
        u=((b[0]-a[0])/l1,(b[1]-a[1])/l1);v=((c[0]-b[0])/l2,(c[1]-b[1])/l2);t=math.acos(max(-1,min(1,u[0]*v[0]+u[1]*v[1])))
        if t<.03 or t>2.2: r.append(b);continue
        d=min(.48*l1,.48*l2,R*math.tan(t/2));q0=(b[0]-u[0]*d,b[1]-u[1]*d);q1=(b[0]+v[0]*d,b[1]+v[1]*d);k=min(8,max(2,math.ceil(t/.07)))
        for j in range(k+1):
            w=j/k;r.append(((1-w)**2*q0[0]+2*w*(1-w)*b[0]+w*w*q1[0],(1-w)**2*q0[1]+2*w*(1-w)*b[1]+w*w*q1[1]))
    r.append(p[-1]);return r
for e in edges: e['pts']=smooth(e['pts'],{'trunk':160,'secondary':90,'tertiary':60}.get(e['cls'],16) if not e['link'] else 40)
A=adj()
# ---------- widths
LW=3.2
for e in edges:
    c=e['cls'];o=e['dir']
    if e['link']: n,w=(1,5.5)
    elif c=='trunk': n=3
    elif c=='secondary': n=3 if o else 2
    elif c=='tertiary': n=2 if o else 1
    else: n=1
    if not e['link']:
        if c in MAIN: w=(n*LW+1.2) if o else (2*n*LW+1.4)
        else: w={'residential':6.6,'unclassified':6.6,'living_street':5,'service':4.6}[c]
    e['n'],e['w']=n,w
L=[LineString(e['pts']) for e in edges]; tr=STRtree(L)
def hd(e,i=None):
    p=e['pts'];return math.atan2(p[-1][1]-p[0][1],p[-1][0]-p[0][0])
narrow=0
for i,e in enumerate(edges):
    if e['dir'] and e['cls'] in MAIN and not e['link']:
        m=L[i].interpolate(.5,True); best=99
        for j in tr.query(m.buffer(16)):
            f=edges[j]
            if j==i or not f['dir'] or f['link'] or f['cls'] not in MAIN or f['name']!=e['name']: continue
            if math.cos(hd(e)-hd(f))<-.8 and L[j].distance(m)>1: best=min(best,L[j].distance(m))
        if best<e['w']+.4 and not(e['cls']=='trunk' and any(k for k,_ in e['lv'])):
            narrow+=1; n=e['n']
            while n>1 and n*3.0+.6>best: n-=1
            e['n']=n; e['w']=max(min(e['w'],best-.2),n*2.9+.5,3.6)
log('narrowed',narrow)
# ---------- heights
def lvl(e,d):
    for k,r in e['lv']:
        if r[0]-.1<=d<=r[1]+.1: return k
    return 0
cand=[i for i,e in enumerate(edges) if any(k>0 for k,_ in e['lv'])]
target=C.defaultdict(float) # (edge,dist)->h
zs0,zs1=P((0,35.1555))[1],P((0,35.140))[1]
need=[]
for i in cand:
    e=edges[i]
    if e['cls']=='trunk':
        for k,r in e['lv']:
            if k<=0: continue
            a,b=max(r[0],0),min(r[1],L[i].length)
            def cont(n,i): # 다리가 다음 도로로 이어지는가
                return any(j!=i and any(k2==k and (r2[0]<2 if edges[j]['a']==n else r2[1]>L[j].length-2) for k2,r2 in edges[j]['lv']) for j in A[n])
            tr_=min(75,(b-a)*.35)
            if a>2 or not cont(e['a'],i): a+=tr_
            if b<L[i].length-2 or not cont(e['b'],i): b-=tr_
            for d in np.arange(a+8,b-7,1) if b-a>16 else ([(a+b)/2] if b>a else []):
                q=L[i].interpolate(d); h={1:7,2:13.5,3:19}[k]
                if e['name']=='광안대로': t_=min(max(min(q.y-zs0,zs1-q.y)/330+.5,0),1); h+={1:11,2:11,3:4}[k]*t_*t_*(3-2*t_)
                need.append((i,d,h))
    else:
        for j in tr.query(L[i]):
            if j==i or not L[j].crosses(L[i]): continue
            if {edges[j]['a'],edges[j]['b']}&{e['a'],e['b']}: continue
            for q in getattr(L[i].intersection(L[j]),'geoms',[L[i].intersection(L[j])]):
                if q.geom_type!='Point': continue
                d=L[i].project(q);k=lvl(e,d);kj=lvl(edges[j],L[j].project(q))
                if k>kj and edges[j]['cls'] in MAIN and L[i].length>150: # 짧은 다리를 억지로 올리면 둔덕이 되므로 평지로 둔다

                    for dd in np.linspace(-edges[j]['w'],edges[j]['w'],15): need.append((i,min(max(d+dd,0),L[i].length),6.2*(k-max(kj,0))))
log('height targets',len(need))
S=.055
# node distances via dijkstra on heights (max-envelope)
H=C.defaultdict(float);pq=[]
def push(n,h):
    if h>H[n]+1e-6: H[n]=h;heapq.heappush(pq,(-h,n))
byE=C.defaultdict(list)
for i,d,h in need:
    byE[i].append((d,h)); push(edges[i]['a'],h-S*d); push(edges[i]['b'],h-S*(L[i].length-d))
while pq:
    h,n=heapq.heappop(pq);h=-h
    if h<H[n]-1e-6: continue
    for j in A[n]:
        e=edges[j]; o=e['b'] if e['a']==n else e['a']; push(o,h-S*L[j].length)
bad=C.Counter()
# 도로망 전체를 3 m 간격 점으로 이어 놓고 함께 부드럽게 한다(교차점에서도 끊기지 않음)
ST=3; raised=[i for i,e in enumerate(edges) if H[e['a']]>0 or H[e['b']]>0 or i in byE]; rs=set(raised)
act=set(raised)
for _ in range(3):
    for i in list(act):
        for n in(edges[i]['a'],edges[i]['b']):
            for j in A[n]:
                if edges[j]['cls']=='trunk' or edges[j]['link']: act.add(j)
vid={};val=[];samp={}
def vn(n):
    if n not in vid: vid[n]=len(val);val.append(max(0,H[n]))
    return vid[n]
nb=[]
for i in act:
    e=edges[i];LL=L[i].length;k=max(1,round(LL/ST));ds=np.linspace(0,LL,k+1);ha,hb=H[e['a']],H[e['b']]
    ys=np.maximum(0,np.maximum(ha-S*ds,hb-S*(LL-ds)))
    if byE[i]:
        T_=np.array(byE[i]);ys=np.maximum(ys,(T_[:,1][None]-S*np.abs(ds[:,None]-T_[:,0][None])).max(1))
    ids=[vn(e['a'])]
    for y in ys[1:-1]: ids.append(len(val));val.append(float(y))
    ids.append(vn(e['b']));samp[i]=(ds,ids);h_=LL/k
    for p,q in zip(ids,ids[1:]): nb.append(0)
pin=np.zeros(len(val),bool)
for n,v in vid.items():
    if any(j not in act for j in A[n]): pin[v]=H[n]<=0
val=np.array(val);val=np.array(val)
# 얇은 판 스플라인: 높이 목표를 지키면서 굽힘을 최소로. 나란히 겹치는 연결로는 같은 높이로 묶는다
import scipy.sparse as sp
from scipy.sparse.linalg import spsolve
rows=[];rhs=[]
def eq(t,r): rows.append(t);rhs.append(r)
KS,KT,KN,KE,KP=14,1.2,.15,.012,60
def ang(e,n):
    p=e['pts'] if e['a']==n else e['pts'][::-1];q=LineString(p).interpolate(min(12,LineString(p).length));return math.atan2(q.y-p[0][1],q.x-p[0][0])
def oth(e,n): return e['b'] if e['a']==n else e['a']
for i in act:
    ds,ids=samp[i];h0=val[ids];has=bool(byE[i]);T_=np.array(byE[i]) if has else None
    for p,q in zip(ids,ids[1:]): eq([(p,1.2),(q,-1.2)],0)
    for p,q,r in zip(ids,ids[1:],ids[2:]): eq([(p,KS),(q,-2*KS),(r,KS)],0)
    for k,v in enumerate(ids):
        nd=has and np.abs(T_[:,0]-ds[k]).min()<2
        w=KN if nd else KE; eq([(v,w)],w*(T_[np.abs(T_[:,0]-ds[k])<3][:,1].max() if nd else h0[k]))
for n,v in vid.items():
    if pin[v]: eq([(v,KP)],0)
    I_=[j for j in A[n] if j in act]
    for x in range(len(I_)):
        for y in range(x):
            i,j=I_[x],I_[y]
            if math.cos(ang(edges[i],n)-ang(edges[j],n))<-.8:
                u=samp[i][1][1] if edges[i]['a']==n else samp[i][1][-2];w=samp[j][1][1] if edges[j]['a']==n else samp[j][1][-2];eq([(u,KS),(v,-2*KS),(w,KS)],0)
def chain(j,n):
    P=[];ids=[];tot=0;seen=set()
    while j is not None and j not in seen and tot<260:
        seen.add(j);e=edges[j];f=e['a']==n
        if j in act: ds,id_=samp[j]
        else: ds=np.linspace(0,L[j].length,max(2,int(L[j].length/3)));id_=[-1]*len(ds)
        o=range(len(ds)) if f else range(len(ds)-1,-1,-1)
        for k in o:
            P.append(L[j].interpolate(ds[k]).coords[0]);ids.append((id_[k],e['w']))
        tot+=L[j].length;m=oth(e,n);a0=ang(e,m);n=m;c=[(math.cos(ang(edges[k],n)-a0),k) for k in A[n] if k not in seen]
        j=min(c)[1] if c and min(c)[0]<-.8 else None
    return np.array(P),ids
ties=set()
for n in vid:
    I_=list(A[n])
    for i in I_:
        for j in I_:
            if i==j or i not in act or math.cos(ang(edges[i],n)-ang(edges[j],n))<.75: continue
            p,a_=chain(i,n);q,b_=chain(j,n)
            for k in range(len(p)):
                d=np.hypot(*(q-p[k]).T);m=int(d.argmin())
                if d[m]>(a_[k][1]+b_[m][1])/2+.6: break
                if a_[k][0]>=0 and a_[k][0]!=b_[m][0]: ties.add((a_[k][0],b_[m][0]))
for u,w in ties: eq([(u,KT)]+([(w,-KT)] if w>=0 else []),0)
ri=[];ci=[];vv=[]
for r,t in enumerate(rows):
    for c,w in t: ri.append(r);ci.append(c);vv.append(w)
M_=sp.csr_matrix((vv,(ri,ci)),shape=(len(rows),len(val)));val=np.maximum(spsolve((M_.T@M_).tocsc(),M_.T@np.array(rhs)),0)
PF={i:(samp[i][0],val[samp[i][1]]) for i in act}
import sys
for i in sorted(PF,key=lambda i:-np.abs(np.diff(PF[i][1])/np.diff(PF[i][0])).max())[:6]: print('  steep',edges[i]['name'],edges[i]['cls'],edges[i]['link'],round(L[i].length),round(float(np.abs(np.diff(PF[i][1])/np.diff(PF[i][0])).max()),3))
log('height ties',len(ties),'max grade',max(np.abs(np.diff(y)/np.diff(d)).max() for d,y in PF.values()))
def rdp(ds,ys,xy,ty,tx):
    keep={0,len(ds)-1};st=[(0,len(ds)-1)]
    while st:
        a,b=st.pop()
        if b-a<2: continue
        t=(ds[a+1:b]-ds[a])/(ds[b]-ds[a]);ey=np.abs(ys[a]+(ys[b]-ys[a])*t-ys[a+1:b])/ty;p=xy[a][None]+(xy[b]-xy[a])[None]*t[:,None];ex=np.hypot(*(p-xy[a+1:b]).T)/tx
        m=np.maximum(ey,ex);k=int(m.argmax())
        if m[k]>1: keep.add(a+1+k);st+=[(a,a+1+k),(a+1+k,b)]
    return sorted(keep)
for i,e in enumerate(edges):
    if i not in act or max(PF[i][1])<.05: e['y']=[0.]*len(e['pts']);continue
    ds,ys=PF[i];ys=ys.copy();ys[ys<.03]=0
    xy=np.array([L[i].interpolate(d).coords[0] for d in ds]);k=rdp(ds,ys,xy,.02,.05)
    e['pts']=[tuple(xy[q]) for q in k];e['y']=[round(float(ys[q]),3) for q in k]
    if max(ys)>1 and e['cls']!='trunk': bad[(e['name'],e['cls'],round(max(ys)))]+=1
'q' in sys.argv and sys.exit()
log('raised non-trunk',len(bad),bad.most_common(14))
for i,e in enumerate(edges): e['L']=L[i]=LineString(e['pts']); e['hi']=max(e['y'])
# ---------- junctions / signals
npos={}
for e in edges: npos[e['a']]=e['pts'][0];npos[e['b']]=e['pts'][-1]
ny={}
for e in edges: ny[e['a']]=e['y'][0];ny[e['b']]=e['y'][-1]
def mainE(e): return e['cls'] in MAIN and e['hi']<.5
jn=[n for n in A if sum(mainE(edges[j]) for j in A[n])>=3 and ny[n]<.3]
pt=STRtree([Point(npos[n]) for n in jn]); par={n:n for n in jn}
def fd(n):
    while par[n]!=n: n=par[n]
    return n
for i,n in enumerate(jn):
    for j in pt.query(Point(npos[n]).buffer(27)):
        if math.dist(npos[n],npos[jn[j]])<27: par[fd(n)]=fd(jn[j])
cl=C.defaultdict(set)
for n in jn: cl[fd(n)].add(n)
osm=[Point(P(i['geometry']['coordinates'])) for i in INF if i['properties']['class']=='traffic_signals']; ot=STRtree(osm)
sigs=[];SL=[];XW=[];NC={};WZ=[];SR=[];PUSH=[]
# 우회전 전용 길(교통섬 옆길)이 정지선 앞에서 갈라져 오른쪽 길로 이어지는가
wr_=lambda t:(t+math.pi)%(2*math.pi)-math.pi
def dir_at(e,at_b,off=0,ln=6): # 끝점에서 길 안쪽으로 향하는 각도
    p=LineString(e['pts'][::-1] if at_b else e['pts']);a=p.interpolate(min(off,p.length*.5));b=p.interpolate(min(off+ln,p.length));return math.atan2(b.y-a.y,b.x-a.x)
def road_walk(j,nb,lim,inward): # 교차로에서 멀어지며 같은 길을 따라간다
    cur=edges[j];d=0;R=[]
    while d<lim:
        d+=cur['L'].length;m=cur['b'] if nb else cur['a'];R.append((m,d));h=dir_at(cur,nb,0,8);best=None
        for q in A[m]:
            f=edges[q]
            if f is cur or f['link'] or f['dir'] and (f['b']==m)!=inward: continue
            c=math.cos(wr_(dir_at(f,f['b']==m,0,8)-h-math.pi))
            if c>.75 and (best is None or c>best[0]): best=(c,f,f['a']==m)
        if not best: break
        cur,nb=best[1],best[2]
    return R
def slip(j,at_b,off,legs):
    e=edges[j];h0=wr_(dir_at(e,at_b,off if off<e['L'].length*.6 else 0,15)+math.pi);base=dir_at(e,at_b,0,25);ex=[]
    for l in legs:
        if (l[0],l[1])==(j,at_b) or l[3]['dir'] and l[1] or l[3]['link']: continue
        if .7<=wr_(l[2]-base-math.pi)<2.6: ex.append((l,{m for m,_ in road_walk(l[0],not l[1],150,False)}))
    if not ex or e['link']: return None
    hit=set()
    for m,d in road_walk(j,not at_b,150,True):
        for q in A[m]:
            f=edges[q]
            if d>150 or not(f['link'] and f['dir'] and f['a']==m): continue
            if not -.3<wr_(dir_at(f,False)-h0)<1.6: continue
            L_=f['L'].length;n=f['b'];g=f;seen={m}
            while L_<200:
                k=[i for i,x in enumerate(ex) if n in x[1]]
                if k: hit|=set(k);break
                if n in seen: break
                seen.add(n);h=dir_at(g,True);o=[y for y in(edges[i] for i in A[n]) if y['dir'] and y['a']==n and y['link']]
                if not o: break
                g=max(o,key=lambda y:math.cos(wr_(dir_at(y,False)-h-math.pi)));L_+=g['L'].length;n=g['b']
    # 오른쪽 길이 여럿이면 직각에 가장 가까운 길이 옆길로 이어지는지 본다
    if hit: k=min(range(len(ex)),key=lambda i:abs(wr_(ex[i][0][2]-base-math.pi)-math.pi/2));return k in hit,[ex[i][0] for i in hit]
for e in edges: e['sig']=None
for ns in cl.values():
    legs=[]
    for n in ns:
        for j in A[n]:
            e=edges[j]
            if (e['a'] in ns) and (e['b'] in ns): continue
            if e['cls'] not in MAIN: continue
            at_b=e['b'] in ns; p=e['pts'][::-1] if at_b else e['pts']
            ln=LineString(p); q=ln.interpolate(min(25,ln.length)); ang=math.atan2(q.y-p[0][1],q.x-p[0][0])
            legs.append((j,at_b,ang,e))
    if not legs: continue
    cx=np.mean([npos[n][0] for n in ns]);cz=np.mean([npos[n][1] for n in ns])
    near=any(osm[k].distance(Point(cx,cz))<45 for k in ot.query(Point(cx,cz).buffer(45)))
    big=max(legs,key=lambda l:(l[3]['cls']=='secondary',l[3]['w']))
    ax=[abs(math.sin(l[2]-big[2]))>.6 for l in legs]
    full=[l for l in legs if not l[3]['link']]
    sec=any(l[3]['cls']=='secondary' for l in full)
    cross=[l for l,a in zip(legs,ax) if a and not l[3]['link']]
    if not(near or(sec and cross and len(full)>=3)): continue
    if not any(ax) or all(ax): continue
    sid=len(sigs); ap=[]
    RSIG=sid%2==0 and sum(l[3]['cls']=='secondary' and not l[3]['link'] for l in legs)>=4 # 큰길끼리 만나는 일부 교차로만 우회전 전용 차로와 우회전 신호등
    for l,a in zip(legs,ax):
        j,at_b,ang,e=l
        others=[m[3]['w'] for m,b in zip(legs,ax) if b!=a]
        inc=at_b or e['dir']==0
        off=min(max(others)/2+6 if others else 8, e['L'].length*.6)
        # push stop line back until clear of crossing roads
        ln=e['L'] if not at_b else LineString(e['pts'][::-1])
        cross_l=[m[3] for m,b in zip(legs,ax) if b!=a]
        while off<e['L'].length*.75 and off<40 and any(ln.interpolate(off).distance(m['L'])<m['w']/2+4.5 for m in cross_l): off+=1.5
        # 횡단보도와 정지선이 가로지르는 길 위로 나오지 않게 뒤로 민다(비스듬한 교차로는 횡단보도 양 끝까지 본다)
        off0_=off
        if not e['link']:
            inn=[(edges[q],0) for n in ns for q in A[n] if edges[q]['a'] in ns and edges[q]['b'] in ns]
            def crs(m,b2):
                h_=dir_at(m,b2,0,20);return abs(math.sin(h_-ang))>.5
            pv=unary_union([m['L'].buffer(m['w']/2+1.6,cap_style='flat') for m,b2 in [(l_[3],l_[1]) for l_ in legs if l_[0]!=j and not l_[3]['link']]+inn if m is not e and m['hi']<.5 and crs(m,b2)])
            lim_=min(46,e['L'].length*.72)
            def zeb(o): return shapely.ops.substring(ln,max(0,o-6.2),o).buffer(e['w']/2-.2,cap_style='flat')
            while off<lim_ and not pv.is_empty and zeb(off).intersects(pv): off+=.75
        PUSH.append((sid,round(off0_,1),round(off,1)))
        if inc:
            rel=lambda m:(m[2]-ang-math.pi+3*math.pi)%(2*math.pi)-math.pi
            mv=0
            for m in legs:
                if m[0]==j and m[1]==at_b: continue
                if m[3]['dir'] and m[1]: continue
                t_=rel(m); mv|=2 if abs(t_)<.7 else 4 if .7<=t_<2.6 else 1 if -2.6<t_<=-.7 else 0
            if mv&4 and mv!=4:
                sl_=slip(j,at_b,off,legs)
                if sl_: # 이미 옆길로 우회전했으므로 교차로 안에서는 우회전하지 않는다
                    if sl_[0]: mv&=~4;SR.append((sid,j,e['name']))
                    for m in sl_[1]:
                        t_=wr_(m[2]-ang);WZ.append(Polygon([(cx,cz)]+[(cx+75*math.cos(ang+t_*k/4),cz+75*math.sin(ang+t_*k/4)) for k in range(5)]))
            mv=mv or 2
            n_=e['n'];bay=0;LL_=e['L'].length
            if mv&1 and mv&6 and not e['dir'] and not e['link'] and e['cls'] in MAIN and LL_-off>62 and e['hi']<.05: bay=1
            nl=n_+bay;ln_=[0]*nl
            if nl==1: ln_=[mv]
            elif mv&2:
                for q in range(nl): ln_[q]=2
                if mv&1: ln_[0]=1 if bay or nl>=3 else 3
                if mv&4: ln_[-1]=4 if nl>=3 and e['cls']=='secondary' and RSIG else ln_[-1]|4
            elif mv==5:
                # 좌회전 차로 수는 들어갈 길의 차로 수를 넘지 않는다
                lt_=max([m[3]['n'] for m in legs if not(m[0]==j and m[1]==at_b) and not(m[3]['dir'] and m[1]) and -2.6<rel(m)<=-.7] or [1])
                for q in range(nl): ln_[q]=1 if q<min((nl+1)//2,lt_) else 4
            else: ln_=[mv]*nl
            if mv==1: ln_=[1]*nl
            ap.append((j,at_b,int(a),off,mv,sum(m<<(3*q) for q,m in enumerate(ln_)),bay))
            if bay: e.setdefault('bay',[]).append([at_b,off])
            e.setdefault('lm',[]).append((at_b,off,ln_,bay))
        e.setdefault('xw',[]).append((at_b,off));XW.append((len(sigs),j,int(at_b),off))
        if inc: e['sig']=(e['sig'] or [])+[(sid,int(a),off,at_b)]
    for n in ns: NC[n]=len(sigs)
    SL.append([(l[0],l[1],l[2]) for l in legs]);sigs.append((cx,cz,ap))
used=sum(any(math.dist((s[0],s[1]),o.coords[0])<50 for s in sigs) for o in osm if DOM.contains(o))
log('pushed',sum(b-a>.5 for _,a,b in PUSH),'of',len(PUSH),[p for p in PUSH if p[2]-p[1]>8]);log('slip lanes',len(SR),SR);log('signals',len(sigs),'osm covered',used,'of',sum(DOM.contains(o) for o in osm))
# 좌회전 대기 차로: 정지선 앞에서 길이 양쪽으로 1.5 m씩 넓어지고 중앙선이 옆으로 비켜난다
BH=1.5
for e in edges:
    b_=e.get('bay');
    if not b_: e['bay']=[];continue
    room=e['L'].length-sum(o for _,o in b_);
    for b in b_: k_=min(1,(room-6)/len(b_)/68); b+= [round(max(18,43*k_),1),round(25*k_,1)]
def bayj(e): # 양쪽 대기 차로가 가까우면 가운데를 좁히지 않고 중앙선을 비스듬히 잇는다
    if len(e['bay'])<2: return None
    a=next(b for b in e['bay'] if not b[0]);b=next(b for b in e['bay'] if b[0]);x0=a[1]+a[2];x1=e['L'].length-b[1]-b[2]
    return (x0,x1) if x1-x0<110 else None
def bayv(e,d):
    if bayj(e): return 1
    v=0
    for at_b,off,lb,lt in e['bay']:
        q=e['L'].length-d if at_b else d; v=max(v,min(1,max(0,(off+lb+lt-q)/lt)))
    return v*v*(3-2*v)
def bays(e,d):
    j=bayj(e)
    if j: t=min(1,max(0,(d-j[0])/(j[1]-j[0])));return BH*(1-2*t*t*(3-2*t))
    v=0;s=0
    for at_b,off,lb,lt in e['bay']:
        q=e['L'].length-d if at_b else d; t=min(1,max(0,(off+lb+lt-q)/lt))
        if t>v: v=t;s=-1 if at_b else 1
    return s*BH*v*v*(3-2*v)
def dens(e):
    r=set();j=bayj(e)
    if j: return sorted(round(x,2) for x in np.linspace(j[0],j[1],16) if 0<x<e['L'].length)
    for at_b,off,lb,lt in e['bay']:
        for q in np.linspace(off+lb,off+lb+lt,8): r.add(round(e['L'].length-q if at_b else q,2))
    return sorted(x for x in r if 0<x<e['L'].length)
log('bays',sum(len(e['bay']) for e in edges))
# ---------- polygons
def fix(g): return shapely.make_valid(g) if not g.is_valid else g
def load(f,cond): return [fix(proj(shape(d['geometry']))) for d in rd(f) if 'Polygon' in d['geometry']['type'] and cond(d['properties'])]
WIDE=box(X0-1800,Z0-2200,X1+1600,Z1+1400)
wat=unary_union([g.intersection(WIDE) for g in load('water',lambda p:p['class'] in('ocean','river','canal','water','pond'))])
land=WIDE.difference(wat)
log('land area km2',land.area/1e6)
green=unary_union([g for g in load('land_use',lambda p:p['subtype'] in('park','golf','horticulture','agriculture') or p['class'] in('grass','recreation_ground'))]+load('land',lambda p:p['subtype'] in('grass','shrub'))).intersection(DOM)
forest=unary_union(load('land',lambda p:p['subtype']=='forest')).intersection(DOM)
sand=unary_union(load('land',lambda p:p['class']=='beach')).buffer(3)
plaza=unary_union(load('land_use',lambda p:p['subtype']=='pedestrian')).intersection(DOM)
def ground_runs(e):
    r=[];cur=[]
    for p,y in zip(e['pts'],e['y']):
        if y<=.06: cur.append(p)
        else:
            if cur: cur.append(p);r.append(cur)
            cur=[]
    if len(cur)>1: r.append(cur)
    return [LineString(c) for c in r if len(c)>1]
gr=[];sw=[];swM=[]
for e in edges:
    for at_b,off,lb,lt in e['bay']: # 넓어진 부분
        g_=[];LL_=e['L'].length
        for q in [0,off+lb,*np.linspace(off+lb,off+lb+lt,8)[1:]]:
            d_=LL_-q if at_b else q;a_=e['L'].interpolate(d_).coords[0];b0=e['L'].interpolate(max(0,d_-.5)).coords[0];b1=e['L'].interpolate(min(LL_,d_+.5)).coords[0];l_=math.dist(b0,b1);nx_,nz_=-(b1[1]-b0[1])/l_,(b1[0]-b0[0])/l_;h_=e['w']/2+BH*bayv(e,d_);g_.append(((a_[0]+nx_*h_,a_[1]+nz_*h_),(a_[0]-nx_*h_,a_[1]-nz_*h_)))
        wd=[Polygon([p0[0],p1[0],p1[1],p0[1]]).buffer(.02) for p0,p1 in zip(g_,g_[1:]) if math.dist(p0[0],p1[0])>.05]
        # 굽은 길에서도 맞게 촘촘히
        if bayj(e): wd=[e['L'].buffer(e['w']/2+BH,cap_style='flat')]
        gr.append(unary_union([shapely.make_valid(q) for q in wd]).union(shapely.ops.substring(e['L'],*( (LL_-off-lb,LL_) if at_b else (0,off+lb))).buffer(e['w']/2+BH,cap_style='flat')))
        swM.append(gr[-1].buffer(3.2,join_style='mitre',cap_style='flat'))
    for ln in ([e['L']] if e['hi']<=.06 else ground_runs(e)):
        gr.append(ln.buffer(e['w']/2,cap_style='round',quad_segs=3))
        if e['cls'] in MAIN and e['cls']!='trunk': swM.append(ln.buffer(e['w']/2+3.2,cap_style='flat',join_style='mitre',mitre_limit=1.6))
        elif e['cls']!='trunk': sw.append(ln.buffer(e['w']/2+(3.2 if e['cls'] in MAIN else .9),cap_style='flat',join_style='mitre',mitre_limit=1.6))
road=unary_union(gr).buffer(.6,quad_segs=1).buffer(-.6,quad_segs=1)
# 교차로 모퉁이를 둥글게 깎는다
WZ=unary_union(WZ);ft=[];rt_=STRtree(list(getattr(road,'geoms',[road])))
RP=list(getattr(road,'geoms',[road]))
for n in A:
    I_=[edges[j] for j in A[n]]
    if len(I_)<3 or ny[n]>.05: continue
    m=sum(e['cls'] in MAIN and e['cls']!='trunk' for e in I_);r_=7 if m>=3 else 5 if m else 3.5
    if any(e['cls']=='trunk' for e in I_): r_=2.5
    c=Point(npos[n]);R_=max(e['w'] for e in I_)*.75+r_*1.6;d_=c.buffer(R_+r_*2)
    loc=unary_union([RP[k].intersection(d_) for k in rt_.query(d_)])
    f7=loc.buffer(r_,quad_segs=5).buffer(-r_,quad_segs=5).intersection(c.buffer(R_))
    if WZ.intersects(f7): f7=f7.difference(WZ).union(loc.buffer(1.2,quad_segs=4).buffer(-1.2,quad_segs=4).intersection(c.buffer(R_)))
    ft.append(f7)
road=unary_union([road]+[f.simplify(.08) for f in ft])
one=[e['L'].buffer(e['w']/2,cap_style='flat') for e in edges if e['dir'] and e['cls'] in('secondary','tertiary') and not e['link'] and e['hi']<=.06]
def noholes(g,a):
    gs=getattr(g,'geoms',[g]);return unary_union([Polygon(p.exterior,[h for h in p.interiors if Polygon(h).area>a]) for p in gs if p.geom_type=='Polygon'])
road=noholes(road,12).simplify(.12); side=noholes(unary_union(sw),40).simplify(.2)
sideM=noholes(unary_union(swM),40).simplify(.2)
med=unary_union(one).buffer(5,quad_segs=2).buffer(-5,quad_segs=2).difference(road.buffer(.05)).buffer(-.35).buffer(.35,join_style='mitre')
med=unary_union([p for p in getattr(med,'geoms',[med]) if p.area>8]).simplify(.1)
log('median ha',med.area/1e4)
log('road km2',road.area/1e6,'verts',shapely.get_num_coordinates(road),shapely.get_num_coordinates(side))
# ---------- terrain
import glob,os
W0,H0=WIDE.bounds[0],WIDE.bounds[1];G=45;nx=int((WIDE.bounds[2]-W0)/G)+1;nz=int((WIDE.bounds[3]-H0)/G)+1
dem={}
for f in glob.glob('dem/*.png'):
    a=np.asarray(Image.open(f).convert('RGB')).astype(float);dem[tuple(map(int,os.path.basename(f)[:-4].split('_')))]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
kx=sorted({k[0] for k in dem});ky=sorted({k[1] for k in dem});D=np.block([[dem[(x,y)] for x in kx] for y in ky])
from scipy.ndimage import gaussian_filter,map_coordinates
D=gaussian_filter(np.maximum(D,0),2)
gx,gz=np.meshgrid(W0+np.arange(nx)*G,H0+np.arange(nz)*G)
lon=gx/KX+LON0;lat=-gz/KY+LAT0;n=2**13
px=((lon+180)/360*n-kx[0])*256;py=((1-np.arcsinh(np.tan(np.radians(lat)))/math.pi)/2*n-ky[0])*256
E=map_coordinates(D,[py,px],order=1,mode='nearest')
allr=unary_union([l for l in L]); shapely.prepare(allr)
pts=shapely.points(gx.ravel(),gz.ravel()); dist=shapely.distance(pts,allr).reshape(gx.shape)
shapely.prepare(land);inl=shapely.contains(land,pts).reshape(gx.shape); dw=shapely.distance(pts,wat).reshape(gx.shape)
f=np.clip((dist-46)/110,0,1);f=f*f*(3-2*f)
HM=np.where(inl,np.maximum(E-5,0)*f*np.clip(dw/60,0,1),0)
outside=~shapely.contains(DOM,pts).reshape(gx.shape)
log('terrain',nx,nz,'max',HM.max())
def hAt(x,z):
    u=(x-W0)/G;v=(z-H0)/G;i,j=int(u),int(v)
    if not(0<=i<nx-1 and 0<=j<nz-1): return 0
    u-=i;v-=j;return (HM[j,i]*(1-u)+HM[j,i+1]*u)*(1-v)+(HM[j+1,i]*(1-u)+HM[j+1,i+1]*u)*v
# ---------- buildings
B=[]
for d in rd('building'):
    if d['geometry']['type']!='Polygon': continue
    p=d['properties'];nm=(p['names'] or {}).get('primary') or '';g=proj(shape(d['geometry'])); 
    h=p.get('height') or (p.get('num_floors') or 0)*3.4; ty=0
    c=g.centroid
    if not DOM.buffer(500).contains(c): continue
    LM={'벡스코 제1전시장':(26,2),'벡스코 제2전시장':(28,2),'벡스코 컨벤션홀':(24,2),'벡스코 오디토리움':(28,2),'Shinsegae':(58,3),'롯데백화점':(60,3),'빅루프':(-1,4),'스몰루프':(-1,4),'시네마운틴':(34,3),'비프힐':(22,3),'누리마루 APEC 하우스':(14,5),'The Bay 101':(12,3),'영상산업센터':(48,1)}
    if nm in LM: h,ty=LM[nm]
    elif g.area>20000 and math.dist((c.x,c.y),P((129.16884,35.16045)))<60: h,ty=30,3
    elif h<48:
        if g.area<45 or not DOM.contains(c) or g.area>9000: continue
        r=(math.sin(c.x*12.9+c.y*78.2)*43758.5)%1
        if h<=0: h=(2+int(r*3.2) if g.area<260 else 3+int(r*4) if g.area<900 else 3+int(r*3))*3.1+.6
        if g.buffer(-.4).intersects(road): continue
        ty=6
    else: ty=1 if h>125 else 0
    if ty not in(4,) and road.intersects(g.buffer(-1)): 
        if g.intersection(road).area>.15*g.area or ty<2: continue
    if ty==4:
        if nm=='스몰루프' and any(b[2]==4 and b[5]==nm for b in B): continue
    g=g.simplify(1.2 if g.area<8000 else 2.5) if ty!=6 else g.simplify(.9)
    if g.geom_type!='Polygon' or g.area<(40 if ty==6 else 60): continue
    B.append([hAt(c.x,c.y),h,ty,list(shapely.geometry.polygon.orient(g,1).exterior.coords)[:-1],g,nm])
cx,cz=P((129.16884,35.16045))
pod=[b for b in B if math.dist((b[4].centroid.x,b[4].centroid.y),(cx,cz))<60 and b[4].area>20000]
if pod:
    rr=pod[0][4].minimum_rotated_rectangle.exterior.coords;a,b=max(zip(rr,rr[1:]),key=lambda q:math.dist(*q));t=math.atan2(b[1]-a[1],b[0]-a[0]);LL=math.dist(a,b)
    for k,h in((-.3,339),(0.02,333),(.33,411)):
        x,z=cx+math.cos(t)*k*LL,cz+math.sin(t)*k*LL
        poly=[(x+22*math.cos(q)*(1+.12*math.cos(3*q)),z+22*math.sin(q)*(1+.12*math.cos(3*q))) for q in np.linspace(0,2*math.pi,13)[:-1]]
        B.append([0,h,1,poly,Polygon(poly),'엘시티'])
log('buildings',len(B),'verts',sum(len(b[3]) for b in B),'LCT',bool(pod),C.Counter(b[2] for b in B))
# ---------- tiles
TS=500; tiles=C.defaultdict(lambda:[[],[],[]]) # verts, idx
ox,oz=WIDE.bounds[0],WIDE.bounds[1]
def key(x,z): return(int((x-ox)//TS),int((z-oz)//TS))
def add(k,vs,idx,c):
    t=tiles[k];b=len(t[0]);t[0]+= [(x,z,u,c) for x,z,u in vs]; t[1]+=[b+i for i in idx]
def poly_layer(g,c,region):
    shapely.prepare(g);x0,z0,x1,z1=region.bounds
    for i in range(int((x0-ox)//TS),int((x1-ox)//TS)+1):
        for j in range(int((z0-oz)//TS),int((z1-oz)//TS)+1):
            b=box(ox+i*TS,oz+j*TS,ox+i*TS+TS,oz+j*TS+TS)
            if not g.intersects(b): continue
            q=shapely.set_precision(g.intersection(b),.02)
            for pg in getattr(q,'geoms',[q]):
                if pg.geom_type!='Polygon' or pg.area<.05: continue
                vm={};vs=[];ix=[]
                for tri in shapely.constrained_delaunay_triangles(pg).geoms:
                    cs=list(tri.exterior.coords)[:3]
                    if (cs[1][0]-cs[0][0])*(cs[2][1]-cs[0][1])-(cs[1][1]-cs[0][1])*(cs[2][0]-cs[0][0])>0: cs=cs[::-1]
                    for p in cs:
                        if p not in vm: vm[p]=len(vs);vs.append((p[0],p[1],0))
                        ix.append(vm[p])
                add((i,j),vs,ix,c)
lands=land.simplify(1.5)
poly_layer(lands,0,land); poly_layer(green.intersection(lands).simplify(.6),1,DOM); poly_layer(forest.intersection(lands).simplify(1),11,DOM)
poly_layer(sand.simplify(.5),2,DOM); poly_layer(plaza.simplify(.5),3,DOM); poly_layer(noholes(side.union(road),0) if 0 else side,4,DOM); poly_layer(road,5,DOM)
log('ground polys',sum(len(t[0]) for t in tiles.values()))
def raised():
    walk=unary_union([sideM.difference(road)]).buffer(-.05).buffer(.05); walk=unary_union([p for p in getattr(walk,'geoms',[walk]) if p.geom_type=='Polygon' and p.area>1.5]).difference(med.buffer(.02))
    up=unary_union([walk,med.buffer(.01)]);n=0
    for g,inner,c in((walk,.22,19),(med,.22,16)):
        core=g.difference(road.buffer(inner,join_style='mitre',quad_segs=2)).simplify(.03);poly_layer(g.simplify(.04),15,DOM);poly_layer(core.simplify(.08),c,DOM)
    near=road.buffer(.12)
    for pg in getattr(walk,'geoms',[walk]) :pass
    WL=[]
    for g in(walk,med):
        for pg in getattr(g,'geoms',[g]):
            if pg.geom_type!='Polygon': continue
            pg=shapely.geometry.polygon.orient(pg,1)
            for rg in [pg.exterior,*pg.interiors]:
                c=list(LineString(rg.coords).simplify(.06).coords);WL+=[(p,q) for p,q in zip(c,c[1:]) if math.dist(p,q)>.05]
    md=shapely.points([((p[0]+q[0])/2,(p[1]+q[1])/2) for p,q in WL]);shapely.prepare(near);ok=shapely.contains(near,md)
    for (p,q),o in zip(WL,ok):
        if o: WALLS.append((p,q))
    return up
WALLS=[]
# marks: strips along polyline
elev=[] # elevated marks: list of (verts(x,y,z,u,c), idx)
def offs(p,o):
    n=len(p);r=[]
    for i in range(n):
        a=p[max(i-1,0)];b=p[min(i+1,n-1)];dx,dz=b[0]-a[0],b[1]-a[1];l=math.hypot(dx,dz) or 1
        k=1
        if 0<i<n-1:
            d1=(p[i][0]-a[0],p[i][1]-a[1]);l1=math.hypot(*d1) or 1
            k=1/max(.5,(d1[0]*dx+d1[1]*dz)/l1/l)
        r.append((p[i][0]-dz/l*o*k,p[i][1]+dx/l*o*k))   # +o = right side of travel (x east,z south)
    return r
CUT=None # 이 안에는 차선을 그리지 않는다(교차로 안쪽, 갈라지는 길이 겹치는 곳)
def strip(p,o,w,c,a=0,b=0,ys=None,ex=(),us=1):
    """p polyline, trimmed a from start,b from end"""
    if CUT is None or ys is not None: return strip_(p,o,w,c,a,b,ys,ex,us)
    ln=LineString(p);L_=ln.length
    if L_-a-b<2: return
    ds=np.unique(np.r_[np.arange(a,L_-b,1.0),L_-b]);q=[ln.interpolate(x).coords[0] for x in ds];q0=[ln.interpolate(max(0,x-.3)).coords[0] for x in ds];q1=[ln.interpolate(min(L_,x+.3)).coords[0] for x in ds]
    P=[]
    for x,m,s,t in zip(ds,q,q0,q1):
        l=math.dist(s,t) or 1;v=o(x) if callable(o) else o;P.append((m[0]-(t[1]-s[1])/l*v,m[1]+(t[0]-s[0])/l*v))
    ok=~shapely.contains_xy(CUT,[u[0] for u in P],[u[1] for u in P])
    if ok.all(): return strip_(p,o,w,c,a,b,ys,ex,us)
    i=0
    while i<len(ds):
        if not ok[i]: i+=1;continue
        j=i
        while j+1<len(ds) and ok[j+1]: j+=1
        if ds[j]-ds[i]>4: strip_(p,o,w,c,float(ds[i]),float(L_-ds[j]),ys,ex,us)
        i=j+1
def strip_(p,o,w,c,a=0,b=0,ys=None,ex=(),us=1):
    """p polyline, trimmed a from start,b from end"""
    ln=LineString(p);L_=ln.length
    if L_-a-b<2: return
    d=0;q=[];hh=[]
    cum=[0]
    for s,t in zip(p,p[1:]): cum.append(cum[-1]+math.dist(s,t))
    ds=[a]+[x for x in sorted(cum+list(ex)) if a+.3<x<L_-b-.3]+[L_-b]
    q=[ln.interpolate(x).coords[0] for x in ds]
    if callable(o): O_=[o(x) for x in ds];l=[offs(q,O_[i]-w/2)[i] for i in range(len(q))];r=[offs(q,O_[i]+w/2)[i] for i in range(len(q))]
    else: l=offs(q,o-w/2);r=offs(q,o+w/2)
    if us!=1: ds=[x*us for x in ds]
    if ys is None:
        for i in range(len(q)-1):
            k=key((q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2)
            add(k,[(*l[i],ds[i]),(*r[i],ds[i]),(*l[i+1],ds[i+1]),(*r[i+1],ds[i+1])],[0,2,1,1,2,3],c)
    else:
        hh=np.interp(ds,cum,ys)
        elev.append(([(l[i][0],hh[i],l[i][1],ds[i],c) for i in range(len(q))]+[(r[i][0],hh[i],r[i][1],ds[i],c) for i in range(len(q))],len(q)))
def cross_quad(e,at_b,off,depth,c,lo,hi):
    """quad across road from lateral lo..hi, beginning off from end, depth away"""
    p=e['pts'][::-1] if at_b else e['pts'];ln=LineString(p)
    if off+depth>ln.length: return
    a=ln.interpolate(off).coords[0];b=ln.interpolate(off+depth).coords[0];dx,dz=(b[0]-a[0])/depth,(b[1]-a[1])/depth
    f=lambda q,o:(q[0]-dz*o,q[1]+dx*o)
    vs=[(*f(a,lo),0),(*f(a,hi),hi-lo),(*f(b,lo),0),(*f(b,hi),hi-lo)]
    add(key(*a),vs,[0,2,1,1,2,3],c)
def arrow(e,at_b,d,o,m):
    """차로 화살표. d: 화살표 꼬리 위치, o: 진행 방향 오른쪽 거리, m: 1 좌 2 직 4 우"""
    a=e['L'].interpolate(d).coords[0];b=e['L'].interpolate(max(0,min(e['L'].length,d+(1 if at_b else -1)))).coords[0];l=math.dist(a,b)
    if l<.5: return
    dx,dz=(b[0]-a[0])/l,(b[1]-a[1])/l
    def tri(P): add(key(*a),[(a[0]+dx*y-dz*(x+o),a[1]+dz*y+dx*(x+o),0) for x,y in P],[0,1,2] if len(P)==3 else [0,1,2,0,2,3],6)
    sh=.09
    if m==8:
        P=[(0,0),(.75,2.5),(0,5),(-.75,2.5)];Q=[(0,.75),(.5,2.5),(0,4.25),(-.5,2.5)]
        for i in range(4): j=(i+1)%4;tri([P[i],P[j],Q[j],Q[i]])
        return
    if m&2: tri([(-sh,0),(sh,0),(sh,3.4),(-sh,3.4)]);tri([(-.42,3.3),(.42,3.3),(0,5.2)])
    for bit,s in((1,-1),(4,1)):
        if not m&bit: continue
        y0=1.0 if m&2 else 2.6
        if not m&2: tri([(-sh,0),(sh,0),(sh,y0+.1),(-sh,y0+.1)])
        tri([(-s*sh,y0-.1),(s*sh,y0-.1),(s*.55,y0+.75),(s*.55,y0+1.05)]);tri([(s*.5,y0+.35),(s*.5,y0+1.45),(s*1.15,y0+.9)])
def trim(e,n):
    m=0
    for at_b,off in e.get('xw',[]):
        if (e['b'] if at_b else e['a'])==n: m=max(m,off+.2)
    if m: return m
    o=[edges[j] for j in A[n] if edges[j] is not e]
    if len(o)<2: return 0
    p=e['pts'] if e['a']==n else e['pts'][::-1]
    a0=math.atan2(p[1][1]-p[0][1],p[1][0]-p[0][0]);best=0
    for f in o:
        if f['cls'] not in MAIN and e['cls'] in MAIN: continue
        q=f['pts'] if f['a']==n else f['pts'][::-1];a1=math.atan2(q[1][1]-q[0][1],q[1][0]-q[0][0]);s=abs(math.sin(a1-a0))
        if s>.35: best=max(best,f['w']/2/s+1)
        elif math.cos(a1-a0)>0: best=max(best,min(25,(f['w']+e['w'])/2/max(s,.12)*.6))
    return min(best,30)
# 신호 교차로 안쪽: 정지선 끝점들을 감싼 다각형
JZ=[]
for s_,legs_ in enumerate(SL):
    P=[]
    for j,at_b,an in legs_:
        e=edges[j];fo=next((o2 for b2,o2 in e.get('xw',[]) if b2==at_b),None)
        if fo is None: continue
        q=e['L'].length-fo if at_b else fo;a=e['L'].interpolate(max(0,q-.5)).coords[0];b=e['L'].interpolate(min(e['L'].length,q+.5)).coords[0];l=math.dist(a,b) or 1;h=e['w']/2+BH*bayv(e,q);m=((a[0]+b[0])/2,(a[1]+b[1])/2)
        P+=[(m[0]-(b[1]-a[1])/l*h*s,m[1]+(b[0]-a[0])/l*h*s) for s in(-1,1)]
    JZ.append(shapely.MultiPoint(P).convex_hull.buffer(-.4) if len(P)>5 else Polygon())
JT=STRtree(JZ);PR={'trunk':0,'secondary':1,'tertiary':2}
def cuts(i):
    """(가운데선·차로선용, 가장자리선용) 지우는 곳"""
    e=edges[i];z=[JZ[k] for k in JT.query(e['L']) if not JZ[k].is_empty];lo=[];hi=[]
    for n in(e['a'],e['b']):
        ns={n}|{m for j in A[n] if edges[j]['L'].length<30 for m in(edges[j]['a'],edges[j]['b'])}
        near=Point(npos[n]).buffer(75)
        for j in {j for m in ns for j in A[m]}:
            f=edges[j]
            if j==i or f['cls'] not in MAIN or f['hi']>.06: continue
            g=f['L'].buffer(f['w']/2-.45,cap_style='flat').intersection(near);hi.append(g)
            pk=lambda x,k:(x['link'],PR.get(x['cls'],3),-x['w'],k)
            if pk(f,j)<pk(e,i): lo.append(g)
    u=lambda q:(lambda v:(shapely.prepare(v),v)[1] if not v.is_empty else None)(unary_union(q)) if q else None
    return u(z+lo),u(z+hi)
for i_,e in enumerate(edges):
    if e['cls'] not in MAIN: continue
    C1,C2=cuts(i_) if e['hi']<=.06 else (None,None);CUT=C1
    ta,tb=trim(e,e['a']),trim(e,e['b']); ys=e['y'] if e['hi']>.06 else None; w=e['w'];n=e['n']
    lw=(w-(.8 if e['dir'] else 1.2))/(n if e['dir'] else 2*n); e['lw']=lw
    if e['link']:
        CUT=C2;strip(e['pts'],-w/2+.35,.13,6,ta,tb,ys);strip(e['pts'],w/2-.35,.13,6,ta,tb,ys);continue
    lm=e.get('lm',[])
    if e['dir']:
        CUT=C2;strip(e['pts'],-w/2+.3,.16,7,ta,tb,ys);strip(e['pts'],w/2-.3,.15,6 if e['cls']=='trunk' else 7,ta,tb,ys);CUT=C1
        so=min([25+o for b_,o,_,_ in lm if b_]+[0 if not lm else 99]) if lm and ys is None else tb
        so=max(so,tb) if lm and ys is None else tb
        for k in range(1,n):
            strip(e['pts'],-w/2+.4+k*lw,.13,8,ta,so,ys)
            if so>tb+3: strip(e['pts'],-w/2+.4+k*lw,.13,6,max(ta,e['L'].length-so),tb,ys) # 정지선 앞은 실선
    else:
        ex=dens(e) if e['bay'] else ();cv=(lambda d:bays(e,d)) if e['bay'] else (lambda d:0);wv=(lambda d:BH*bayv(e,d)) if e['bay'] else (lambda d:0);V=bool(e['bay'])
        for s in(-.17,.17): strip(e['pts'],(lambda d,s=s:cv(d)+s) if V else s,.15,7,ta,tb,ys,ex)
        for s in(-1,1):
            CUT=C2;strip(e['pts'],(lambda d,s=s:s*(w/2-.3+wv(d))) if V else s*(w/2-.3),.15,7,ta,tb,ys,ex);CUT=C1
            inc=[o for b_,o,_,_ in lm if b_==(s>0)];so=(25+inc[0]) if inc and ys is None and e['L'].length>70 else 0
            for k in range(1,n):
                f_=(lambda d,s=s,k=k:s*(.2+k*lw+wv(d))) if V else s*(.2+k*lw)
                x0_,x1_=(ta,max(tb,so)) if s>0 else (max(ta,so),tb)
                strip(e['pts'],f_,.13,8,x0_,x1_,ys,ex)
                if so: strip(e['pts'],f_,.13,6,*((max(ta,e['L'].length-so),tb) if s>0 else (ta,max(tb,e['L'].length-so))),ys,ex)
        for at_b,off,lb,lt in e['bay']: # 대기 차로와 직진 차로 사이 실선
            s=1 if at_b else -1;f_=lambda d,s=s:s*(.2+wv(d));LL_=e['L'].length
            strip(e['pts'],f_,.13,6,*((LL_-off-lb-4,tb) if at_b else (ta,LL_-off-lb-4)),ys,ex)
    if ys is None:
        for at_b,off in e.get('xw',[]):
            inc=at_b or not e['dir'];b_=BH*bayv(e,e['L'].length-off if at_b else off);c_=bays(e,e['L'].length-off if at_b else off)*(1 if at_b else -1)
            cross_quad(e,at_b,max(off-6.2,.5),4,10,-w/2+.3-b_,w/2-.3+b_)
            if inc:
                # cross_quad는 교차로에서 바깥을 보는 방향이므로 들어오는 차의 오른쪽은 -쪽
                lo,hi=(-w/2+.3,w/2-.3) if e['dir'] else (-w/2+.3-b_,-.3-c_)
                cross_quad(e,at_b,off,.5,6,lo,hi)
        for at_b,off,ln_,bay in lm:
            for q,m in enumerate(ln_):
                for back in(6,34):
                    if off+back+7>e['L'].length*.92: continue
                    d_=e['L'].length-off-back if at_b else off+back;b_=BH*bayv(e,d_)
                    if bay and q==0:
                        if back+7>next(b[2] for b in e['bay'] if b[0]==at_b): continue
                        o=.1
                    else: k=q-bay;o=(-w/2+.4+(k+.5)*lw) if e['dir'] else .2+(k+.5)*lw+b_
                    arrow(e,at_b,d_,o,m)
                # 횡단보도 예고 마름모
                d0=off+58
                if not(bay and q==0) and d0+6<e['L'].length*.8:
                    d_=e['L'].length-d0 if at_b else d0;k=q-bay;o=(-w/2+.4+(k+.5)*lw) if e['dir'] else .2+(k+.5)*lw+BH*bayv(e,d_);arrow(e,at_b,d_,o,8)
for e in edges:
    if 'lw' not in e: e['lw']=e['w']/2 if e['dir']==0 else e['w']
CUT=None
# 좌회전 유도선: 차가 도는 길과 같은 식(직선-곡선-직선)으로 그리고, 횡단보도 위에는 그리지 않는다
def gpath(p0,d0,p1,d1,kk=0):
    X=d0[0]*d1[1]-d0[1]*d1[0];x,z=p1[0]-p0[0],p1[1]-p0[1];A_=(x*d1[1]-z*d1[0])/(X or 1);B_=-(x*d0[1]-z*d0[0])/(X or 1);T=[]
    ok=abs(X)>.3 and A_>1.5 and B_>1.5;q0,q1=p0,p1
    if ok:
        c=min(A_,B_,30*math.tan(math.atan2(abs(X),d0[0]*d1[0]+d0[1]*d1[1])/2));q0=(p0[0]+d0[0]*(A_-c),p0[1]+d0[1]*(A_-c));q1=(p1[0]-d1[0]*(B_-c),p1[1]-d1[1]*(B_-c));k=c*.57
        if A_-c>.5: T.append(p0)
    else: k=math.dist(p0,p1)*.39
    k1=k2=k
    if ok and kk: q0,q1,T,k1,k2,c=p0,p1,[],A_*kk,B_*kk,B_ # 마주 보는 좌회전과 떨어지도록 정지선부터 완만하게 돈다
    for t in np.linspace(0,1,17): c_=((1-t)**3,3*t*(1-t)**2,3*t*t*(1-t),t**3);T.append(tuple(c_[0]*q0[i]+c_[1]*(q0[i]+d0[i]*k1)+c_[2]*(q1[i]-d1[i]*k2)+c_[3]*q1[i] for i in(0,1)))
    if ok and B_-c>.5: T.append(p1)
    return T
ng=nc_=nk_=0;GD=C.defaultdict(list);LTK=C.defaultdict(list)
for sid,(cx,cz,ap) in enumerate(sigs):
    for j,at_b,ph,off,mv,lm_,bay in ap:
        e=edges[j]
        if not mv&1 or e['link'] or e['hi']>.06 or (lm_&7)not in(1,3,7): continue
        d_=e['L'].length-off if at_b else off;a=e['L'].interpolate(d_).coords[0];b=e['L'].interpolate(d_+(-3 if at_b else 3)).coords[0];l=math.dist(a,b);dx,dz=(a[0]-b[0])/l,(a[1]-b[1])/l
        o=.1 if bay else(-e['w']/2+.4+e['lw']/2 if e['dir'] else .2+e['lw']/2);p0=(a[0]-dz*o,a[1]+dx*o);best=None
        for k,kb,an in SL[sid]:
            f=edges[k]
            if (k==j and kb==at_b) or(f['dir'] and kb) or f['link']: continue
            t=(an-math.atan2(dz,dx)+3*math.pi)%(2*math.pi)-math.pi
            if not -2.6<t<=-.7: continue
            fo=next((o2 for b2,o2 in f.get('xw',[]) if b2==kb),8);fo=min(fo,f['L'].length*.8);q_=f['L'].length-fo if kb else fo;c=f['L'].interpolate(q_).coords[0];c2=f['L'].interpolate(q_+(-2 if kb else 2)).coords[0];l=math.dist(c,c2)
            ux,uz=(c2[0]-c[0])/l,(c2[1]-c[1])/l;o2=-f['w']/2+.4+f['lw']/2 if f['dir'] else .2+f['lw']/2+BH*bayv(f,q_);sc=abs(t+math.pi/2)
            if best is None or sc<best[0]: best=(sc,c,(ux,uz),f,q_)
        if not best: continue
        _,c,u,f,q_=best;m_=[(lm_>>(3*q))&7 for q in range(e['n']+bay)];nl_=0
        while nl_<len(m_) and m_[nl_]&1: nl_+=1
        nl_=max(1,min(nl_,f['n']));v0=BH*bayv(e,d_)
        # 좌회전 차로의 왼쪽 끝부터 오른쪽 끝까지, 차로 경계마다 들어갈 차로의 경계로 이어 준다
        def ein(k): return ([-1.3,.2+BH]+[.2+BH+q*e['lw'] for q in range(1,9)])[k] if bay else(-e['w']/2+.4+k*e['lw'] if e['dir'] else .2+v0+k*e['lw'])
        eo=lambda k:-f['w']/2+.4+k*f['lw'] if f['dir'] else .2+BH*bayv(f,q_)+k*f['lw']
        pt=lambda o1,o2,kk=0,a=a,c=c,u=u,dx=dx,dz=dz:LineString(gpath((a[0]-dz*o1,a[1]+dx*o1),(dx,dz),(c[0]-u[1]*o2,c[1]+u[0]*o2),u,kk))
        mk=lambda kk,pt=pt,n=nl_,ei=[ein(k) for k in range(nl_+1)],eo_=[eo(k) for k in range(nl_+1)]:(pt((ei[0]+ei[1])/2,(eo_[0]+eo_[1])/2,kk),[pt(ei[k],eo_[k],kk) for k in range(n+1)])
        LTK[sid].append([j,at_b,ph,mk,math.atan2(dz,dx),0,False])
        if lm_&7==7: continue
        mid=pt((ein(0)+ein(1))/2,(eo(0)+eo(1))/2);GD[sid].append((mid,ph,[pt(ein(k),eo(k)) for k in range(nl_+1)],e['n']+bay,(e,at_b,off,(ein(0)+ein(1))/2)));ng+=1
# 마주 보는 좌회전끼리: 폭까지 겹치지 않는 가장 자연스러운 곡선을 고르고, 안 되면 신호를 나눠 따로 돌게 한다
SHAPE={};nb_=ns_=0
def band(mk,kk): ed=mk(kk)[1];return shapely.make_valid(Polygon(list(ed[0].coords)+list(ed[-1].coords)[::-1]))
def rad(mk,kk): # 가장 급한 곳의 반지름
    p=np.array(mk(kk)[0].coords);d=np.diff(p,axis=0);l=np.hypot(*d.T);h=np.arctan2(d[:,1],d[:,0]);t=np.abs((np.diff(h)+np.pi)%(2*np.pi)-np.pi);return float(min((l[1:]+l[:-1])/2/np.maximum(t,1e-3)))
for sid,q_ in LTK.items():
    for t in q_: # 너무 급하게 꺾이는 곳은 완만한 모양으로
        if rad(t[3],0)<5:
            k=max((.6,.5,.4,.33),key=lambda k:rad(t[3],k))
            if rad(t[3],k)>rad(t[3],0)+.4: t[5]=k
        if rad(t[3],t[5])<4: log('  tight',sid,edges[t[0]]['name'],round(rad(t[3],0),1),t[5],round(rad(t[3],t[5]),1))
    for i,a_ in enumerate(q_):
        for b_ in q_[:i]:
            if a_[2]!=b_[2] or math.cos(a_[4]-b_[4])>-.6: continue
            gap=lambda x,y:band(a_[3],x).distance(band(b_[3],y)) or -band(a_[3],x).intersection(band(b_[3],y)).area
            if gap(a_[5],b_[5])>1: continue
            nb_+=1;best=max(((gap(k,k)>.25)*(10+20*min(1,gap(k,k))+min(rad(a_[3],k),rad(b_[3],k),7)+k) or gap(k,k)/100,k) for k in(.6,.55,.5,.45,.4,.35,.3));a_[5]=b_[5]=best[1]
            if best[0]<10: ns_+=1;a_[6]=b_[6]=True;log('  split',sid,round(gap(best[1],best[1]),1))
    for t in q_:
        if t[5]: SHAPE[sid,t[0],t[1]]=round(t[5]*100)+(100 if t[6] else 0)
log('left pairs overlapping',nb_,'still',ns_)
for sid,gs in GD.items():
    # 바꾼 곡선으로 유도선을 다시 만든다. 신호를 나눈 곳은 한쪽만 그린다
    n_=[]
    for g in gs:
        t=next(t for t in LTK[sid] if (edges[t[0]] is g[4][0] and t[1]==g[4][1]))
        if t[5]: m_,ed_=t[3](t[5]);g=(m_,g[1],ed_,*g[3:])
        n_.append((g,t))
    sp=[g for g,t in n_ if t[6]];gs=[g for g,t in n_ if not t[6] or g is max(sp,key=lambda x:x[0].length)]
    Z=[]
    for j,at_b,an in SL[sid]:
        e=edges[j]
        for b2,o2 in e.get('xw',[]):
            if b2!=at_b: continue
            a_,b_=(e['L'].length-o2-.3,e['L'].length-max(.5,o2-6.7)) if at_b else (max(.5,o2-6.7),o2+.3);Z.append(shapely.ops.substring(e['L'],max(0,a_),b_).buffer(e['w']/2+BH,cap_style='flat'))
    Z=unary_union(Z);col=[];cp=None
    big=any(edges[l[0]]['cls']=='secondary' for l in SL[sid])
    for g,ph,ed,nl_,(e,at_b,off,mo) in sorted(gs,key=lambda t:-t[0].length):
        parts=[q for q in shapely.get_parts(g.difference(Z)) if q.length>3]
        if len(parts)>1: nk_+=1;continue # 다른 횡단보도를 가로지르면 길이 헷갈리므로 그리지 않는다
        # 색깔 유도선은 넓은 교차로에서 마주 보는 두 방향까지만, 방향마다 다른 색으로. 정지선 앞 내 차로에도 같은 색을 칠해 어느 색을 따라갈지 알게 한다
        if big and sum(q.length for q in parts)>20 and len(col)<2 and cp in(None,ph):
            cp=ph;col.append(g);nc_+=1;k_=20+len(col)%2
            for q in parts: strip(list(q.coords),0,.5,k_,0,0,None)
            LL_=e['L'].length
            en_=min([32]+[b[2]-1 for b in e['bay'] if b[0]==at_b])
            if LL_-off>40 and en_>19: strip(e['pts'],mo if at_b else -mo,.5,k_,*((LL_-off-en_,off+13) if at_b else (off+13,LL_-off-en_)),None)
        for h in ed if nl_>1 else ed[-1:]:
            for q in shapely.get_parts(h.difference(Z)):
                if q.length>1.5: strip(list(q.coords),0,.15,8,.2,0,None,(),4)
log('skipped guides',nk_)
log('colour guides',nc_)
log('left guides',ng)
RZ=raised()
for p,q in WALLS: add(key((p[0]+q[0])/2,(p[1]+q[1])/2),[(*p,0),(*q,0)],[],17);k_=tiles[key((p[0]+q[0])/2,(p[1]+q[1])/2)];n_=len(k_[0]);add(key((p[0]+q[0])/2,(p[1]+q[1])/2),[(*p,0),(*q,0)],[-2,-1,0,0,-1,1],18)
log('kerb walls',len(WALLS))
log('kinds',sorted(C.Counter(v[3] for t in tiles.values() for v in t[0]).items()))
log('marks',sum(len(t[0]) for t in tiles.values()),'elev strips',len(elev))
# ---------- elevated structure
EV=[];EI=[];RAIL=[]
EL=[i for i,e in enumerate(edges) if e['hi']>.06]
eb=[L[i].buffer(edges[i]['w']/2-.15,cap_style='flat') for i in EL];et=STRtree(eb)
def quad(a,b,c,d,col):
    k=len(EV);EV.extend([(*a,0,col),(*b,0,col),(*c,0,col),(*d,0,col)]);EI.extend([k,k+1,k+2,k+2,k+1,k+3])
pill=[]
def yat(j,q):
    P=edges[j]['pts'];return np.interp(L[j].project(q),np.r_[0,np.cumsum([math.dist(a,b) for a,b in zip(P,P[1:])])],edges[j]['y'])
for i in EL:
    e=edges[i];p=[];y=[]
    for (a_,b_,ya,yb) in zip(e['pts'],e['pts'][1:],e['y'],e['y'][1:]):
        k_=max(1,math.ceil(math.dist(a_,b_)/14))
        for q_ in range(k_): p.append((a_[0]+(b_[0]-a_[0])*q_/k_,a_[1]+(b_[1]-a_[1])*q_/k_));y.append(ya+(yb-ya)*q_/k_)
    p.append(e['pts'][-1]);y.append(e['y'][-1]);w=e['w']/2+.35;l=offs(p,-w);r=offs(p,w);cum=0
    for s in range(len(p)-1):
        if y[s]<=.02 and y[s+1]<=.02: continue
        y0,y1=y[s],y[s+1];A_=(l[s][0],y0,l[s][1]);B_=(r[s][0],y0,r[s][1]);C_=(l[s+1][0],y1,l[s+1][1]);D_=(r[s+1][0],y1,r[s+1][1])
        quad(A_,C_,B_,D_,5)
        dn=lambda q,t:(q[0],max(q[1]-t,0 if t>5 else -.1),q[2]); emb=max(y0,y1)<3.2
        t=9 if emb else 1.3
        quad(A_,dn(A_,t),C_,dn(C_,t),13);quad(C_ if 0 else B_,D_,dn(B_,t),dn(D_,t),13)
        if not emb: quad(dn(A_,t),dn(B_,t),dn(C_,t),dn(D_,t),14)
        for sd,(u,v) in((-1,(A_,C_)),(1,(B_,D_))):
            m=Point((u[0]+v[0])/2,(u[2]+v[2])/2);my=(y0+y1)/2;blk=False
            for q in et.query(m):
                j=EL[q]
                if j!=i and eb[q].contains(m) and abs(np.interp(L[j].project(m),np.r_[0,np.cumsum([math.dist(a,b) for a,b in zip(edges[j]['pts'],edges[j]['pts'][1:])])],edges[j]['y'])-my)<1.6: blk=True
            if not blk and my>.5 or (not blk and not road.contains(m)):
                up=lambda q:(q[0],q[1]+.95,q[2]); quad(u,v,up(u),up(v),12)
        sl_=math.dist(p[s],p[s+1]);cum+=sl_
        while cum>38:
            cum-=38;f_=1-cum/sl_ if sl_ else 0;f_=min(max(f_,0),1);yy=y0+(y1-y0)*f_;pp=(p[s][0]+(p[s+1][0]-p[s][0])*f_,p[s][1]+(p[s+1][1]-p[s][1])*f_)
            if yy<=4: continue
            q=Point(pp); under=any(abs(0)==0 and L[j].distance(q)<edges[j]['w']/2+1.4 for j in tr.query(q.buffer(12)) if j!=i and yat(j,q)<yy-3)
            if not (road.contains(q) or under): pill.append((pp[0],yy-1.3,pp[1],math.atan2(p[s+1][1]-p[s][1],p[s+1][0]-p[s][0]),e['w']))
for vs,nn in elev:
    pass
MV=[];MI=[]
for vs,nn in elev:
    k=len(MV);MV+=vs
    for i in range(nn-1): MI+=[k+i,k+i+1,k+nn+i,k+nn+i,k+i+1,k+nn+i+1]
log('elevated verts',len(EV),len(MV),'pillars',len(pill))
# coast walls
CW=[]
cb=lands.boundary.intersection(DOM.buffer(1500))
for g in getattr(cb,'geoms',[cb]):
    if g.geom_type!='LineString': continue
    c=list(g.simplify(2).coords)
    for a,b in zip(c,c[1:]): CW.append((*a,*b))
log('coast',len(CW))
# ---------- mask
MS=4;mw=int((X1-X0)/MS)+1;mh=int((Z1-Z0)/MS)+1;im=Image.new('L',(mw,mh),0);dr=ImageDraw.Draw(im)
def fill(g,v):
    for p in getattr(g,'geoms',[g]):
        if p.geom_type!='Polygon':continue
        dr.polygon([((x-X0)/MS-.5,(z-Z0)/MS-.5) for x,z in p.exterior.coords],fill=v)
        for h in p.interiors: pass
M=np.zeros((mh,mw),np.uint8);mx,mz=np.meshgrid(X0+(np.arange(mw)+.5)*MS,Z0+(np.arange(mh)+.5)*MS);mp=shapely.points(mx.ravel(),mz.ravel())
def inside(g): shapely.prepare(g);return shapely.contains(g,mp).reshape(mh,mw)
M[~inside(land)]=1
for b in B:
    if b[2]!=4: fill(b[4],1)
M|=np.asarray(im)
hh=np.array([hAt(x,z) for x,z in zip(mx.ravel(),mz.ravel())]).reshape(mh,mw);M[hh>1.2]=1
gsurf=unary_union([road,side,sideM]).buffer(1.5);M[inside(gsurf)]=0
M[0,:]=M[-1,:]=1;M[:,0]=M[:,-1]=1
log('mask blocked',M.mean())
# 칸 가운데가 보도 안쪽 0.4 m에 들 때만 턱으로 본다(차로 쪽으로 번지지 않게)
RZ_=RZ.buffer(-.4);nx_r,nz_r=int(X1-X0)+1,int(Z1-Z0)+1;RA=np.zeros((nz_r,nx_r),bool)
for p in getattr(RZ_,'geoms',[RZ_]):
    if p.geom_type!='Polygon' or p.is_empty: continue
    for q in shapely.get_parts(shapely.make_valid(p)):
        a,b_,c,d_=q.bounds;i0,i1=max(0,int(a-X0-.5)),min(nx_r-1,int(c-X0+.5));j0,j1=max(0,int(b_-Z0-.5)),min(nz_r-1,int(d_-Z0+.5))
        for ja in range(j0,j1+1,200):
            for ia in range(i0,i1+1,200):
                gx_,gz_=np.meshgrid(np.arange(ia,min(i1,ia+199)+1),np.arange(ja,min(j1,ja+199)+1));sub=q.intersection(box(X0+ia-1,Z0+ja-1,X0+ia+202,Z0+ja+202)) if i1-i0>200 or j1-j0>200 else q
                if sub.is_empty: continue
                shapely.prepare(sub);RA[gz_,gx_]|=shapely.contains_xy(sub,X0+gx_+.5,Z0+gz_+.5)
RM=np.packbits(RA,axis=1);RD=(nx_r,nz_r);log('raised mask',RD,RM.size)
# ---------- trees & lamps
trees=[];lamps=[];bu=STRtree([b[4] for b in B]);shapely.prepare(road);rng=np.random.default_rng(1)
def blockd(q): return any(B[k][4].distance(q)<2 for k in bu.query(q.buffer(2)))
for e in edges:
    if e['cls'] not in('secondary','tertiary') or e['hi']>.06 or e['link']: continue
    LL=e['L'].length
    for d in np.arange(9,LL-8,18):
        a=e['L'].interpolate(d).coords[0];b=e['L'].interpolate(d+1).coords[0];dx,dz=b[0]-a[0],b[1]-a[1]
        for s in((1,) if e['dir'] else(1,-1)):
            o=s*(e['w']/2+1.5);q=Point(a[0]-dz*o,a[1]+dx*o)
            if road.contains(q) or road.distance(q)<.7 or not land.contains(q) or blockd(q): continue
            k=int(d/18)
            if k%3==1: lamps.append((q.x,0,q.y,math.atan2(-s*dx,s*dz)))
            else: trees.append((q.x,q.y,1 if '해변' in e['name'] or 'APEC' in e['name'] or '마린시티' in e['name'] else 0))
for i in EL:
    e=edges[i]
    if e['cls']!='trunk': continue
    for d in np.arange(20,e['L'].length,36):
        a=e['L'].interpolate(d).coords[0];b=e['L'].interpolate(min(d+1,e['L'].length)).coords[0];l=math.dist(a,b) or 1;dx,dz=(b[0]-a[0])/l,(b[1]-a[1])/l;o=e['w']/2+.35
        y=np.interp(d,np.r_[0,np.cumsum([math.dist(p,q) for p,q in zip(e['pts'],e['pts'][1:])])],e['y'])
        if y>2: lamps.append((a[0]-dz*o,float(y),a[1]+dx*o,math.atan2(-dx,dz)))
fp=forest.intersection(DOM)
for g in getattr(fp,'geoms',[fp]):
    if g.geom_type!='Polygon':continue
    for _ in range(min(400,int(g.area/900))):
        x0,z0,x1,z1=g.bounds;q=Point(rng.uniform(x0,x1),rng.uniform(z0,z1))
        if g.contains(q) and road.distance(q)>4 and land.contains(q): trees.append((q.x,q.y,2))
log('trees',len(trees),'lamps',len(lamps))
# ---------- 정류장·전봇대·세워 둔 차
prk=[];poles=[];stops=[];sideP=side;shapely.prepare(sideP);shapely.prepare(land);RT=STRtree([e['L'] for e in edges]);pts_=[]
def rect(x,z,t,hw,hl):
    c,s=math.cos(t),math.sin(t);return Polygon([(x+c*a-s*b,z+s*a+c*b) for a,b in((hl,hw),(hl,-hw),(-hl,-hw),(-hl,hw))])
def okcar(x,z,t,m=.25,walk=True):
    q=rect(x,z,t,.95+m,2.3+m)
    if hAt(x,z)>.35 or road.intersects(q) or (walk and sideP.intersects(q)) or not land.contains(q) or not DOM.contains(q): return False
    return not any(B[k][4].intersects(q) for k in bu.query(q))
near_=C.defaultdict(list)
def free(x,z,d):
    a,b=int(x//8),int(z//8)
    return not any(math.dist((x,z),p)<d for i in(-1,0,1) for j in(-1,0,1) for p in near_[a+i,b+j])
def addp(x,z,t,d):
    if free(x,z,d): prk.append((x,z,t));near_[int(x//8),int(z//8)].append((x,z));return True
for d in rd('infrastructure'):
    p=d['properties'];g=proj(shape(d['geometry']))
    if p.get('class')=='parking' and g.geom_type=='Polygon' and DOM.contains(g) and g.area>120:
        r=g.minimum_rotated_rectangle.exterior.coords;a,b=max(zip(r,r[1:]),key=lambda q:math.dist(*q));t=math.atan2(b[1]-a[1],b[0]-a[0]);c,s_=math.cos(t),math.sin(t);o=g.centroid;R=math.dist(a,b);n=0
        for row in range(-12,13):
            y=(row//2)*16.4+(2.6 if row%2 else 7.8)
            for i in range(int(-R/2/2.55),int(R/2/2.55)+1):
                if rng.random()>.68 or n>70: continue
                xx=o.x+c*i*2.55-s_*y;zz=o.y+s_*i*2.55+c*y;T=t+math.pi/2+(math.pi if rng.random()<.3 else 0)
                if g.contains(rect(xx,zz,T,.9,2.2)) and okcar(xx,zz,T,.05,False) and addp(xx,zz,T,2.4): n+=1
    if p.get('class')=='bus_stop':
        if not DOM.contains(g): continue
        best=None
        for k in RT.query(g.buffer(24)):
            e=edges[k]
            if e['hi']>.06 or e['link'] or e['cls'] not in('secondary','tertiary','residential','unclassified'): continue
            D_=e['L'].distance(g)+(0 if e['cls'] in('secondary','tertiary') else 8)
            if best is None or D_<best[0]: best=(D_,e)
        if not best: continue
        e=best[1];d0=e['L'].project(g);d0=min(max(d0,min(25,e['L'].length/2)),max(e['L'].length-25,e['L'].length/2));a=e['L'].interpolate(max(0,d0-.5)).coords[0];b=e['L'].interpolate(d0+.5).coords[0];l=math.dist(a,b) or 1;dx,dz=(b[0]-a[0])/l,(b[1]-a[1])/l;sg_=1 if e['dir'] or (g.x-a[0])*-dz+(g.y-a[1])*dx>0 else -1
        for ex in(1.7,2.3,3,3.8,4.8):
            o=sg_*(e['w']/2+ex);x,z=a[0]-dz*o,a[1]+dx*o;t=math.atan2(dz*sg_,dx*sg_);q=rect(x,z,t,.75,2.2)
            if not road.intersects(q) and land.contains(q) and not any(B[k][4].intersects(q) for k in bu.query(q)) and hAt(x,z)<.5 and all(math.dist((x,z),s[:2])>30 for s in stops): stops.append((x,z,t));break
for e in edges:
    if e['hi']>.06 or e['link'] or e['cls'] not in('residential','unclassified','living_street','service'): continue
    LL=e['L'].length
    if LL<18: continue
    def at(d,o):
        a=e['L'].interpolate(d).coords[0];b=e['L'].interpolate(min(LL,d+.6)).coords[0];a0=e['L'].interpolate(max(0,d-.6)).coords[0];l=math.dist(a0,b) or 1;dx,dz=(b[0]-a0[0])/l,(b[1]-a0[1])/l;return a[0]-dz*o,a[1]+dx*o,math.atan2(dz,dx)
    dn=0
    for s in(1,-1):
        d=8+rng.random()*4
        while d<LL-8:
            x,z,t=at(d,s*(e['w']/2+1.3))
            if rng.random()<.62 and okcar(x,z,t,.12): addp(x,z,t+(math.pi if s<0 else 0),4.7)
            d+=5.7+(rng.random()<.2)*6
    if e['cls']=='service': continue
    last=None
    for d in np.arange(6,LL-4,30):
        for s in(1,-1):
            x,z,t=at(d,s*(e['w']/2+.45));q=Point(x,z)
            if road.distance(q)<.2 or not land.contains(q) or not DOM.contains(q) or not free(x,z,3.0) or any(B[k][4].distance(q)<.3 for k in bu.query(q.buffer(1))) or any(math.dist((x,z),p[:2])<14 for p in poles[-400:]): continue
            poles.append((x,z,t,1 if last is not None and d-last<34 else 0));last=d;break
log('parked',len(prk),'poles',len(poles),'stops',len(stops))
# ---------- output
bio=bytearray();man={}
def put(name,arr):
    while len(bio)%4: bio.append(0)
    a=np.asarray(arr);man[name]=[len(bio),int(a.size),{'uint16':'u2','int16':'i2','uint8':'u1','float32':'f4','uint32':'u4','int32':'i4'}[a.dtype.name]];bio.extend(a.tobytes())
tl=[]
tv=[];ti=[]
for k,(v,ix,_) in sorted(tiles.items()):
    x0,z0=ox+k[0]*TS,oz+k[1]*TS
    a=np.zeros((len(v),4),np.uint16);va=np.array(v)
    a[:,0]=np.clip(np.round((va[:,0]-x0+80)*80),0,65535);a[:,1]=np.clip(np.round((va[:,1]-z0+80)*80),0,65535);a[:,2]=np.round((va[:,2]%1000)*50).astype(int)%65536;a[:,3]=va[:,3]
    ii=np.array(ix,np.uint32);tl.append([round(x0-80,2),round(z0-80,2),sum(map(len,tv)),len(v),sum(map(len,ti)),len(ii)]);tv.append(a);ti.append(ii)
put('tv',np.concatenate(tv));put('ti',np.concatenate(ti))
def pack(V): a=np.array(V,np.float32);return a
put('ev',pack(EV));put('ei',np.array(EI,np.uint32));put('mv',pack(MV));put('mi',np.array(MI,np.uint32))
put('hm',np.round(HM*10).astype(np.uint16));put('mask',np.packbits(M))
put('coast',np.array(CW,np.float32));put('pill',np.array(pill,np.float32));put('trees',np.array(trees,np.float32));put('lamps',np.array(lamps,np.float32))
put('park',np.array(prk,np.float32));put('poles',np.array(poles,np.float32));put('stops',np.array(stops,np.float32))
names=sorted({e['name'] for e in edges});ni={n:i for i,n in enumerate(names)};nid={n:i for i,n in enumerate(A)}
ep=[];eh=[]
for e in edges:
    eh+= [nid[e['a']],nid[e['b']],len(ep)//3,len(e['pts']),e['dir'],e['n'],round(e['w']*100),round(e['lw']*100),ni[e['name']],e['spd'],['trunk','secondary','tertiary','residential','unclassified','living_street','service'].index(e['cls']),int(e['link'])]
    for (x,z),y in zip(e['pts'],e['y']): ep+=[x,y,z]
put('eh',np.array(eh,np.int32));put('ep',np.array(ep,np.float32))
bh=[];bp=[]
for b in B:
    bh+=[b[0],b[1],b[2],len(b[3])]
    for x,z in b[3]: bp+=[x,z]
put('bh',np.array(bh,np.float32));put('bp',np.round(np.array(bp)*8).astype(np.int16))
nw=sum(len(b[3]) for b in B);wx=np.zeros((nw,2));k=0
for b in B:
    P_=b[3]
    for i,(x,z) in enumerate(P_):
        x2,z2=P_[(i+1)%len(P_)];l=math.dist((x,z),(x2,z2)) or 1;nx_,nz__=(z2-z)/l,-(x2-x)/l;mx_,mz_=(x+x2)/2,(z+z2)/2
        if b[4].contains(Point(mx_+nx_*.3,mz_+nz__*.3)): nx_,nz__=-nx_,-nz__
        wx[k]=(mx_+nx_*5.5,mz_+nz__*5.5);k+=1
bf=shapely.dwithin(road,shapely.points(wx),4.5);log('street walls',int(bf.sum()),'of',nw);put('bf',bf.astype(np.uint8))
sg=[];sa=[]
for sid_,(x,z,ap) in enumerate(sigs):
    sg+=[x,z,len(sa)//8,len(ap)]
    for j,at_b,ph,off,mv,lm_,bay in ap: sa+=[j,int(at_b),ph,off,mv,lm_,bay,SHAPE.get((sid_,j,at_b),0)]
put('rz',RM);put('xw',np.array([v for t in XW for v in t],np.float32));put('nc',np.array([NC.get(n,-1) for n in A],np.int32))
put('by',np.array([v for i,e in enumerate(edges) for b in e['bay'] for v in(i,int(b[0]),b[1],b[2],b[3])],np.float32))
put('sg',np.array(sg,np.float32));put('sa',np.array(sa,np.float32))
man['meta']=dict(tiles=tl,names=names,hm=[round(W0,2),round(H0,2),G,nx,nz],mask=[round(X0,2),round(Z0,2),MS,mw,mh],rz=[round(X0,2),round(Z0,2),*RD],dom=[round(v,1) for v in DOM.bounds],nodes=len(nid),wide=[round(v,1) for v in WIDE.bounds])
js=json.dumps(man,ensure_ascii=False,separators=(',',':')).encode()
raw=struct.pack('<I',len(js))+js;raw+=b' '*((4-len(raw)%4)%4)
out=gzip.compress(raw+bytes(bio),9);os.makedirs('game/public',exist_ok=True);open('game/public/busan.bin','wb').write(out)
log('bin KB',len(out)//1024,'raw KB',(len(raw)+len(bio))//1024)
# debug picture
if 1:
    sc=.35;im=Image.new('RGB',(int((X1-X0)*sc),int((Z1-Z0)*sc)),(40,70,110));d=ImageDraw.Draw(im);t=lambda c:[((x-X0)*sc,(z-Z0)*sc) for x,z in c]
    for g,cc in((lands,(200,200,190)),(green,(140,190,130)),(forest,(100,150,100)),(sand,(240,220,160)),(side,(170,170,170)),(road,(70,70,75))):
        for p in getattr(g,'geoms',[g]):
            if p.geom_type=='Polygon':
                d.polygon(t(p.exterior.coords),fill=cc)
                if g is road or g is side:
                    for h in p.interiors:d.polygon(t(h.coords),fill=(200,200,190))
    for b in B:d.polygon(t(b[3]),fill=(150,120,160))
    for i in EL:d.line(t(L[i].coords),fill=(255,120,0),width=4)
    for s in sigs:x,z=t([s[:2]])[0];d.ellipse([x-5,z-5,x+5,z+5],fill=(255,0,0))
    im.save('dbg.png')
