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
sigs=[]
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
    for l,a in zip(legs,ax):
        j,at_b,ang,e=l
        others=[m[3]['w'] for m,b in zip(legs,ax) if b!=a]
        inc=at_b or e['dir']==0
        off=min(max(others)/2+6 if others else 8, e['L'].length*.6)
        # push stop line back until clear of crossing roads
        ln=e['L'] if not at_b else LineString(e['pts'][::-1])
        cross_l=[m[3] for m,b in zip(legs,ax) if b!=a]
        while off<e['L'].length*.75 and off<40 and any(ln.interpolate(off).distance(m['L'])<m['w']/2+4.5 for m in cross_l): off+=1.5
        if inc:
            ap.append((j,at_b,int(a),off))
        e.setdefault('xw',[]).append((at_b,off))
        if inc: e['sig']=(e['sig'] or [])+[(sid,int(a),off,at_b)]
    sigs.append((cx,cz,ap))
used=sum(any(math.dist((s[0],s[1]),o.coords[0])<50 for s in sigs) for o in osm if DOM.contains(o))
log('signals',len(sigs),'osm covered',used,'of',sum(DOM.contains(o) for o in osm))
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
gr=[];sw=[]
for e in edges:
    for ln in ([e['L']] if e['hi']<=.06 else ground_runs(e)):
        gr.append(ln.buffer(e['w']/2,cap_style='round',quad_segs=3))
        if e['cls']!='trunk': sw.append(ln.buffer(e['w']/2+(3.2 if e['cls'] in MAIN else .9),cap_style='flat',join_style='mitre',mitre_limit=1.6))
road=unary_union(gr).buffer(.6,quad_segs=1).buffer(-.6,quad_segs=1)
def noholes(g,a):
    gs=getattr(g,'geoms',[g]);return unary_union([Polygon(p.exterior,[h for h in p.interiors if Polygon(h).area>a]) for p in gs if p.geom_type=='Polygon'])
road=noholes(road,12).simplify(.12); side=noholes(unary_union(sw),40).simplify(.2)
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
poly_layer(sand.simplify(.5),2,DOM); poly_layer(plaza.simplify(.5),3,DOM); poly_layer(side,4,DOM); poly_layer(noholes(unary_union([road.buffer(.24,join_style='mitre').intersection(noholes(unary_union(sw),40))]),0).simplify(.12),15,DOM); poly_layer(road,5,DOM)
log('ground polys',sum(len(t[0]) for t in tiles.values()))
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
def strip(p,o,w,c,a=0,b=0,ys=None):
    """p polyline, trimmed a from start,b from end"""
    ln=LineString(p);L_=ln.length
    if L_-a-b<2: return
    d=0;q=[];hh=[]
    cum=[0]
    for s,t in zip(p,p[1:]): cum.append(cum[-1]+math.dist(s,t))
    ds=[a]+[x for x in cum if a+.3<x<L_-b-.3]+[L_-b]
    q=[ln.interpolate(x).coords[0] for x in ds]
    l=offs(q,o-w/2);r=offs(q,o+w/2)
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
for e in edges:
    if e['cls'] not in MAIN: continue
    ta,tb=trim(e,e['a']),trim(e,e['b']); ys=e['y'] if e['hi']>.06 else None; w=e['w'];n=e['n']
    lw=(w-(.8 if e['dir'] else 1.2))/(n if e['dir'] else 2*n); e['lw']=lw
    if e['link']:
        strip(e['pts'],-w/2+.35,.13,6,ta,tb,ys);strip(e['pts'],w/2-.35,.13,6,ta,tb,ys);continue
    if e['dir']:
        strip(e['pts'],-w/2+.3,.14,7,ta,tb,ys);strip(e['pts'],w/2-.3,.13,6,ta,tb,ys)
        for k in range(1,n): strip(e['pts'],-w/2+.4+k*lw,.13,8,ta,tb,ys)
    else:
        for s in(-.17,.17): strip(e['pts'],s,.13,7,ta,tb,ys)
        for s in(-1,1):
            strip(e['pts'],s*(w/2-.3),.13,6,ta,tb,ys)
            for k in range(1,n): strip(e['pts'],s*(.2+k*lw),.13,8,ta,tb,ys)
    if ys is None:
        for at_b,off in e.get('xw',[]):
            inc=at_b or not e['dir']
            cross_quad(e,at_b,max(off-4.6,.5),3.4,10,-w/2+.3,w/2-.3)
            if inc:
                lo,hi=(-w/2+.3,w/2-.3) if e['dir'] else (-w/2+.3,-.3)
                cross_quad(e,at_b,off,.45,6,lo,hi)
for e in edges:
    if 'lw' not in e: e['lw']=e['w']/2 if e['dir']==0 else e['w']
log('marks',sum(len(t[0]) for t in tiles.values()),'elev strips',len(elev))
# ---------- elevated structure
EV=[];EI=[];RAIL=[]
EL=[i for i,e in enumerate(edges) if e['hi']>.06]
eb=[L[i].buffer(edges[i]['w']/2-.15,cap_style='flat') for i in EL];et=STRtree(eb)
def quad(a,b,c,d,col):
    k=len(EV);EV.extend([(*a,0,col),(*b,0,col),(*c,0,col),(*d,0,col)]);EI.extend([k,k+1,k+2,k+2,k+1,k+3])
pill=[]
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
            q=Point(pp); under=any(abs(0)==0 and L[j].distance(q)<edges[j]['w']/2+1.4 for j in tr.query(q.buffer(12)) if j!=i and edges[j]['hi']<yy-3)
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
gsurf=unary_union([road,side]).buffer(1.5);M[inside(gsurf)]=0
M[0,:]=M[-1,:]=1;M[:,0]=M[:,-1]=1
log('mask blocked',M.mean())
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
sg=[];sa=[]
for x,z,ap in sigs:
    sg+=[x,z,len(sa)//4,len(ap)]
    for j,at_b,ph,off in ap: sa+=[j,int(at_b),ph,off]
put('sg',np.array(sg,np.float32));put('sa',np.array(sa,np.float32))
man['meta']=dict(tiles=tl,names=names,hm=[round(W0,2),round(H0,2),G,nx,nz],mask=[round(X0,2),round(Z0,2),MS,mw,mh],dom=[round(v,1) for v in DOM.bounds],nodes=len(nid),wide=[round(v,1) for v in WIDE.bounds])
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
