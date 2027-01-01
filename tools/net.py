"""1단계: 부산 전체 도로망. 자료폴더의 segment·infrastructure·division_area를 읽어 net.pkl을 만든다.
  python net.py 자료폴더
도로 폭, 높이(고가·지하), 신호 교차로까지 도시 전체를 한 번에 정해 두어야 칸 경계에서 어긋나지 않는다"""
import math,collections as C,heapq,time,sys,pickle
import numpy as np, shapely, pyarrow.parquet as pq_
import shapely.ops
from shapely.geometry import Point,LineString,Polygon
from shapely.ops import unary_union
from shapely.strtree import STRtree
sys.stdout.reconfigure(encoding='utf-8')
RAW=sys.argv[1];T0=time.time()
def log(*a): print(round(time.time()-T0,1),*a,flush=True)
import os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from common import *
def rd(f): return pq_.read_table(f'{RAW}/{f}.parquet').to_pylist()
CITY=next(proj(shapely.from_wkb(d['geometry'])) for d in rd('division_area') if d['subtype']=='region' and d['class']=='land' and d['names']['primary']=='부산광역시')
DOM=CITY.simplify(20).buffer(700).simplify(20);pickle.dump(DOM,open(RAW+'/dom.pkl','wb'));shapely.prepare(DOM)
SEG=rd('segment')
CM={'motorway':'trunk','primary':'secondary'}   # 게임에서는 고속도로를 trunk, 큰길을 secondary로 다룬다
MAIN={'trunk','secondary','tertiary'}; ALL=MAIN|{'residential','unclassified','living_street','service'}
SPD={'trunk':80,'secondary':50,'tertiary':50,'residential':30,'unclassified':30,'living_street':20,'service':20}
# ---------- edges
edges=[]
def cut(pts,cum,a,b):
    def at(d):
        i=min(max(np.searchsorted(cum,d)-1,0),len(pts)-2); L=cum[i+1]-cum[i]; t=(d-cum[i])/L if L>0 else 0
        return (pts[i][0]+(pts[i+1][0]-pts[i][0])*t,pts[i][1]+(pts[i+1][1]-pts[i][1])*t)
    return [at(a)]+[pts[i] for i in range(len(pts)) if a+.05<cum[i]<b-.05]+[at(b)]
for p in SEG:
    c0=p['class'];c=CM.get(c0,c0)
    if p['subtype']!='road' or c not in ALL or p['subclass'] in('parking_aisle','driveway'): continue
    if '예정' in ((p['names'] or {}).get('primary') or ''): continue
    g=shapely.from_wkb(p['geometry']);pts=[P(q) for q in g.coords]
    if not DOM.intersects(LineString(pts)): continue
    fl=[(f,r['between'] or [0,1]) for r in p['road_flags'] or [] for f in r['values']]
    tun=[b for f,b in fl if f=='is_tunnel']
    if c=='service' and tun: continue
    cum=np.r_[0,np.cumsum([math.dist(a,b) for a,b in zip(pts,pts[1:])])]; L=cum[-1]
    if L<1: continue
    d=0
    for r in p['access_restrictions'] or []:
        w=r['when'] or {}
        if r['access_type']=='denied' and not w.get('mode') and not w.get('using') and not w.get('during') and not w.get('vehicle'):
            if w.get('heading')=='backward': d=1
            elif w.get('heading')=='forward': d=-1
    lv=[(r['value'],[v*L for v in (r['between'] or [0,1])]) for r in p['level_rules'] or []]
    br=[[v*L for v in b] for f,b in fl if f=='is_bridge'];tn=[[v*L for v in b] for b in tun]
    sp=[(r['max_speed'] or {}).get('value') for r in p['speed_limits'] or []]; sp=[x for x in sp if x]
    cs=sorted((k['at']*L,k['connector_id']) for k in p['connectors'])
    lk=p['subclass']=='link'
    for (u,nu),(v,nv) in zip(cs,cs[1:]):
        if v-u<.3: continue
        q=cut(pts,cum,u,v)
        if not DOM.contains(Point(q[len(q)//2])): continue
        sh=lambda R:[[max(0,x[0]-u),min(v,x[1])-u] for x in R if x[1]>u+.5 and x[0]<v-.5]
        edges.append(dict(a=nu,b=nv,pts=q,dir=d,cls=c,c0=c0,link=lk,name=(p['names'] or {}).get('primary') or '',spd=max(sp) if sp else 40 if lk else 100 if c0=='motorway' else 60 if c0=='primary' else SPD[c],
               lv=[(k,sh([r])[0]) for k,r in lv if sh([r])],br=sh(br),tn=sh(tn)))
log('raw edges',len(edges))
def adj():
    A=C.defaultdict(list)
    for i,e in enumerate(edges):
        A[e['a']].append(i)
        if e['b']!=e['a']: A[e['b']].append(i)
    return A
def scc():
    """일방통행까지 지켜서 서로 오갈 수 있는 가장 큰 덩어리만 남긴다: 어디서 출발해도 어디든 갈 수 있다"""
    global edges
    from scipy.sparse import csr_matrix
    from scipy.sparse.csgraph import connected_components
    nid={};u=[];v=[]
    for e in edges:
        a,b=nid.setdefault(e['a'],len(nid)),nid.setdefault(e['b'],len(nid))
        if e['dir']>=0: u.append(a);v.append(b)
        if e['dir']<=0: u.append(b);v.append(a)
    _,lab=connected_components(csr_matrix((np.ones(len(u)),(u,v)),shape=(len(nid),)*2),connection='strong');big=np.bincount(lab).argmax()
    lost=C.Counter();keep=[]
    for e in edges:
        if lab[nid[e['a']]]==big==lab[nid[e['b']]]: keep.append(e)
        else: lost[(e['name'],e['cls'])]+=LineString(e['pts']).length/1000
    log('strong part',len(keep),'of',len(edges),'lost km',round(sum(lost.values())),[(k,round(v,1)) for k,v in lost.most_common(14)]);edges=keep
def turnback():
    """시 경계에서 끊긴 일방통행 두 가닥을 잇는 회차로: 나가는 길 끝에서 들어오는 길로 돌아올 수 있게 한다"""
    O=C.Counter();I=C.Counter();at={};en={};cen=CITY.simplify(20);shapely.prepare(cen)
    for e in edges:
        a,b=(e['a'],e['b']) if e['dir']>=0 else (e['b'],e['a']);O[a]+=1;I[b]+=1
        if e['dir']==0: O[b]+=1;I[a]+=1
        at[e['a']]=e['pts'][0];at[e['b']]=e['pts'][-1];en[e['a']]=en[e['b']]=e
    snk=[n for n in at if I[n] and not O[n]];src=[n for n in at if O[n] and not I[n]];used=set();k=0
    ps=[(math.dist(at[a],at[b])+(0 if en[a]['name']==en[b]['name'] else 60),a,b) for a in snk for b in src if math.dist(at[a],at[b])<160]
    for d,a,b in sorted(ps):
        if a in used or b in used: continue
        ea,eb=en[a],en[b];used|={a,b};P0,P1=at[a],at[b]
        qa=ea['pts'][-2] if ea['b']==a else ea['pts'][1];l=math.dist(P0,qa) or 1;u=((P0[0]-qa[0])/l,(P0[1]-qa[1])/l);qb=eb['pts'][1] if eb['a']==b else eb['pts'][-2];l=math.dist(P1,qb) or 1;v=((P1[0]-qb[0])/l,(P1[1]-qb[1])/l)
        h=max(14,math.dist(P0,P1)*.7);pts=[tuple((1-t)**3*P0[i]+3*t*(1-t)**2*(P0[i]+u[i]*h)+3*t*t*(1-t)*(P1[i]+v[i]*h)+t**3*P1[i] for i in(0,1)) for t in np.linspace(0,1,13)];L=LineString(pts).length
        end=lambda e,n,key:[r for r in e[key] if (r[0]<2 if e['a']==n else r[1]>LineString(e['pts']).length-2)]
        le=[(q,r) for q,r in ea['lv'] if q>0 and end({**ea,'x':[r]},a,'x')]
        edges.append(dict(a=a,b=b,pts=pts,dir=1,cls=ea['cls'],c0=ea['c0'],link=True,name='',spd=20,lv=[(q,[0,L]) for q,_ in le[:1]],br=[[0,L]] if end(ea,a,'br') else [],tn=[[0,L]] if end(ea,a,'tn') or end(eb,b,'tn') else []));k+=1
    log('sinks',len(snk),'sources',len(src),'turnbacks',k)
turnback();scc()
# 막다른 작은 진입로(service)는 뺀다
while True:
    A=adj();drop={i for i,e in enumerate(edges) if e['cls']=='service' and (len(A[e['a']])<2 or len(A[e['b']])<2 or e['a']==e['b'])}
    if not drop: break
    edges=[e for i,e in enumerate(edges) if i not in drop]
scc();A=adj()
_l=C.Counter()
for e in edges: _l[e['c0']]+=LineString(e['pts']).length/1000
log('edges',len(edges),'nodes',len(A),{k:round(v) for k,v in _l.items()})
for e in edges:
    if e['dir']==-1:
        e['pts']=e['pts'][::-1];e['a'],e['b']=e['b'],e['a'];e['dir']=1;L=LineString(e['pts']).length
        e['lv']=[(k,[L-r[1],L-r[0]]) for k,r in e['lv']]
        for k in('br','tn'): e[k]=[[L-r[1],L-r[0]] for r in e[k]]
    e['pts']=list(shapely.simplify(LineString(e['pts']),.25).coords)
def plain(e): return not any(k>0 for k,_ in e['lv']) and not e['br'] and not e['tn'] and e['cls']!='trunk'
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
        m=L[i].interpolate(.5,normalized=True); best=99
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
HB=1
B0,B1=P((129.0745,35.0985)),P((129.0905,35.1085)) # 부산항대교: 큰 배가 지나는 높은 다리
def bump(q):
    t=((q.x-B0[0])*(B1[0]-B0[0])+(q.y-B0[1])*(B1[1]-B0[1]))/math.dist(B0,B1)**2;d=abs((q.x-B0[0])*(B1[1]-B0[1])-(q.y-B0[1])*(B1[0]-B0[0]))/math.dist(B0,B1)
    if d>160 or not -.12<t<1.12: return 0
    t=min(1,max(0,min(t+.12,1.12-t)/.5));return 34*t*t*(3-2*t)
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
                q=L[i].interpolate(d); h={1:7,2:13.5,3:19,4:25,5:31}[min(k,5)]
                if e['name']=='광안대로': t_=min(max(min(q.y-zs0,zs1-q.y)/330+.5,0),1); h+={1:11,2:11,3:4}.get(k,0)*t_*t_*(3-2*t_)
                if HB: h=max(h,bump(q))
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
M_=sp.csr_matrix((vv,(ri,ci)),shape=(len(rows),len(val)));log('solve',M_.shape);val=np.maximum(spsolve((M_.T@M_).tocsc(),M_.T@np.array(rhs)),0)
PF={i:(samp[i][0],val[samp[i][1]]) for i in act}
for i in sorted(PF,key=lambda i:-np.abs(np.diff(PF[i][1])/np.diff(PF[i][0])).max())[:6]: print('  steep',edges[i]['name'],edges[i]['cls'],edges[i]['link'],round(L[i].length),round(float(np.abs(np.diff(PF[i][1])/np.diff(PF[i][0])).max()),3))
log('height ties',len(ties),'max grade',max(np.abs(np.diff(y)/np.diff(d)).max() for d,y in PF.values()))
# ---------- 지하차도·터널: 입구 앞에서 내려가 바닥이 -6.5 m(물밑은 -9.5 m)에 닿는다. 다른 길과 만나는 점은 땅 높이에 묶는다
wat=STRtree(WAT:=[q for g in rd('water') if g['class'] in('ocean','river','canal','water') for q in shapely.get_parts(proj(shapely.from_wkb(g['geometry']))) if q.geom_type=='Polygon' and q.area>2000 and DOM.intersects(q)])
TN={i:sorted(e['tn']) for i,e in enumerate(edges) if e['tn']}
def intun(i,n): # 이 끝점에서 터널 안인가
    e=edges[i];return any(r[0]<2 if e['a']==n else r[1]>L[i].length-2 for r in e['tn'])
comp={} # 이어진 터널 묶음
for i in TN:
    if i in comp: continue
    st=[i];comp[i]=i
    while st:
        j=st.pop()
        for n in(edges[j]['a'],edges[j]['b']):
            if not intun(j,n): continue
            for k in A[n]:
                if k in TN and k not in comp and intun(k,n): comp[k]=i;st.append(k)
grp=C.defaultdict(list)
for i,c in comp.items(): grp[c].append(i)
DN={};flat=C.Counter();nd_=ok_=0
for c,G_ in grp.items():
    parts=[shapely.ops.substring(L[i],*r) for i in G_ for r in TN[i] if r[1]-r[0]>1]
    wet=any(WAT[k].intersection(q).length>25 for q in parts for k in wat.query(q) if WAT[k].intersects(q));D_=9.5 if wet else 6.5
    tl=sum(q.length for q in parts)
    if tl<12 and not wet: flat['short']+=1;continue
    # 터널 안 교차점과, 가지가 없는 점만 내려갈 수 있다
    free=lambda n:len(A[n])==2 or all(k in comp and comp[k]==c and intun(k,n) for k in A[n])
    done=False
    for S_ in(.05,.075,.1):
        R_=D_/S_ # 입구에서 이만큼 밖까지 내리막을 둘 수 있다
        nT={};nP={};pq=[] # 터널까지·땅에 묶인 점까지 거리
        reach=set(G_);fr=[(0,n) for i in G_ for n in(edges[i]['a'],edges[i]['b'])]
        for i in G_:
            for n in(edges[i]['a'],edges[i]['b']):
                d=min(abs((0 if edges[i]['a']==n else L[i].length)-x) for r in TN[i] for x in r) if not intun(i,n) else 0
                if d<nT.get(n,1e9): nT[n]=d;heapq.heappush(pq,(d,n))
        while pq:
            d,n=heapq.heappop(pq)
            if d>nT[n] or d>R_ or not free(n): continue
            for k in A[n]:
                reach.add(k);o=oth(edges[k],n);v=d+(0 if k in comp and comp[k]==c and intun(k,n) and intun(k,o) else L[k].length)
                if v<nT.get(o,1e9): nT[o]=v;heapq.heappush(pq,(v,o))
        pq=[]
        for n in {n for i in reach for n in(edges[i]['a'],edges[i]['b'])}:
            if not free(n) or any(k not in reach for k in A[n]) or H[n]>.3: nP[n]=0;pq.append((0,n))
        heapq.heapify(pq)
        while pq:
            d,n=heapq.heappop(pq)
            if d>nP[n]: continue
            for k in A[n]:
                if k not in reach: continue
                o=oth(edges[k],n);v=d+L[k].length
                if v<nP.get(o,1e9): nP[o]=v;heapq.heappush(pq,(v,o))
        out={};deep=0;bad_=0
        for i in reach:
            e=edges[i];LL=L[i].length;ds=np.linspace(0,LL,max(2,int(LL/3)+1));dP=np.minimum(nP.get(e['a'],1e9)+ds,nP.get(e['b'],1e9)+LL-ds)
            dT=np.minimum(nT.get(e['a'],1e9)+ds,nT.get(e['b'],1e9)+LL-ds)
            if i in comp and comp[i]==c:
                for r in TN[i]: dT=np.minimum(dT,np.maximum(0,np.maximum(r[0]-ds,ds-r[1])))
            t=np.clip(np.minimum(dP/R_,1-dT/R_*.9),0,1);y=D_*t*t*(3-2*t);out[i]=(ds,y);deep=max(deep,y.max())
        if deep>D_*.93: done=True;break
    if not done: flat['steep']+=1;nd_+=tl;continue
    ok_+=tl
    for i,(ds,y) in out.items():
        if y.max()<.05: continue
        if i in DN: DN[i]=(ds,np.maximum(DN[i][1],y))
        else: DN[i]=(ds,y)
log('tunnels',len(grp),'left flat',dict(flat),'km down',round(ok_/1000,1),'km flat',round(nd_/1000,1))
# 오르막 해와 합친다
for i,(ds,y) in DN.items():
    if i in PF and PF[i][1].max()>.05: d0,y0=PF[i];u=np.union1d(d0,ds);v=np.interp(u,ds,y);PF[i]=(u,np.interp(u,d0,y0)*(1-np.clip(v/1.5,0,1))-v) # 내려가는 곳에는 오르막의 꼬리를 남기지 않는다
    else: PF[i]=(ds,-y)
    act.add(i)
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
    if i not in act or np.abs(PF[i][1]).max()<.05: e['y']=[0.]*len(e['pts']);continue
    ds,ys=PF[i];ys=ys.copy();ys[np.abs(ys)<.03]=0
    xy=np.array([L[i].interpolate(d).coords[0] for d in ds]);k=rdp(ds,ys,xy,.02,.05)
    e['pts']=[tuple(xy[q]) for q in k];e['y']=[round(float(ys[q]),3) for q in k]
    if max(ys)>1 and e['cls']!='trunk': bad[(e['name'],e['cls'],round(max(ys)))]+=1
log('raised non-trunk',len(bad),bad.most_common(14))
for i,e in enumerate(edges): e['L']=L[i]=LineString(e['pts']); e['hi']=max(map(abs,e['y']));e['low']=min(e['y'])<-.06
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
osm=[Point(P(shapely.from_wkb(i['geometry']).coords[0])) for i in rd('infrastructure') if i['class']=='traffic_signals']; ot=STRtree(osm)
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
for e in edges: e['lw']=e['w']/2 if e['dir']==0 else e['w']
for e in edges:
    if e['cls'] in MAIN: e['lw']=(e['w']-(.8 if e['dir'] else 1.2))/(e['n'] if e['dir'] else 2*e['n'])
    for k in('lv','br','tn','c0'): e.pop(k,None)
pickle.dump(dict(edges=edges,sigs=sigs,SL=SL,NC=NC,XW=XW,WZ=WZ,nodes=list(A),npos=npos,ny=ny),open(RAW+'/net.pkl','wb'))
log('saved',len(edges),'edges',sum(len(e['pts']) for e in edges),'points',len(sigs),'signals')
