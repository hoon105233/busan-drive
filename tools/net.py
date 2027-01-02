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
import json,re
TG=json.load(open(RAW+'/osm_tags.json')) if os.path.exists(RAW+'/osm_tags.json') else {} # 실제 차로 수·차로별 방향·이정표
ROM={'Gimhae Bridge':'김해교','Br. Jwasuyeong':'좌수영교','冬栢路':'동백로','Songjeonghaebyeongil':'송정해변길','Jwadongsunhwan-ro':'좌동순환로','Busandaegyo Bridge':'부산대교','Noksansaneop-daero':'녹산산업대로','Cheyukgongwon-ro':'체육공원로','釜山大学路':'부산대학로','Geumjeongno':'금정로','Gaejwa-ro':'개좌로','Singman-ro':'식만로','太宗路':'태종로','海洋路':'해양로','Songjeongno':'송정로','機張大路':'기장대로','Γέφυρα Νάμχανγκ':'남항대교','Bugok Bridge':'부곡교','Sinjeong Bridge':'신정교'}
def knm(a,tg): # 한글 이름을 먼저, 없으면 로마자 이름은 비움
    b=tg.get('name','');h=lambda x:re.search('[가-힣]',x)
    return a if h(a) else b if h(b) else ROM.get(a,'')
def tagof(p,u,v): # 이 구간에 가장 길게 걸친 OSM 길의 태그
    b=(0,{})
    for q in p['sources'] or []:
        m=re.match(r'w(\d+)',q['record_id'] or '')
        if m and m[1] in TG: a,c=q['between'] or (0,1);o=min(v,c)-max(u,a);b=max(b,(o,TG[m[1]]),key=lambda x:x[0])
    return b[1]
TURN={'left':1,'slight_left':1,'sharp_left':1,'reverse':1,'through':2,'none':2,'':2,'merge_to_left':2,'merge_to_right':2,'right':4,'slight_right':4,'sharp_right':4}
def lanes(t,one):
    num=lambda k:int(re.match(r'\d+',t[k])[0]) if re.match(r'\d+',t.get(k,'')) else 0
    f,n=num('lanes:forward'),num('lanes')
    if one: n0=n
    else: n0=min(f,num('lanes:backward')) or n//2 or (1 if n else 0)
    tl=t.get('turn:lanes') if one else None;q=None
    if tl: q=[sum({TURN.get(x,2) for x in a.replace(':',';').split(';')}) for a in tl.split('|')];n0=n0 or len(q);q=q if len(q)==n0 else None
    return n0,tuple(q) if q else None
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
    rf=next((r['ref'] for r in p['routes'] or [] if r.get('ref')),'')
    for (u,nu),(v,nv) in zip(cs,cs[1:]):
        if v-u<.3: continue
        q=cut(pts,cum,u,v)
        if not DOM.contains(Point(q[len(q)//2])): continue
        sh=lambda R:[[max(0,x[0]-u),min(v,x[1])-u] for x in R if x[1]>u+.5 and x[0]<v-.5]
        tg=tagof(p,(u+.01)/L,(v-.01)/L);n0,tl=lanes(tg,d!=0)
        edges.append(dict(n0=n0,tl=tl,ref=tg.get('ref','').split(';')[0],dst=tg.get('destination',''),a=nu,b=nv,pts=q,dir=d,cls=c,c0=c0,link=lk,name=knm((p['names'] or {}).get('primary') or '',tg),spd=max(sp) if sp else 40 if lk else 100 if c0=='motorway' else 60 if c0=='primary' else SPD[c],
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
        edges.append(dict(n0=1,tl=None,ref='',dst='',a=a,b=b,pts=pts,dir=1,cls=ea['cls'],c0=ea['c0'],link=True,name='',spd=20,lv=[(q,[0,L]) for q,_ in le[:1]],br=[[0,L]] if end(ea,a,'br') else [],tn=[[0,L]] if end(ea,a,'tn') or end(eb,b,'tn') else []));k+=1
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
    if not(plain(e) and plain(f)) or any(e[k]!=f[k] for k in('cls','link','name','dir','n0','tl','dst')) or (e['a']==e['b']) or (f['a']==f['b']): continue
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
# ---------- 차로 수와 폭
LWC={'motorway':3.5,'trunk':3.4,'primary':3.3,'secondary':3.25,'tertiary':3.1}
# 지도에 차로 수가 없는 큰길: 같은 이름의 가까운 구간을 따르고, 그것도 없으면 알려진 차로 수나 길 등급으로 정한다
KN={'광안대로':4,'번영로':2,'동서고가로':2,'수영로':4,'가야대로':4,'해운대로':4,'중앙대로':4,'충렬대로':3,'낙동대로':3,'강변대로':3,'부산항대교':3,'남항대교':3,'을숙도대교':3,'신선대고가교':2}
DEF={('motorway',1):2,('trunk',1):2,('primary',1):3,('primary',0):2,('secondary',1):3,('secondary',0):2,('tertiary',1):2,('tertiary',0):1,('motorway',0):1,('trunk',0):2}
L=[LineString(e['pts']) for e in edges];Lm=[l.length for l in L];L00=Lm[:]
big=[i for i,e in enumerate(edges) if e['cls'] in MAIN and not e['link']];bs=set(big);src=C.Counter()
best={};pq=[]
for i in big:
    if edges[i]['n0']: best[i]=(0,edges[i]['n0']);pq.append((0,i,edges[i]['n0']))
heapq.heapify(pq)
while pq:
    d,i,n=heapq.heappop(pq)
    if d>best[i][0]: continue
    for m in(edges[i]['a'],edges[i]['b']):
        for j in A[m]:
            if j not in bs or edges[j]['n0'] or edges[j]['name']!=edges[i]['name'] or not edges[i]['name'] or bool(edges[j]['dir'])!=bool(edges[i]['dir']): continue
            v=d+Lm[j]
            if v<1500 and v<best.get(j,(1e9,0))[0]: best[j]=(v,n);heapq.heappush(pq,(v,j,n))
BLD=[proj(shapely.from_wkb(b)) for b in pq_.read_table(RAW+'/building.parquet',columns=['geometry'])['geometry'].to_pylist()];bt=STRtree(BLD)
def room(i): # 양옆 건물까지 거리
    l=L[i];q=[l.interpolate(f,normalized=True) for f in(.15,.3,.5,.7,.85)];r=[]
    for p_ in q: k=bt.query_nearest(p_,max_distance=30);r.append(BLD[k[0]].distance(p_) if len(k) else 30)
    return sorted(r)[1]
# 표준노드링크의 차로 수: 지도에 차로 수가 없는 큰길은 나란히 겹치는 링크를 따른다
import gzip,json
ITS=json.loads(gzip.open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'its_lanes.json.gz')).read())
IL=[LineString([P(c) for c in q]) for _,_,q in ITS];it=STRtree(IL)
def head(l,s):
    a=l.interpolate(max(s-3,0));b=l.interpolate(min(s+3,l.length));return math.atan2(b.y-a.y,b.x-a.x)
def itsn(i):
    e=edges[i];l=L[i];S=np.arange(5,l.length,15) if l.length>10 else [l.length/2];got={1:[],-1:[]}
    for s in S:
        q=l.interpolate(s);h=head(l,s);near={}
        for k in it.query(q.buffer(22)):
            d=IL[k].distance(q)
            if d>(14 if e['dir'] else 18): continue
            c=math.cos(head(IL[k],IL[k].project(q))-h)
            if abs(c)<.94: continue
            g=1 if c>0 else -1;sc=d-(6 if ITS[k][1]==e['name'] else 0)
            if g not in near or sc<near[g][0]: near[g]=(sc,ITS[k][0])
        for g,v in near.items(): got[g].append(v[1])
    use=got[1] if e['dir'] else got[1]+got[-1]
    if len(use)<len(S)*(.6 if e['dir'] else 1.2): return 0
    n,c=C.Counter(use).most_common(1)[0]
    return n if c>=.55*len(use) else 0
for i,e in enumerate(edges):
    o=1 if e['dir'] else 0;c0=e['c0'] if (e['c0'],o) in DEF else e['cls']
    if i in bs:
        kn=next((v for k,v in KN.items() if k==e['name']),0);si=0 if e['n0'] else itsn(i);n=e['n0'] or si or best.get(i,(0,0))[1] or kn or DEF[c0,o];src['태그' if e['n0'] else '표준' if si else '이어서' if i in best else '이름' if kn else '등급']+=Lm[i]/1000
        n=min(n,6);lw=LWC[c0]
        if not e['n0']: # 추정한 차로 수가 건물 사이에 안 들어가면 줄인다
            r=room(i)
            while n>1 and (n*lw+.8 if o else 2*n*lw+1.2)/2>r-.8: n-=1
        w=n*lw+.8 if o else 2*n*lw+1.2
    elif e['link']: n=min(3,e['n0'] or 1);w=n*3.4+.8+(1.3 if n==1 else 0) if o else 7.4
    else: n=1;w={'residential':6.6,'unclassified':6.6,'living_street':5,'service':4.6}.get(e['cls'],6.6)
    e['n'],e['w']=n,w
log('lane source km',{k:round(v) for k,v in src.items()})
def hd(e,i=None):
    p=e['pts'];return math.atan2(p[-1][1]-p[0][1],p[-1][0]-p[0][0])
# ---------- 일방통행 큰길을 한 줄로 잇는다
def hat(i,end): # 끝에서 길이 향하는 각도(진행 방향)
    l=L[i];D=min(20,Lm[i]*.6);a,b=(l.interpolate(Lm[i]-D),l.interpolate(Lm[i])) if end else (l.interpolate(0),l.interpolate(D));return math.atan2(b.y-a.y,b.x-a.x)
def ecl(e): return {'trunk':0}.get(e['cls'],1)
nx,pv={},{}
for n in A:
    I=[i for i in A[n] if i in bs and edges[i]['dir'] and edges[i]['b']==n];O=[i for i in A[n] if i in bs and edges[i]['dir'] and edges[i]['a']==n];cd=[]
    for i in I:
        for j in O:
            c=math.cos(hat(i,1)-hat(j,0))
            if c>.8: cd.append((c+(edges[i]['name']==edges[j]['name'])*.15+(edges[i]['cls']==edges[j]['cls'])*.15+.02*min(edges[i]['n'],edges[j]['n']),i,j))
    for c,i,j in sorted(cd,reverse=True):
        if i not in nx and j not in pv: nx[i]=j;pv[j]=i
def shortn():
    """60 m도 안 되는 구간만 차로 수가 튀면 앞뒤에 맞춘다"""
    k=0
    for i in big:
        if i in nx and i in pv and Lm[i]<60 and edges[nx[i]]['n']==edges[pv[i]]['n']!=edges[i]['n'] and not edges[i]['tl']: edges[i]['n']=edges[nx[i]]['n'];edges[i]['w']=edges[nx[i]]['w'];k+=1
    return k
log('short lane jumps',shortn(),shortn())
def lvl(e,d):
    for k,r in e['lv']:
        if r[0]-.1<=d<=r[1]+.1: return k
    return 0
def side_at(n,i): # 이 점에서 갈라지거나 합쳐지는 연결로(대략 나란한 것)
    e=edges[i];h=hat(i,e['b']==n);r=[]
    for j in A[n]:
        f=edges[j]
        if j==i or not f['dir'] or j in(nx.get(i),pv.get(i)): continue
        if (f['b']==n)==(e['b']==n) or True:
            if math.cos(hat(j,f['b']==n)-h)>.72: r.append(j)
    return r
cross=lambda n,i:sum(1 for j in A[n] if j in bs and abs(math.sin(hat(j,edges[j]['b']==n)-hat(i,edges[i]['b']==n)))>.5)
tr=STRtree(L)
OF={} # 길마다 (거리, 옆으로 옮길 양): 오른쪽이 +
ALN={}
for i in big:
    if not edges[i]['dir']: continue
    a=b=0
    if i in pv: a=(edges[i]['w']-edges[pv[i]]['w'])/4
    if i in nx: b=-(edges[nx[i]]['w']-edges[i]['w'])/4
    ALN[i]=(a,b)
def par(i,d,p,h): # 이 점에서 왼쪽·같은 쪽에 너무 가까운 길: 모자란 거리
    e=edges[i];need_=0;lv=lvl(e,d);R=20
    for j in tr.query(p.buffer(R)):
        f=edges[j]
        if j==i or j not in bs or not f['dir'] or j in(nx.get(i),pv.get(i)): continue
        g=L[j];s_=g.project(p);q=g.interpolate(s_)
        if q.distance(p)>R or not(0<s_<Lm[j]) and q.distance(p)>6: continue
        if lvl(f,s_)!=lv: continue
        a0,b0=g.interpolate(max(0,s_-2)),g.interpolate(min(Lm[j],s_+2));c=math.cos(math.atan2(b0.y-a0.y,b0.x-a0.x)-h)
        y=-((q.x-p.x)*-math.sin(h)+(q.y-p.y)*math.cos(h)) # 상대가 왼쪽이면 +
        W=(e['w']+f['w'])/2+.7
        if c<-.8 and y>-3: need_=max(need_,min((W-y)/2,W/2))
        elif c>.8 and y>.8 and not(j in nx or j in pv) : pass
        elif c>.8 and y>1 and f['a'] not in(e['a'],e['b']) and f['b'] not in(e['a'],e['b']): need_=max(need_,min(W-y,4))
    return max(0,need_)
heads=[i for i in big if edges[i]['dir'] and i not in pv];seen=set();CH=[]
for h in heads+[i for i in big if edges[i]['dir']]:
    if h in seen: continue
    c=[];i=h
    while i is not None and i not in seen: seen.add(i);c.append(i);i=nx.get(i)
    CH.append(c)
def dens_(l,step=6):
    D=l.length;cs=[l.project(Point(c)) for c in l.coords[1:-1]] if len(l.coords)<400 else [];return np.unique(np.round(np.r_[np.linspace(0,D,max(2,int(D/step)+1)),cs],2))
def shiftline(l,ds,of):
    P=[]
    for d,o in zip(ds,of):
        p=l.interpolate(d);a,b=l.interpolate(max(0,d-1.5)),l.interpolate(min(l.length,d+1.5));t=math.dist((a.x,a.y),(b.x,b.y)) or 1;P.append((p.x-(b.y-a.y)/t*o,p.y+(b.x-a.x)/t*o))
    return P
SH=0
for c in CH:
    S=[];D0=0;ix=[]
    for i in c:
        ds=dens_(L[i]);v=[]
        for d in ds:
            p=L[i].interpolate(d);a,b=L[i].interpolate(max(0,d-2)),L[i].interpolate(min(Lm[i],d+2));v.append(par(i,d,p,math.atan2(b.y-a.y,b.x-a.x)))
        ix.append((i,ds,len(S)));S+=[(D0+d,x) for d,x in zip(ds,v)];D0+=Lm[i]
    X_=np.array([q[0] for q in S]);V=np.array([q[1] for q in S],float)
    for o in(range(1,len(V)),range(len(V)-2,-1,-1)): # 1:18보다 급하게 옆으로 가지 않는다
        st=1 if isinstance(o,range) and o.step>0 else -1
        for k in o: V[k]=max(V[k],V[k-st]-abs(X_[k]-X_[k-st])/18)
    if len(V)>4: V=np.array([V[max(0,k-3):k+4].mean() for k in range(len(V))]) if V.max()>0 else V
    for i,ds,o in ix:
        v=V[o:o+len(ds)].copy();a,b=ALN[i];D=Lm[i];Lt=min(D/2,90)
        v+=a*np.clip(1-ds/Lt,0,1)+b*np.clip(1-(D-ds)/Lt,0,1) if D>40 else a+(b-a)*ds/max(D,.1)
        if np.abs(v).max()>.05: edges[i]['pts']=shiftline(L[i],ds,v);SH+=1
for i in big: L[i]=LineString(edges[i]['pts']);Lm[i]=L[i].length
log('shifted',SH,'chains',len(CH))
# ---------- 연결로: 본선 오른쪽(왼쪽) 차로 옆에 나란히 붙었다가 떨어지게 한다
def follow(i,fwd,lim=260): # 본선을 점에서 멀어지며 잇는다. 첫 점이 분기점
    P=[];W=[];D=0
    while i is not None and D<lim:
        p=edges[i]['pts'] if fwd else edges[i]['pts'][::-1];P+=p if not P else p[1:];W+=[edges[i]['w']]*(len(p) if not W else len(p)-1);D+=Lm[i];i=(nx if fwd else pv).get(i)
    return P,W
nm_=0;BR=[]
for n in A:
    for div in(True,False): # 갈라짐 / 합쳐짐
        M=[i for i in A[n] if i in bs and (edges[i]['a']==n if div else edges[i]['b']==n) and edges[i]['dir'] and (i in pv if div else i in nx)]
        two=False
        if not M: # 양방향 길에 붙는 연결로
            T_=[i for i in A[n] if i in bs and not edges[i]['dir']]
            if len(T_)<2: continue
            two=True
        K=[j for j in A[n] if edges[j]['dir'] and edges[j]['cls'] in MAIN and (edges[j]['a']==n if div else edges[j]['b']==n) and j not in M and (edges[j]['link'] or not (j in pv if div else j in nx))]
        if not K: continue
        for j in K:
            hj=hat(j,not div);cand=[]
            if two:
                for i in T_:
                    fw=edges[i]['a']==n;h=hat(i,not fw)+(0 if fw else math.pi);h=h if div else h+math.pi;cand.append((math.cos(h-hj),i,fw))
            else: cand=[(math.cos(hat(i,not div)-hj),i,div) for i in M]
            c,i,fw=max(cand)
            if c<.72: continue
            if two: Pm=edges[i]['pts'] if fw else edges[i]['pts'][::-1];W=[edges[i]['w']]*len(Pm)
            else: Pm,W=follow(i,div)
            if len(Pm)<2: continue
            ml=LineString(Pm);mc=np.r_[0,np.cumsum([math.dist(a,b) for a,b in zip(Pm,Pm[1:])])]
            e=edges[j];l=LineString(e['pts'] if div else e['pts'][::-1]);ds=dens_(l,4);ys=[];hs=[];ok=True
            mainn=edges[i]['n'];other=edges[(pv if div else nx)[i]]['n'] if not two else mainn;keep=other>mainn # 본선 차로가 줄면서 갈라지면 그 차로가 그대로 연결로가 된다
            for d in ds:
                p=l.interpolate(d);s_=ml.project(p)
                if d>1 and s_>=ml.length-.5: ys.append(99);hs.append(None);continue
                q=ml.interpolate(s_);a,b=ml.interpolate(max(0,s_-2)),ml.interpolate(min(ml.length,s_+2));t=math.dist((a.x,a.y),(b.x,b.y)) or 1;u=((b.x-a.x)/t,(b.y-a.y)/t)
                y=(p.x-q.x)*-u[1]+(p.y-q.y)*u[0];ys.append(y);hs.append((q,u,float(np.interp(s_,mc,W))))
            # 어느 쪽으로 갈라지는가(멀어지며 본 좌우)
            far=next((y for d,y in zip(ds,ys) if 25<d and abs(y)>2.5),None)
            if far is None: far=next((y for y in reversed(ys) if y!=99),0)
            sg=1 if far>0 else -1;right=(sg>0)==div
            if two and not right: continue
            NP=[];on=True;tl=min(55,l.length*.6)
            for d,y,h in zip(ds,ys,hs):
                p=l.interpolate(d)
                if on and h:
                    full=(h[2]+e['w'])/2-.35;lo=full if keep else (h[2]-e['w'])/2+.0+(full-(h[2]-e['w'])/2)*min(1,d/tl)
                    if d>150 and y*sg<lo-3: on=False
                    yy=y*sg;t=(yy-lo)/1.2;v=lo if t<-1 else yy if t>1 else lo+1.2*(t+1)**2/4 # 부드러운 최댓값
                    if yy>lo+1.2 and d>tl: on=False
                    NP.append((h[0].x-h[1][1]*v*sg,h[0].y+h[1][0]*v*sg))
                else: on=False;NP.append((p.x,p.y))
            if not LineString(NP).is_valid: continue
            NP=[q for k,q in enumerate(NP) if not k or math.dist(q,NP[k-1])>.3] if len(NP)>2 else NP
            e['pts']=NP if div else NP[::-1];L[j]=LineString(e['pts']);Lm[j]=L[j].length;nm_+=1;BR.append((n,i,j,div,right,keep,two))
for e in edges: e['pts']=list(shapely.simplify(LineString(e['pts']),.04).coords)
# 길이가 바뀐 만큼 다리·터널 구간도 맞춘다
L=[LineString(e['pts']) for e in edges];tr=STRtree(L)
for e,l,o in zip(edges,L,L00):
    k_=l.length/o
    if abs(l.length-o)>.01: e['lv']=[(q,[r[0]*k_,r[1]*k_]) for q,r in e['lv']];e['br']=[[a*k_,b*k_] for a,b in e['br']];e['tn']=[[a*k_,b*k_] for a,b in e['tn']]
log('ramps aligned',nm_,C.Counter((d,r,k) for _,_,_,d,r,k,_ in BR))
# 폭이 바뀌는 곳: 넓은 쪽이 점점 좁아진다 (길, 끝 b인가, 폭 차이, 길이)
brn={(n,d) for n,_,_,d,_,_,_ in BR};TP=[]
for i in big:
    e=edges[i]
    for at_b in(0,1):
        n=e['b'] if at_b else e['a'];nb=[j for j in A[n] if j in bs and j!=i]
        if e['dir']:
            f=(nx if at_b else pv).get(i)
            if f is None or (n,bool(at_b)) in brn: continue
        else:
            nb=[j for j in nb if not edges[j]['dir'] and math.cos((hat(j,edges[j]['b']==n)+(0 if edges[j]['b']==n else math.pi))-(hat(i,e['b']==n)+(0 if e['b']==n else math.pi)))<-.8]
            if len(nb)!=1: continue
            f=nb[0]
        if cross(n,i): continue
        d=e['w']-edges[f]['w']
        if d>.3: TP.append((i,at_b,round(d,2),round(min(45,Lm[i]*(.8 if Lm[i]<60 else .45)),1)))
for e in edges: e['tp']=[]
for i,b,d,l in TP: edges[i]['tp'].append((b,d,l))
log('tapers',len(TP))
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
B0,B1=P((129.0605,35.1015)),P((129.0690,35.1092)) # 부산항대교: 큰 배가 지나는 높은 다리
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
# 고가가 잠깐 끊긴 것으로 적힌 곳은 땅까지 내려갔다 오지 않고 그대로 잇는다(아래 시내 도로와 만나는 점이나 터널이 있으면 그대로 둔다)
byN=C.defaultdict(list);fill=0
for i,d,h in need: byN[i].append((d,h))
for c in CH:
    if edges[c[0]]['cls']!='trunk': continue
    Q=[];o=0;stop=[]
    for i in c:
        Q+=[(o+d,h) for d,h in byN[i]];e=edges[i]
        for n,x in((e['a'],o),(e['b'],o+L[i].length)):
            if any(edges[j]['cls']!='trunk' for j in A[n]): stop.append(x)
        stop+=[o+x for r in e['tn'] for x in np.arange(r[0],r[1]+5,5)];o+=L[i].length
    Q.sort()
    for (a,h0),(b,h1) in zip(Q,Q[1:]):
        if 12<b-a<(450 if min(h0,h1)>11 else 250) and min(h0,h1)>5 and not any(a-5<x<b+5 for x in stop):
            o=0;fill+=1
            for i in c:
                for x in np.arange(max(a+3,o),min(b-3,o+L[i].length),3): need.append((i,x-o,h0+(h1-h0)*(x-a)/(b-a)))
                o+=L[i].length
log('deck gaps filled',fill)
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
            for k in range(min(len(p),26)): # 갈라진 뒤 75 m까지만. 더 길게 묶으면 옆 땅길이 연결로와 고가를 끌어내린다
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
# 고가에서 곧바로 터널로 내려가는 곳: 내리막이 S2를 넘지 않게, 높은 쪽을 그대로 두고 터널 쪽 바닥이 더 나중에 깊어지게 한다
S2=.08;hn={};lock={}
def yend(i,n): return PF[i][1][0] if edges[i]['a']==n else PF[i][1][-1]
for i in DN:
    for n in(edges[i]['a'],edges[i]['b']):
        if n not in hn: hn[n]=max(yend(j,n) for j in A[n] if j in DN);lock[n]=any(j not in DN for j in A[n])
pq=[]
def up(n,h):
    if not lock[n] and h>hn[n]+1e-3: hn[n]=h;heapq.heappush(pq,(-h,n))
for i in DN:
    u,y=PF[i]
    for k in np.flatnonzero(y>.5): up(edges[i]['a'],y[k]-S2*u[k]);up(edges[i]['b'],y[k]-S2*(u[-1]-u[k]))
    for n,o in((edges[i]['a'],edges[i]['b']),(edges[i]['b'],edges[i]['a'])):
        if hn[n]>.5: up(o,hn[n]-S2*u[-1])
while pq:
    h,n=heapq.heappop(pq);h=-h
    if h<hn[n]-1e-6: continue
    for j in A[n]:
        if j in DN: up(oth(edges[j],n),h-S2*L[j].length)
ease=0
for i in DN:
    u,y=PF[i];a_,b_=edges[i]['a'],edges[i]['b'];src=np.flatnonzero(y>.5);env=np.full(len(u),-99.)
    if len(src): env=(y[src][None]-S2*np.abs(u[:,None]-u[src][None])).max(1)
    for n,d in((a_,u),(b_,u[-1]-u)):
        if hn[n]>yend(i,n)+.01 or hn[n]>.5: env=np.maximum(env,hn[n]-S2*d)
    for n,d in((a_,u),(b_,u[-1]-u)):
        if lock[n]: env=np.minimum(env,hn[n]+.1*d)
    z=np.maximum(y,env)
    if (z-y).max()<.02: continue
    ease+=1;g=np.arange(0,u[-1]+1.5,3.);g[-1]=u[-1];g=np.unique(g);z=np.interp(g,u,z);z0,z1=z[0],z[-1]
    for _ in range(6): z[1:-1]=(z[:-2]+2*z[1:-1]+z[2:])/4
    PF[i]=(g,z)
log('tunnel ramps eased',ease)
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
for n in A: # 길마다 옆으로 옮겼으므로 끝점들의 가운데를 교차점으로 본다
    q=[(e['pts'][0] if e['a']==n else e['pts'][-1]) for e in (edges[j] for j in A[n])];m=[x for x,j in zip(q,A[n]) if edges[j]['cls'] in MAIN and not edges[j]['link']] or q;npos[n]=(sum(x[0] for x in m)/len(m),sum(x[1] for x in m)/len(m))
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
    if len(full)<3 and len(legs)>len(full) and max(l[3]['L'].length for l in legs if l[3]['link'])<150: continue # 우회전 옆길이 갈라지고 합치는 곳에는 신호등을 두지 않는다
    sid=len(sigs); ap=[]
    RSIG=sid%2==0 and sum(l[3]['cls']=='secondary' and not l[3]['link'] for l in legs)>=4 # 큰길끼리 만나는 일부 교차로만 우회전 전용 차로와 우회전 신호등
    for l,a in zip(legs,ax):
        j,at_b,ang,e=l
        others=[m[3]['w'] for m,b in zip(legs,ax) if b!=a]
        inc=at_b or e['dir']==0
        off=min(max(others)/2+7.5 if others else 9, e['L'].length*.6)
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
            pvr_=unary_union([m['L'].buffer(m['w']/2+2.6,cap_style='flat') for m,b2 in [(l_[3],l_[1]) for l_ in legs if l_[0]!=j and not l_[3]['link']]+inn if m is not e and m['hi']<.5 and crs(m,b2)])
            lim_=min(46,e['L'].length*.72)
            def zeb(o): return shapely.ops.substring(ln,max(0,o-6.2),o).buffer(e['w']/2-.2,cap_style='flat')
            while off<lim_ and not pvr_.is_empty and zeb(off).intersects(pvr_): off+=.75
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
            slipap=e['link'] and mv==4 # 우회전 옆길: 신호등 없이 양보하며 돈다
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
            tl_=e.get('tl') # 지도에 차로별 방향이 적혀 있으면 그대로 따른다
            if tl_ and len(tl_)==nl and all(x&mv for x in tl_): ln_=[x&mv for x in tl_]
            if not slipap: ap.append((j,at_b,int(a),off,mv,sum(m<<(3*q) for q,m in enumerate(ln_)),bay))
            if bay: e.setdefault('bay',[]).append([at_b,off])
            e.setdefault('lm',[]).append((at_b,off,ln_,bay))
        e.setdefault('xw',[]).append((at_b,off));XW.append((len(sigs),j,int(at_b),off))
        if inc and not(e['link'] and mv==4): e['sig']=(e['sig'] or [])+[(sid,int(a),off,at_b)]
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
# ---------- 도시고속도로·고가의 이정표와 노면 글자: 갈림길마다 앞쪽 본선에 놓는다
def walkto(j): # 연결로가 닿는 큰길 이름
    e=edges[j];dst=e['dst'];D=0;seen=set();i=j;fb=None
    while D<3000 and i not in seen:
        seen.add(i);e=edges[i];D+=L[i].length;dst=dst or e['dst']
        if not e['link'] and e['cls'] in MAIN and re.search('[가-힣]',e['name']):
            r=(dst,e['name'],e['ref'],e['cls']=='trunk')
            if not re.search('(터널|고가도로|고가로|지하차도|지하도로)$',e['name']): return r
            fb=fb or r
        n=e['b'] if e['dir'] else (e['b'] if e['a'] in(edges[j]['b'],) else e['a']);o=[k for k in A[n] if k not in seen and edges[k]['cls'] in MAIN and (not edges[k]['dir'] or edges[k]['a']==n)]
        if not o: break
        h=hat(i,1);i=max(o,key=lambda k:(edges[k]['cls']=='trunk' and not edges[k]['link'],math.cos(hat(k,edges[k]['a']!=n)+(0 if edges[k]['a']==n else math.pi)-h)))
    return fb or (dst,'','',False)
def back(i,d): # 본선을 d만큼 거슬러 간 (길, 거리)
    while i is not None:
        if d<=L[i].length: return i,L[i].length-d
        d-=L[i].length;i=pv.get(i)
def shortname(s): return re.sub(r'(고속도로|대로|로|고가교|대교)$','',s) if len(s)>3 else s
SIGN=[];PAINT=[];GUIDE=[];usedm=C.defaultdict(list)
for n,i,j,div,right,keep,two in BR:
    if not div or two or i not in pv: continue
    m=pv[i];e=edges[m]
    if e['cls']!='trunk': continue
    dst,nm,rf,ex=walkto(j);T=[t for t in re.split('[;,]',dst) if re.search('[가-힣]',t)][:2] or ([nm] if nm else [])
    thru=edges[i]['name'] or e['name']
    T=list(dict.fromkeys(re.sub(r'(대로|로)\s*\d+(번?[가나다라]?길|번길)$',r'\1',t) for t in T)) # 골목 이름 대신 큰길 이름
    T=[t for t in T if t!=thru]
    if not T: continue
    hw=e['c0']=='motorway' or ex or e['cls']=='trunk'
    b=back(m,8)
    if b: SIGN.append((*b,'fork',T,rf if re.fullmatch(r'\d+',rf or '') else '',thru if re.search('[가-힣]',thru) else '',e['ref'] if re.fullmatch(r'\d+',e['ref']) else '',int(right)))
    for d in(1000,500,250):
        b=back(m,d)
        if b and edges[b[0]]['cls']=='trunk' and all(abs(x-b[1])>90 for x in usedm[b[0]]): usedm[b[0]].append(b[1]);SIGN.append((*b,'exit',T,rf if re.fullmatch(r'\d+',rf or '') else '',d,'',int(right)));
    t=shortname(T[0])
    for d in(60,140):
        b=back(m,d)
        if b: PAINT.append((*b,'lane',t[:4] if len(t)<5 else '',int(right)))
    GUIDE.append((m,j,int(right)))
sp=0
for c in CH: # 속도 제한 숫자: 도시고속도로는 700 m, 시내 큰길은 450 m마다
    D=150
    for i in c:
        e=edges[i];g=700 if e['cls']=='trunk' else 450
        while D<L[i].length:
            if 12<D<L[i].length-12: PAINT.append((i,D,'speed',str(e['spd']),1));sp+=1
            D+=g
        D-=L[i].length
log('signs',len(SIGN),'paint',len(PAINT),'speed',sp,[x for x in SIGN if x[2]=='fork'][:6])
for e in edges: e['lw']=e['w']/2 if e['dir']==0 else (e['w']-.8)/e['n']
for e in edges:
    if e['cls'] in MAIN and not e['link']: e['lw']=(e['w']-(.8 if e['dir'] else 1.2))/(e['n'] if e['dir'] else 2*e['n'])
    for k in('lv','br','tn','n0'): e.pop(k,None)
pickle.dump(dict(SIGN=SIGN,PAINT=PAINT,GUIDE=GUIDE,BR=BR,edges=edges,sigs=sigs,SL=SL,NC=NC,XW=XW,WZ=WZ,nodes=list(A),npos=npos,ny=ny),open(RAW+'/net.pkl','wb'))
log('saved',len(edges),'edges',sum(len(e['pts']) for e in edges),'points',len(sigs),'signals')
