"""2단계: 한 구역(6 km)의 땅·차선·건물·나무를 만들어 1.5 km 칸 파일로 낸다.
  python region.py 자료폴더 나갈폴더 가로번호 세로번호
둘레 450 m까지 함께 읽어 계산하므로 옆 구역과 이음매가 맞는다"""
import math,collections as C,time,sys,pickle,json,struct,gzip,os
import numpy as np, shapely, pyarrow.parquet as pq_
import shapely.ops
from PIL import Image,ImageDraw
from shapely.geometry import Point,LineString,Polygon,box
from shapely.ops import unary_union
from shapely.strtree import STRtree
sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
RAW,OUT,RI,RJ=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);T0=time.time()
def log(*a): print(f'[{RI},{RJ}]',round(time.time()-T0,1),*a,flush=True)
from common import *
N_=pickle.load(open(RAW+'/net.pkl','rb'));DOM=pickle.load(open(RAW+'/dom.pkl','rb'))
CX0,CZ0=OX+RI*RS,OZ+RJ*RS;CX1,CZ1=CX0+RS,CZ0+RS;X0,Z0,X1,Z1=CX0-450,CZ0-450,CX1+450,CZ1+450
WIDE=box(X0,Z0,X1,Z1);CORE=box(CX0,CZ0,CX1,CZ1);FULL=DOM;AREA=DOM.buffer(1200)
if not CORE.intersects(AREA): sys.exit()
DOM=DOM.intersection(WIDE);SHOW=AREA.intersection(WIDE)
# 이 구역에 닿는 도로만 꺼내 번호를 다시 매긴다
gid=[i for i,e in enumerate(N_['edges']) if not(max(p[0] for p in e['pts'])<X0 or min(p[0] for p in e['pts'])>X1 or max(p[1] for p in e['pts'])<Z0 or min(p[1] for p in e['pts'])>Z1)]
lid={g:k for k,g in enumerate(gid)};edges=[N_['edges'][g] for g in gid];L=[e['L'] for e in edges];tr=STRtree(L);npos,ny=N_['npos'],N_['ny']
A=C.defaultdict(list)
for i,e in enumerate(edges):
    A[e['a']].append(i)
    if e['b']!=e['a']: A[e['b']].append(i)
MAIN={'trunk','secondary','tertiary'};BH=1.5
SID=[s for s,(x,z,ap) in enumerate(N_['sigs']) if X0+150<x<X1-150 and Z0+150<z<Z1-150 and all(l[0] in lid for l in N_['SL'][s])]
sigs=[(x,z,[(lid[a[0]],*a[1:]) for a in ap]) for x,z,ap in(N_['sigs'][s] for s in SID)];SL=[[(lid[l[0]],*l[1:]) for l in N_['SL'][s]] for s in SID]
WZ=[w for w in N_['WZ'] if w.intersects(WIDE)] or [Polygon()]
wr_=lambda t:(t+math.pi)%(2*math.pi)-math.pi
def rd(f,cols=None):
    t=pq_.read_table(f'{RAW}/{f}.parquet');g=shapely.from_wkb(t['geometry'].to_numpy(zero_copy_only=False));bb=shapely.bounds(g);lo0,la1=X0/KX+LON0,-Z0/KY+LAT0;lo1,la0=X1/KX+LON0,-Z1/KY+LAT0
    k=np.nonzero((bb[:,2]>lo0)&(bb[:,0]<lo1)&(bb[:,3]>la0)&(bb[:,1]<la1))[0];R=t.take(k).to_pylist()
    for r,i in zip(R,k): r['g']=g[i]
    return R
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
def tap(e,d): # 이 거리에서 바깥쪽이 줄어든 양(일방통행은 오른쪽만, 양방향은 양쪽에 반씩)
    v=0
    for b,w,l in e['tp']: q=e['L'].length-d if b else d;v=max(v,w*max(0,1-q/l))
    return v
def sidew(e,d): # (왼쪽, 오른쪽) 절반 폭
    t=tap(e,d);h=e['w']/2;return (h,h-t) if e['dir'] else (h-t/2,h-t/2)
def tds(e): # 폭이 바뀌는 경계점
    r=[]
    for b,w,l in e['tp']: r+=[e['L'].length-l if b else l]
    return r
def body(e,ln=None,m=0): # 길의 면
    if not e['tp']: return (ln or e['L']).buffer(e['w']/2+m,cap_style='flat')
    LL=e['L'].length;ds=np.unique(np.round(np.r_[np.arange(0,LL,4),LL,tds(e)],2));l=[];r=[]
    for d in ds:
        p=e['L'].interpolate(d);a=e['L'].interpolate(max(0,d-.5));b=e['L'].interpolate(min(LL,d+.5));t=math.dist((a.x,a.y),(b.x,b.y)) or 1;ux,uz=(b.x-a.x)/t,(b.y-a.y)/t;hl,hr=sidew(e,d);l.append((p.x+uz*(hl+m),p.y-ux*(hl+m)));r.append((p.x-uz*(hr+m),p.y+ux*(hr+m)))
    g=shapely.make_valid(unary_union([shapely.make_valid(Polygon([a,b,c,d])) for a,b,c,d in zip(l,l[1:],r[1:],r)]).buffer(.01));return g.intersection(ln.buffer(e['w'],cap_style='flat')) if ln is not None else g
# ---------- polygons
def fix(g): return shapely.make_valid(g) if not g.is_valid else g
def load(f,cond): return [fix(proj(d['g'])) for d in rd(f) if 'Polygon' in d['g'].geom_type and cond(d)]
wat=unary_union(load('water',lambda p:p['class'] in('ocean','river','canal','water','pond'))).simplify(1.2).buffer(0).intersection(SHOW)
land=SHOW.difference(wat)
log('land area km2',land.area/1e6)
green=unary_union([g for g in load('land_use',lambda p:p['subtype'] in('park','golf','horticulture','agriculture') or p['class'] in('grass','recreation_ground'))]+load('land',lambda p:p['subtype'] in('grass','shrub'))).intersection(DOM)
forest=unary_union(load('land',lambda p:p['subtype']=='forest')).intersection(DOM)
sand=unary_union(load('land',lambda p:p['class']=='beach')).buffer(3)
plaza=unary_union(load('land_use',lambda p:p['subtype']=='pedestrian')).intersection(DOM)
def ground_runs(e):
    r=[];cur=[]
    for p,y in zip(e['pts'],e['y']):
        if abs(y)<=.06: cur.append(p)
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
        gr.append(ln.buffer(e['w']/2,cap_style='round',quad_segs=3) if not e['tp'] else body(e,ln).buffer(.02))
        if e['cls'] in MAIN and e['cls']!='trunk': swM.append(ln.buffer(e['w']/2+3.2,cap_style='flat',join_style='mitre',mitre_limit=1.6) if not e['tp'] else body(e,ln,3.2))
        elif e['cls']!='trunk': sw.append(ln.buffer(e['w']/2+(3.2 if e['cls'] in MAIN else .9),cap_style='flat',join_style='mitre',mitre_limit=1.6))
# 지하로 내려가는 열린 구간은 땅을 판다. 위로 지나는 길은 그대로 둔다
hole=[]
def walk(e,step=3): # 높이가 바뀌는 길을 잘게 나눈다
    p=[];y=[]
    for a_,b_,ya,yb in zip(e['pts'],e['pts'][1:],e['y'],e['y'][1:]):
        k_=max(1,math.ceil(math.dist(a_,b_)/step))
        for q_ in range(k_): p.append((a_[0]+(b_[0]-a_[0])*q_/k_,a_[1]+(b_[1]-a_[1])*q_/k_));y.append(ya+(yb-ya)*q_/k_)
    return p+[e['pts'][-1]],y+[e['y'][-1]]
ROOF=5.2
for e in edges:
    if not e['low']: continue
    p,y=walk(e);cur=[]
    for a_,v in zip(p+[None],y+[9]):
        if a_ and -ROOF<v<-.05: cur.append(a_)
        else:
            if len(cur)>1: hole.append(LineString(cur).buffer(e['w']/2+.35,cap_style='flat'))
            cur=[]
hole=unary_union(hole)
if not hole.is_empty: hole=hole.difference(unary_union(gr+[Polygon()]).buffer(-.3))
if not hole.is_empty: hole=unary_union([q for q in shapely.get_parts(hole.buffer(.05)) if q.geom_type=='Polygon' and q.area>3])
road=unary_union(gr).buffer(.6,quad_segs=1).buffer(-.6,quad_segs=1)
# 교차로 모퉁이를 둥글게 깎는다
WZ=unary_union(WZ);ft=[];rt_=STRtree(gr)
for n in A:
    I_=[edges[j] for j in A[n]]
    if len(I_)<3 or ny[n]>.05: continue
    m=sum(e['cls'] in MAIN and e['cls']!='trunk' for e in I_);s2=sum(e['cls']=='secondary' and not e['link'] for e in I_);r_=12 if s2>=3 else 9 if m>=3 else 5.5 if m else 3.5
    if any(e['cls']=='trunk' for e in I_): r_=2.5
    c=Point(npos[n]);R_=max(e['w'] for e in I_)*.75+r_*1.6;d_=c.buffer(R_+r_*2)
    loc=unary_union([gr[k] for k in rt_.query(d_)]).intersection(d_)
    f7=loc.buffer(r_,quad_segs=5).buffer(-r_,quad_segs=5).intersection(c.buffer(R_))
    if WZ.intersects(f7): f7=f7.difference(WZ).union(loc.buffer(1.2,quad_segs=4).buffer(-1.2,quad_segs=4).intersection(c.buffer(R_)))
    ft.append(f7)
road=unary_union([road]+[f.simplify(.08) for f in ft])
GORE=[]
for n,i,j,div,right,keep,two in N_['BR']:
    if i not in lid or j not in lid: continue
    a,b=edges[lid[i]],edges[lid[j]];near=Point(N_['npos'][n]).buffer(170)
    M_=unary_union([a['L'].buffer(a['w']/2,cap_style='flat')]+[edges[q]['L'].buffer(edges[q]['w']/2,cap_style='flat') for m in(a['a'],a['b']) for q in A[m] if q not in(lid[i],lid[j]) and edges[q]['cls'] in MAIN and not edges[q]['link'] and edges[q]['dir']]);B_=b['L'].buffer(b['w']/2,cap_style='flat')
    if a['hi']>.06 or b['hi']>.06: continue
    U_=shapely.make_valid(unary_union([M_,B_]).intersection(near));g=shapely.make_valid(shapely.make_valid(U_.buffer(1.9,join_style='mitre')).buffer(-1.9,join_style='mitre')).difference(U_.buffer(.05))
    for q in shapely.get_parts(shapely.make_valid(g)):
        if q.geom_type=='Polygon' and 1.5<q.area<260: GORE.append((q,a))
if GORE: road=noholes_(unary_union([road]+[q.buffer(.15) for q,_ in GORE])) if 0 else unary_union([road]+[q.buffer(.15) for q,_ in GORE])
one=[e['L'].buffer(e['w']/2,cap_style='flat') for e in edges if e['dir'] and e['cls'] in('secondary','tertiary') and not e['link'] and e['hi']<=.06]
def noholes(g,a):
    gs=getattr(g,'geoms',[g]);return unary_union([Polygon(p.exterior,[h for h in p.interiors if Polygon(h).area>a]) for p in gs if p.geom_type=='Polygon'])
road=noholes(road,12).simplify(.12); side=noholes(unary_union(sw),40).simplify(.2)
sideM=noholes(unary_union(swM),40).simplify(.2)
med=unary_union(one).buffer(5,quad_segs=2).buffer(-5,quad_segs=2).difference(road.buffer(.05)).buffer(-.35).buffer(.35,join_style='mitre')
med=unary_union([p for p in getattr(med,'geoms',[med]) if p.area>8]).simplify(.1)
if not hole.is_empty: road,side,sideM,med,land,green,forest,sand,plaza=[shapely.make_valid(g.difference(hole)) for g in(road,side,sideM,med,land,green,forest,sand,plaza)]
log('median ha',med.area/1e4,'ramp ha',hole.area/1e4)
solidR=unary_union([road,hole]);shapely.prepare(solidR)
log('road km2',road.area/1e6,'verts',shapely.get_num_coordinates(road),shapely.get_num_coordinates(side))
# ---------- terrain
import glob
G=50;W0,H0=CX0-G*9,CZ0-G*9;nx=int(RS/G)+19;nz=nx
dem={}
for f in glob.glob(RAW+'/dem/*.png'):
    a=np.asarray(Image.open(f).convert('RGB')).astype(float);dem[tuple(map(int,os.path.basename(f)[:-4].split('_')))]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
kx=sorted({k[0] for k in dem});ky=sorted({k[1] for k in dem});D=np.block([[dem[(x,y)] for x in kx] for y in ky])
from scipy.ndimage import gaussian_filter,map_coordinates
D=gaussian_filter(np.maximum(D,0),2)
gx,gz=np.meshgrid(W0+np.arange(nx)*G,H0+np.arange(nz)*G)
lon=gx/KX+LON0;lat=-gz/KY+LAT0;n=2**13
px=((lon+180)/360*n-kx[0])*256;py=((1-np.arcsinh(np.tan(np.radians(lat)))/math.pi)/2*n-ky[0])*256
E=map_coordinates(D,[py,px],order=1,mode='nearest')
def surf(e): # 땅속 깊은 구간은 산을 깎지 않는다
    if not e['low']: return [e['L']]
    p,y=walk(e,8);r=[];cur=[]
    for a_,v in zip(p+[None],y+[-99]):
        if a_ and v>-ROOF: cur.append(a_)
        else:
            if len(cur)>1: r.append(LineString(cur))
            cur=[]
    return r
allr=unary_union([q for e in edges for q in surf(e)]) if edges else Point(1e7,1e7); shapely.prepare(allr)
pts=shapely.points(gx.ravel(),gz.ravel()); dist=shapely.distance(pts,allr).reshape(gx.shape)
shapely.prepare(land);inl=shapely.contains(land,pts).reshape(gx.shape); dw=(shapely.distance(pts,wat).reshape(gx.shape) if not wat.is_empty else np.full(gx.shape,1e4))
f=np.clip((dist-46)/110,0,1);f=f*f*(3-2*f)
HM=np.where(inl,np.maximum(E-5,0)*f*np.clip(dw/60,0,1),0)
log('terrain',nx,nz,'max',HM.max())
def hAt(x,z):
    u=(x-W0)/G;v=(z-H0)/G;i,j=int(u),int(v)
    if not(0<=i<nx-1 and 0<=j<nz-1): return 0
    u-=i;v-=j;return (HM[j,i]*(1-u)+HM[j,i+1]*u)*(1-v)+(HM[j+1,i]*(1-u)+HM[j+1,i+1]*u)*v
# ---------- buildings
B=[]
LM={'벡스코 제1전시장':(26,2),'벡스코 제2전시장':(28,2),'벡스코 컨벤션홀':(24,2),'벡스코 오디토리움':(28,2),'Shinsegae':(58,3),'롯데백화점':(60,3),'빅루프':(-1,4),'스몰루프':(-1,4),'시네마운틴':(34,3),'비프힐':(22,3),'누리마루 APEC 하우스':(14,5),'The Bay 101':(12,3),'영상산업센터':(48,1),'롯데백화점 광복점':(56,3),'롯데백화점 부산본점':(62,3)}
import re
SQ=box(*CORE.buffer(120).bounds)
for d in rd('building') if not os.environ.get('NOB') else []:
    if d['g'].geom_type!='Polygon': continue
    p=d;nm=(p['names'] or {}).get('primary') or '';g=proj(d['g'])
    h=p.get('height') or (p.get('num_floors') or 0)*3.1; ty=0
    c=g.centroid;ar=g.area
    if ar<45 or not SQ.contains(c) or not FULL.contains(c): continue
    r=(math.sin(c.x*12.9+c.y*78.2)*43758.5)%1;apt=False
    if h<=0 and nm not in LM: # 층수가 없는 아파트: 동 번호, 종류, 길쭉한 모양으로 알아본다
        rr=g.minimum_rotated_rectangle;e_=list(rr.exterior.coords) if rr.geom_type=='Polygon' else None
        if e_:
            a_,b_=sorted((math.dist(e_[0],e_[1]),math.dist(e_[1],e_[2])));num=re.search(r'(\d{2,4})동$|^(\d{3})$',nm)
            apt=bool(num) or '아파트' in nm or p.get('class') in('apartments','residential') and ar>330 or not nm and not p.get('class') and ar>380 and 9.5<a_<17 and b_/a_>2.6 and b_>36 and ar>.72*a_*b_
            if apt:
                k_=(math.sin(round(c.x/260)*7.3+round(c.y/260)*3.1)*4375.5)%1;h=(12+int(k_*14)+int(r*3))*2.9 if ar>300 else 5*2.9
    if nm in LM: h,ty=LM[nm]
    elif g.area>20000 and math.dist((c.x,c.y),P((129.16884,35.16045)))<60: h,ty=30,3
    elif h<48 and not apt or ar<200:
        if ar>30000: continue
        if h<=0: h=(2+int(r*3.2) if ar<260 else 3+int(r*4) if ar<900 else 3+int(r*3) if ar<2500 else 3)*3.1+.6
        if g.buffer(-.4).intersects(solidR): continue
        ty=6
    else: ty=1 if h>125 else 0
    if ty not in(4,) and solidR.intersects(g.buffer(-1)):
        if g.intersection(solidR).area>.15*g.area or ty<2: continue
    if ty==4 and nm=='스몰루프' and any(b[2]==4 and b[5]==nm for b in B): continue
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
TS=500; WT=C.defaultdict(lambda:[[],[],[]]);tiles=C.defaultdict(lambda:[[],[],[]]) # verts, idx
ox,oz=OX,OZ;KI0,KJ0=RI*RN*3,RJ*RN*3;KI1,KJ1=KI0+RN*3,KJ0+RN*3
def key(x,z): return(int((x-ox)//TS),int((z-oz)//TS))
def add(k,vs,idx,c):
    if not(KI0<=k[0]<KI1 and KJ0<=k[1]<KJ1): return
    t=(WT if c==9 else tiles)[k];b=len(t[0]);t[0]+= [(x,z,u,c) for x,z,u in vs]; t[1]+=[b+i for i in idx]
def poly_layer(g,c,region):
    if g.is_empty: return
    shapely.prepare(g)
    for i in range(KI0,KI1):
        for j in range(KJ0,KJ1):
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
lands=land;BRG=unary_union([road,sideM,side]).intersection(wat.buffer(.3)) if not wat.is_empty else Polygon()
if not hole.is_empty: BRG=BRG.difference(hole)
poly_layer(shapely.make_valid(unary_union([land,BRG])),0,land); poly_layer(green.intersection(lands).simplify(.6),1,DOM); poly_layer(forest.intersection(lands).simplify(1),11,DOM)
poly_layer(sand.simplify(.5),2,DOM); poly_layer(plaza.simplify(.5),3,DOM); poly_layer(side,4,DOM); poly_layer(road,5,DOM)
poly_layer(wat.difference(hole),9,DOM)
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
    if not WL: return up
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
    if CUT is None: return strip_(p,o,w,c,a,b,ys,ex,us)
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
    ds=[a]+[x for x in sorted([*cum,*ex,*np.arange(60,L_,60)]) if a+.3<x<L_-b-.3]+[L_-b] # 칸보다 긴 조각은 저장할 때 잘려 차선이 사라지므로 60 m마다 나눈다
    q=[ln.interpolate(x).coords[0] for x in ds]
    if callable(o): O_=[o(x) for x in ds];l=[offs(q,O_[i]-w/2)[i] for i in range(len(q))];r=[offs(q,O_[i]+w/2)[i] for i in range(len(q))]
    else: l=offs(q,o-w/2);r=offs(q,o+w/2)
    dr_=ds;ds=[x*us for x in ds]
    if ys is None:
        for i in range(len(q)-1):
            k=key((q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2)
            add(k,[(*l[i],ds[i]),(*r[i],ds[i]),(*l[i+1],ds[i+1]),(*r[i+1],ds[i+1])],[0,2,1,1,2,3],c)
    else:
        hh=np.interp(dr_,cum,ys)
        elev.append(([(l[i][0],hh[i],l[i][1],ds[i],c) for i in range(len(q))]+[(r[i][0],hh[i],r[i][1],ds[i],c) for i in range(len(q))],len(q)))
def cross_quad(e,at_b,off,depth,c,lo,hi):
    """quad across road from lateral lo..hi, beginning off from end, depth away"""
    p=e['pts'][::-1] if at_b else e['pts'];ln=LineString(p)
    if off+depth>ln.length: return
    a=ln.interpolate(off).coords[0];b=ln.interpolate(off+depth).coords[0];dx,dz=(b[0]-a[0])/depth,(b[1]-a[1])/depth
    f=lambda q,o:(q[0]-dz*o,q[1]+dx*o)
    vs=[(*f(a,lo),0),(*f(a,hi),hi-lo),(*f(b,lo),0),(*f(b,hi),hi-lo)]
    add(key(*a),vs,[0,2,1,1,2,3],c)
TXM=[] # 떠 있는 표시: (세모 좌표들, 종류)
def put_tris(e,dirn,d,o,T,c):
    """노면에 세모들을 그린다. T: (오른쪽, 앞쪽) m 좌표, d: 길 위 거리, dirn: 진행 방향"""
    l=e['L'];LL=l.length;P={}
    def at(x,y):
        q=min(LL,max(0,d+dirn*y));p=l.interpolate(q);a=l.interpolate(max(0,q-.5));b=l.interpolate(min(LL,q+.5));t=math.dist((a.x,a.y),(b.x,b.y)) or 1;ux,uz=(b.x-a.x)/t*dirn,(b.y-a.y)/t*dirn;return (p.x-uz*(x+o),yat(LI[id(e)],p) if e['hi']>.06 else 0.,p.y+ux*(x+o))
    for t in T:
        v=[P.setdefault(q,at(*q)) for q in t]
        if e['hi']>.06: TXM.append((v,c))
        else:
            if (v[1][0]-v[0][0])*(v[2][2]-v[0][2])-(v[1][2]-v[0][2])*(v[2][0]-v[0][0])>0: v=v[::-1]
            add(key(v[0][0],v[0][2]),[(q[0],q[2],0) for q in v],[0,1,2],c)
LI={id(e):i for i,e in enumerate(edges)}
ARW={}
def tri3(e,at_b,d,o,m):
    T=[];sh=.09;q=lambda *P:T.extend([(P[0],P[k],P[k+1]) for k in range(1,len(P)-1)])
    if m==8: return
    if m&2: q((-sh,0),(sh,0),(sh,3.4),(-sh,3.4));q((-.42,3.3),(.42,3.3),(0,5.2))
    for bit,s in((1,-1),(4,1)):
        if not m&bit: continue
        y0=1.0 if m&2 else 2.6
        if not m&2: q((-sh,0),(sh,0),(sh,y0+.1),(-sh,y0+.1))
        q((-s*sh,y0-.1),(s*sh,y0-.1),(s*.55,y0+.75),(s*.55,y0+1.05));q((s*.5,y0+.35),(s*.5,y0+1.45),(s*1.15,y0+.9))
    put_tris(e,1 if at_b else -1,d,o,T,6)
GL={}
def glyph(ch):
    if ch in GL: return GL[ch]
    from fontTools.ttLib import TTFont
    from fontTools.pens.recordingPen import DecomposingRecordingPen
    global FT
    try: FT
    except NameError: FT=TTFont(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public','fonts','dohyeon.woff2'));
    g=FT.getBestCmap().get(ord(ch))
    if not g: GL[ch]=None;return None
    pen=DecomposingRecordingPen(FT.getGlyphSet());FT.getGlyphSet()[g].draw(pen);R_=[];c=[]
    for op,a in pen.value:
        if op=='moveTo': c=[a[0]]
        elif op=='lineTo': c.append(a[0])
        elif op=='curveTo':
            p0=c[-1];c+=[tuple((1-t)**3*p0[i]+3*t*(1-t)**2*a[0][i]+3*t*t*(1-t)*a[1][i]+t**3*a[2][i] for i in(0,1)) for t in(.33,.66,1)]
        elif op=='qCurveTo':
            pts=list(a);p0=c[-1]
            for k in range(len(pts)-1):
                q1=pts[k];q2=pts[k+1] if k==len(pts)-2 else ((pts[k][0]+pts[k+1][0])/2,(pts[k][1]+pts[k+1][1])/2);c+=[tuple((1-t)**2*p0[i]+2*t*(1-t)*q1[i]+t*t*q2[i] for i in(0,1)) for t in(.5,1)];p0=q2
        elif op in('closePath','endPath') and len(c)>2: R_.append(c)
    G=Polygon()
    for r in sorted(R_,key=lambda r:-abs(Polygon(r).area)): G=G.symmetric_difference(shapely.make_valid(Polygon(r)))
    em=FT['head'].unitsPerEm;G=shapely.affinity.scale(G,1/em,1/em,origin=(0,0)).simplify(.012);GL[ch]=([tuple(tuple(np.round(p,3)) for p in t.exterior.coords[:3]) for t in shapely.constrained_delaunay_triangles(G).geoms],FT['hmtx'][g][0]/em);return GL[ch]
import shapely.affinity
def rtext(e,dirn,d,o,t,wide=2.3,tall=3.6,c=6):
    """차로 폭 안에 길게 늘인 글자"""
    G=[glyph(ch) for ch in t]
    if not G or None in G: return
    W=sum(g[1] for g in G);k=min(wide/W,1.25);x=-W*k/2;T=[]
    for tr_,ad in G: T+=[tuple((x+p[0]*k,p[1]*tall) for p in q) for q in tr_];x+=ad*k
    put_tris(e,dirn,d,o,T,c)
def arrow(e,at_b,d,o,m):
    """차로 화살표. d: 화살표 꼬리 위치, o: 진행 방향 오른쪽 거리, m: 1 좌 2 직 4 우"""
    a=e['L'].interpolate(d).coords[0];b=e['L'].interpolate(max(0,min(e['L'].length,d+(1 if at_b else -1)))).coords[0];l=math.dist(a,b)
    if l<.5: return
    dx,dz=(b[0]-a[0])/l,(b[1]-a[1])/l
    if e['hi']>.06: return tri3(e,at_b,d,o,m)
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
    """(차로선, 가운데선)을 교차점 앞에서 얼마나 끊는가. 곧게 이어지는 더 큰 길의 차로선은 작은 길과 만나도 끊지 않는다"""
    m=0
    for at_b,off in e.get('xw',[]):
        if (e['b'] if at_b else e['a'])==n: m=max(m,off+.2)
    if m: return m,m
    o=[edges[j] for j in A[n] if edges[j] is not e and edges[j]['cls'] in MAIN]
    def dr(f):
        l=f['L'] if f['a']==n else LineString(f['L'].coords[::-1]);p=l.interpolate(min(3,l.length*.4));q=l.interpolate(min(15,l.length));return math.atan2(q.y-p.y,q.x-p.x)
    a0=dr(e);X=[];go=False
    for f in o:
        c=math.cos(dr(f)-a0);s_=abs(math.sin(dr(f)-a0))
        if c<-.8 and (not f['link'] or e['link']): go=True
        elif s_>.45 and not f['link']: X.append((f['w']/2/s_+1,f,s_))
        elif s_>.45 and e['link'] and not f['link']: X.append((f['w']/2/s_+1,f,s_))
    if not X: return 0,0
    t=min(30,max(x[0] for x in X));rk=lambda f:(PR.get(f['cls'],3),-f['w'])
    if go and not e['link'] and all(rk(e)<rk(x[1]) for x in X): return 0,t
    return t,t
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
def yat(j,q):
    e=edges[j]
    if e['hi']<=.06: return 0.
    P=e['pts'];return float(np.interp(L[j].project(q),np.r_[0,np.cumsum([math.dist(a,b) for a,b in zip(P,P[1:])])],e['y']))
BODY=[None]*len(edges)
def bod(j):
    if BODY[j] is None: BODY[j]=body(edges[j])
    return BODY[j]
pk=lambda x,k:(x['link'],PR.get(x['cls'],3),-x['w'],k)
def cuts(i):
    """(가운데선·차로선용, 가장자리선용) 지우는 곳, 본선에 나란히 붙은 연결로"""
    e=edges[i];lo=[];hi=[];lk=[];me=bod(i)
    if e['hi']<=.06: lo=[JZ[k] for k in JT.query(e['L']) if not JZ[k].is_empty];hi=lo[:]
    for j in tr.query(me):
        f=edges[j]
        if j==i or f['cls']=='service': continue
        x=bod(j).intersection(me)
        touch=f['link']!=e['link'] and bod(j).distance(me)<.6 and f['dir'] and e['dir']
        if x.area<.8 and not touch: continue
        # 겹치는 곳이 여럿이면 높이가 같은 곳만 본다
        ok=[q for q in(shapely.get_parts(x) if x.area>=.8 else [shapely.ops.nearest_points(bod(j),me)[0]]) if (c:=q.centroid) and abs(yat(j,c)-yat(i,c))<1.3]
        if not ok: continue
        z=bod(j).intersection(unary_union(ok).buffer(40)) if (f['hi']>.06 or e['hi']>.06) else bod(j)
        hi.append(z.buffer(-.45));ln_=e['L'].interpolate(e['L'].project(ok[0].centroid))
        if f['cls'] in MAIN and pk(f,j)<pk(e,i): lo.append(z.buffer(-.45))
        if f['link'] and not e['link']: lk.append(z)
    u=lambda q:(lambda v:(shapely.prepare(v),v)[1] if not v.is_empty else None)(unary_union(q)) if q else None
    return u(lo),u(hi),u(lk)
def runs(e,o,z): # 가장자리가 z에 붙어 있는 구간들
    ds=np.arange(0,e['L'].length,1.5);r=[];cur=None
    if len(ds)<4: return r
    P=[]
    for d in ds:
        p=e['L'].interpolate(d);a=e['L'].interpolate(max(0,d-.5));b=e['L'].interpolate(min(e['L'].length,d+.5));t=math.dist((a.x,a.y),(b.x,b.y)) or 1;P.append((p.x-(b.y-a.y)/t*o,p.y+(b.x-a.x)/t*o))
    ok=shapely.dwithin(z,shapely.points(P),.45)
    for d,k in zip(ds,ok):
        if k: cur=cur or [d,d];cur[1]=d
        elif cur: r.append(cur);cur=None
    if cur: r.append(cur)
    return [q for q in r if q[1]-q[0]>6]
for i_,e in enumerate(edges):
    if e['cls'] not in MAIN: continue
    C1,C2,LK_=cuts(i_);CUT=C1
    (ta,ca),(tb,cb)=trim(e,e['a']),trim(e,e['b']);us=.4 if e['cls']=='trunk' else 1; ys=e['y'] if e['hi']>.06 else None; w=e['w'];n=e['n']
    lw=(w-(.8 if e['dir'] else 1.2))/(n if e['dir'] else 2*n); e['lw']=lw
    if e['link']:
        CUT=C2
        if e['dir']: strip(e['pts'],-w/2+.3,.15,7,ta,tb,ys);strip(e['pts'],w/2-.3,.15,6,ta,tb,ys)
        else: strip(e['pts'],0,.15,7,ta,tb,ys);strip(e['pts'],-w/2+.3,.15,6,ta,tb,ys);strip(e['pts'],w/2-.3,.15,6,ta,tb,ys)
        CUT=C1
        for k in range(1,n if e['dir'] else 0): strip(e['pts'],-w/2+.4+k*(w-.8)/n,.13,8,ta,tb,ys)
        continue
    lm=e.get('lm',[])
    if e['dir']:
        CUT=C2;ex=tds(e);strip(e['pts'],-w/2+.3,.16,7,ta,tb,ys);strip(e['pts'],(lambda d:w/2-.3-tap(e,d)) if e['tp'] else w/2-.3,.15,6 if e['cls']=='trunk' else 7,ta,tb,ys,ex);CUT=C1
        # 연결로가 붙는 곳은 굵은 점선
        if LK_ is not None:
            CUT=None
            for sd in(-1,1):
                for q0,q1 in runs(e,sd*w/2,LK_): strip(e['pts'],sd*(w/2-.3),.3,8,max(ta,q0),max(tb,e['L'].length-q1),ys,(),1.6)
            CUT=C1
        if e['tp']: # 차로가 줄어드는 쪽의 차로선은 끝까지 긋지 않는다
            wd=body({**e,'tp':[]}).difference(body(e).buffer(.1)).buffer(1.5);CUT=wd if CUT is None else unary_union([CUT,wd]);shapely.prepare(CUT)
        so=min([25+o for b_,o,_,_ in lm if b_]+[0 if not lm else 99]) if lm and ys is None else tb
        so=max(so,tb) if lm and ys is None else tb
        for k in range(1,n):
            strip(e['pts'],-w/2+.4+k*lw,.13,8,ta,so,ys,(),us)
            if so>tb+3: strip(e['pts'],-w/2+.4+k*lw,.13,6,max(ta,e['L'].length-so),tb,ys) # 정지선 앞은 실선
    else:
        ex=dens(e) if e['bay'] else ();cv=(lambda d:bays(e,d)) if e['bay'] else (lambda d:0);wv=(lambda d:BH*bayv(e,d)) if e['bay'] else (lambda d:0);V=bool(e['bay'])
        for s in(-.17,.17): strip(e['pts'],(lambda d,s=s:cv(d)+s) if V else s,.15,7,max(ta,ca),max(tb,cb),ys,ex)
        for s in(-1,1):
            CUT=C2;strip(e['pts'],(lambda d,s=s:s*(w/2-.3+wv(d)-tap(e,d)/2)) if V or e['tp'] else s*(w/2-.3),.15,7,ta,tb,ys,sorted([*ex,*tds(e)]));CUT=C1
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
        for h in ed: # 좌회전 차로의 양쪽 경계를 모두 그린다
            for q in shapely.get_parts(h.difference(Z)):
                if q.length>1.5: strip(list(q.coords),0,.15,8,.2,0,None,(),4)
# 직진 유도선: 건너편 차로가 옆으로 어긋나거나 꺾이거나 교차로가 넓어 헷갈리는 곳에만, 직진 차로 경계를 점선으로 잇는다
nt_=0
for sid,(cx,cz,ap) in enumerate(sigs):
    Z=None;cand=[]
    for j,at_b,ph,off,mv,lm_,bay in ap:
        e=edges[j]
        if not mv&2 or e['link'] or e['hi']>.06: continue
        m_=[(lm_>>(3*q))&7 for q in range(e['n']+bay)];th=[q for q,m in enumerate(m_) if m&2]
        if not th: continue
        d_=e['L'].length-off if at_b else off;a=e['L'].interpolate(d_).coords[0];b=e["L"].interpolate(d_+(-3 if at_b else 3)).coords[0];l=math.dist(a,b)
        if l<.5: continue
        dx,dz=(a[0]-b[0])/l,(a[1]-b[1])/l;v0=BH*bayv(e,d_)
        best=None
        for k,kb,an in SL[sid]:
            f=edges[k]
            if (k==j and kb==at_b) or(f['dir'] and kb) or f['link'] or f['hi']>.06: continue
            t=(an-math.atan2(dz,dx)+3*math.pi)%(2*math.pi)-math.pi
            if abs(t)>.6 or (best and abs(t)>=best[0]): continue
            fo=next((o2 for b2,o2 in f.get('xw',[]) if b2==kb),8);fo=min(fo,f['L'].length*.8);q_=f['L'].length-fo if kb else fo;c=f['L'].interpolate(q_).coords[0];c2=f['L'].interpolate(q_+(-3 if kb else 3)).coords[0];l=math.dist(c,c2)
            if l<.5: continue
            best=(abs(t),c,((c2[0]-c[0])/l,(c2[1]-c[1])/l),f,q_)
        if not best: continue
        _,c,u,f,q_=best;cnt=min(len(th),f['n'])
        def ein(k): return ([-1.3,.2+BH]+[.2+BH+q*e['lw'] for q in range(1,9)])[k] if bay else(-e['w']/2+.4+k*e['lw'] if e['dir'] else .2+v0+k*e['lw'])
        eo=lambda k:-f['w']/2+.4+k*f['lw'] if f['dir'] else .2+BH*bayv(f,q_)+k*f['lw']
        P0=lambda o:(a[0]-dz*o,a[1]+dx*o);P1=lambda o:(c[0]-u[1]*o,c[1]+u[0]*o)
        def lat(o1,o2): p,q=P0(o1),P1(o2);return (q[0]-p[0])*-dz+(q[1]-p[1])*dx
        mid_=(ein(th[0])+ein(th[0]+cnt))/2;s0=min(range(f['n']-cnt+1),key=lambda s:abs(lat(mid_,(eo(s)+eo(s+cnt))/2)))
        shift=abs(lat(mid_,(eo(s0)+eo(s0+cnt))/2));bend=math.acos(max(-1,min(1,dx*u[0]+dz*u[1])));far=math.dist(a,c)
        if not(shift>1.8 or (bend>.21 and far>20) or (far>60 and cnt>1)) or shift>12 or far<14 or far>110: continue
        if Z is None:
            Z=[]
            for j2,b1,an in SL[sid]:
                g_=edges[j2]
                for b2,o2 in g_.get('xw',[]):
                    if b2!=b1: continue
                    a_,b_=(g_['L'].length-o2-.3,g_['L'].length-max(.5,o2-6.7)) if b1 else (max(.5,o2-6.7),o2+.3);Z.append(shapely.ops.substring(g_['L'],max(0,a_),b_).buffer(g_['w']/2+BH,cap_style='flat'))
            Z=unary_union(Z)
        ls=[]
        for i_ in (range(1,cnt) if cnt>1 else range(2)):
            h=LineString(gpath(P0(ein(th[0]+i_)),(dx,dz),P1(eo(s0+i_)),u))
            parts=[q for q in shapely.get_parts(h.difference(Z)) if q.length>1.5]
            if sum(q.length for q in parts)>=8 and len(parts)==1: ls.append(parts[0])
        if ls: cand.append((shift+bend*8+far/40,ls))
    got=[] # 서로 가로지르는 방향은 더 헷갈리는 쪽 하나만 긋는다
    for _,ls in sorted(cand,key=lambda t:-t[0]):
        if any(x.crosses(y) for x in ls for y in got): continue
        got+=ls;nt_+=1
        for q in ls: strip(list(q.coords),0,.15,8,.2,0,None,(),4)
log('straight guides',nt_)
# 갈림길 색깔 유도선, 노면 글자, 안전지대 빗금
for m,j,rt in N_['GUIDE']:
    if m not in lid or j not in lid: continue
    e,f=edges[lid[m]],edges[lid[j]]
    if e['hi']<=.06 and e['cls']!='trunk' : continue
    o=e['w']/2-.4-e['lw']/2;LL=e['L'].length;of=(f['w']/2-.4-f['lw']/2) if f['n']>1 else 0
    strip(e['pts'],o if rt else -o,.5,20,max(0,LL-150),0,e['y'] if e['hi']>.06 else None);strip(f['pts'],of if rt else -of,.5,20,0,max(0,f['L'].length-90),f['y'] if f['hi']>.06 else None)
def lane_o(e,k): return -e['w']/2+.4+(k+.5)*e['lw']
def clearof(e,d,n): # 교차로나 횡단보도 가까이에는 글자를 쓰지 않는다
    return all(abs((e['L'].length-o if b else o)-d)>n for b,o in e.get('xw',[])) and n<d+20
for g,d,kd,t,rt in N_['PAINT']:
    if g not in lid: continue
    e=edges[lid[g]];d=min(max(d,1),e['L'].length-7)
    if e['L'].length<14 or not e['dir']: continue
    if kd=='speed':
        if clearof(e,d,75):
            for k in range(e['n']): rtext(e,1,d,lane_o(e,k),t,1.7,3.4)
    else:
        for k in range(e['n']):
            ex_=k==(e['n']-1 if rt else 0);tri3(e,True,d,lane_o(e,k),(2|(4 if rt else 1) if e['n']<3 else 4 if rt else 1) if ex_ else 2)
            if ex_ and t and d>9: rtext(e,1,d-6.5,lane_o(e,k),t,2.4,3.6)
for q,a in GORE:
    c=q.centroid;s_=a['L'].project(c);u0=a['L'].interpolate(max(0,s_-1));u1=a['L'].interpolate(min(a['L'].length,s_+1));t_=math.degrees(math.atan2(u1.y-u0.y,u1.x-u0.x))+45;r=q.bounds;R_=max(r[2]-r[0],r[3]-r[1]);h=unary_union([shapely.affinity.rotate(box(c.x-R_,c.y+k-.2,c.x+R_,c.y+k+.2),t_,origin=(c.x,c.y)) for k in np.arange(-R_,R_,1.6)]).intersection(q.buffer(-.12))
    h=unary_union([h,q.buffer(-.08).difference(q.buffer(-.24))])
    for z in shapely.get_parts(h):
        if z.geom_type=='Polygon' and z.area>.03: 
            for tr_ in shapely.constrained_delaunay_triangles(z.simplify(.03)).geoms:
                v=list(tr_.exterior.coords)[:3]
                if (v[1][0]-v[0][0])*(v[2][1]-v[0][1])-(v[1][1]-v[0][1])*(v[2][0]-v[0][0])>0: v=v[::-1]
                add(key(c.x,c.y),[(*p,0) for p in v],[0,1,2],6)
log('skipped guides',nk_)
log('colour guides',nc_)
log('left guides',ng)
RZ=raised()
for p,q in WALLS: add(key((p[0]+q[0])/2,(p[1]+q[1])/2),[(*p,0),(*q,0)],[],17);k_=tiles[key((p[0]+q[0])/2,(p[1]+q[1])/2)];n_=len(k_[0]);add(key((p[0]+q[0])/2,(p[1]+q[1])/2),[(*p,0),(*q,0)],[-2,-1,0,0,-1,1],18)
log('kerb walls',len(WALLS))
log('kinds',sorted(C.Counter(v[3] for t in tiles.values() for v in t[0]).items()))
log('marks',sum(len(t[0]) for t in tiles.values()),'elev strips',len(elev))
# ---------- elevated structure
EV=[];EI=[];EK=[];RAIL=[]
EL=[i for i,e in enumerate(edges) if e['hi']>.06]
eb=[L[i].buffer(edges[i]['w']/2-.15,cap_style='flat') for i in EL];et=STRtree(eb)
def tk(x,z): i,j=int((x-CX0)//BT),int((z-CZ0)//BT);return (i,j) if 0<=i<RN and 0<=j<RN else None
def quad(a,b,c,d,col):
    EV.append(((*a,0,col),(*b,0,col),(*c,0,col),(*d,0,col)));EK.append(tk((a[0]+d[0])/2,(a[2]+d[2])/2))
pill=[]
def yat(j,q):
    P=edges[j]['pts'];return np.interp(L[j].project(q),np.r_[0,np.cumsum([math.dist(a,b) for a,b in zip(P,P[1:])])],edges[j]['y'])
for i in EL:
    e=edges[i];p=[];y=[]
    for (a_,b_,ya,yb) in zip(e['pts'],e['pts'][1:],e['y'],e['y'][1:]):
        k_=max(1,math.ceil(math.dist(a_,b_)/14))
        for q_ in range(k_): p.append((a_[0]+(b_[0]-a_[0])*q_/k_,a_[1]+(b_[1]-a_[1])*q_/k_));y.append(ya+(yb-ya)*q_/k_)
    p.append(e['pts'][-1]);y.append(e['y'][-1]);w=e['w']/2+.35;dd_=np.r_[0,np.cumsum([math.dist(a,b) for a,b in zip(p,p[1:])])]
    if e['tp']: # 폭이 바뀌는 경계에 점을 더 둔다
        x_=np.unique(np.r_[dd_,[q for q in tds(e) if .5<q<dd_[-1]-.5]]);p=[(float(np.interp(q,dd_,[a[0] for a in p])),float(np.interp(q,dd_,[a[1] for a in p]))) for q in x_];y=[float(v) for v in np.interp(x_,dd_,y)];dd_=x_
        l=[offs(p,-sidew(e,q)[0]-.35)[k] for k,q in enumerate(dd_)];r=[offs(p,sidew(e,q)[1]+.35)[k] for k,q in enumerate(dd_)]
    else: l=offs(p,-w);r=offs(p,w)
    cum=0
    for s in range(len(p)-1):
        if abs(y[s])<=.02 and abs(y[s+1])<=.02: continue
        y0,y1=y[s],y[s+1];A_=(l[s][0],y0,l[s][1]);B_=(r[s][0],y0,r[s][1]);C_=(l[s+1][0],y1,l[s+1][1]);D_=(r[s+1][0],y1,r[s+1][1])
        quad(A_,C_,B_,D_,5)
        if min(y0,y1)<-.02: # 지하로 내려가는 길: 옆벽, 깊어지면 천장과 조명
            cov=(y0+y1)/2<-ROOF;tp=lambda q:(q[0],q[1]+ROOF if cov else .9,q[2]);mm=Point((p[s][0]+p[s+1][0])/2,(p[s][1]+p[s+1][1])/2);my=(y0+y1)/2
            for u,v in((A_,C_),(B_,D_)):
                m=Point((u[0]+v[0])/2,(u[2]+v[2])/2)
                if any(EL[q]!=i and abs(yat(EL[q],m)-my)<1.6 for q in et.query(m) if eb[q].contains(m)): continue
                if not cov and road.contains(m): tt=lambda q:(q[0],0,q[2])
                else: tt=tp
                if cov: mid=lambda q,t:(q[0],q[1]+t,q[2]);quad(u,v,mid(u,1.1),mid(v,1.1),13);quad(mid(u,1.1),mid(v,1.1),mid(u,3.1),mid(v,3.1),22);quad(mid(u,3.1),mid(v,3.1),tt(u),tt(v),13)
                else: quad(u,v,tt(u),tt(v),13)
            if cov:
                quad(tp(A_),tp(B_),tp(C_),tp(D_),14)
                lx,lz=(C_[0]-A_[0],C_[2]-A_[2]);ll=math.hypot(lx,lz) or 1;lx,lz=lx/ll,lz/ll
                if s%2==0:
                    for f_ in(.25,.75): # 천장등
                        cx_,cz_=A_[0]+(B_[0]-A_[0])*f_,A_[2]+(B_[2]-A_[2])*f_;yy=(y0+y1)/2+ROOF-.06;nx_,nz_=-lz*.28,lx*.28;ln_=min(4,ll*.8);quad((cx_-nx_,yy,cz_-nz_),(cx_+nx_,yy,cz_+nz_),(cx_-nx_+lx*ln_,yy,cz_-nz_+lz*ln_),(cx_+nx_+lx*ln_,yy,cz_+nz_+lz*ln_),23)
            continue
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
            q=Point(pp); under=any(abs(0)==0 and L[j].distance(q)<edges[j]['w']/2+1.4 for j in tr.query(q.buffer(12)) if j!=i and -1<yat(j,q)<yy-3)
            if not (road.contains(q) or under): pill.append((pp[0],yy-1.3,pp[1],math.atan2(p[s+1][1]-p[s][1],p[s+1][0]-p[s][0]),e['w']))
for vs,nn in elev:
    pass
# 물 위의 낮은 다리: 난간과 옆면
if not BRG.is_empty:
    wb=wat.buffer(-.4);shapely.prepare(wb);deck_=unary_union([BRG.buffer(.02)]);nr_=0
    allb=unary_union([road,sideM,side]);bd_=allb.boundary.intersection(wb)
    for g in shapely.get_parts(shapely.line_merge(bd_) if bd_.geom_type!='LineString' else bd_):
        if g.geom_type!='LineString' or g.length<2: continue
        c=list(g.simplify(.15).segmentize(14).coords)
        for a,b in zip(c,c[1:]):
            if math.dist(a,b)<.05: continue
            mm=Point((a[0]+b[0])/2,(a[1]+b[1])/2)
            if any(edges[q]['hi']>.06 and edges[q]['L'].distance(mm)<edges[q]['w']/2+.6 and abs(yat(q,mm))<1.5 for q in tr.query(mm.buffer(1))): continue # 고가로 이어지는 곳은 막지 않는다
            quad((a[0],-1.1,a[1]),(b[0],-1.1,b[1]),(a[0],.14,a[1]),(b[0],.14,b[1]),13);quad((a[0],.14,a[1]),(b[0],.14,b[1]),(a[0],1.1,a[1]),(b[0],1.1,b[1]),12);nr_+=1
    log('bridge rails',nr_)
MQ=C.defaultdict(list) # 떠 있는 차선: 칸마다 네모로
for v,c in TXM:
    k=tk(v[0][0],v[0][2])
    if k: MQ[k].append(((*v[0],0,c),(*v[1],0,c),(*v[2],0,c),(*v[2],0,c)))
for vs,nn in elev:
    for i in range(nn-1):
        a,b_=vs[i],vs[nn+i+1];k=tk((a[0]+b_[0])/2,(a[2]+b_[2])/2)
        if k: MQ[k].append((vs[i],vs[i+1],vs[nn+i],vs[nn+i+1]))
log('elevated quads',len(EV),sum(map(len,MQ.values())),'pillars',len(pill))
# coast walls
CW=[]
cb=wat.boundary.intersection(SHOW.buffer(-2)) if not wat.is_empty else Point(0,0)
for g in getattr(cb,'geoms',[cb]):
    if g.geom_type!='LineString': continue
    c=list(g.simplify(2).coords)
    for a,b in zip(c,c[1:]):
        n_=max(1,math.ceil(math.dist(a,b)/300))
        for q in range(n_): CW.append((a[0]+(b[0]-a[0])*q/n_,a[1]+(b[1]-a[1])*q/n_,a[0]+(b[0]-a[0])*(q+1)/n_,a[1]+(b[1]-a[1])*(q+1)/n_))
log('coast',len(CW))
# ---------- mask
X0,Z0,X1,Z1=CX0,CZ0,CX1,CZ1;MS=4;mw=int((X1-X0)/MS);mh=int((Z1-Z0)/MS);im=Image.new('L',(mw,mh),0);dr=ImageDraw.Draw(im)
def fill(g,v):
    for p in getattr(g,'geoms',[g]):
        if p.geom_type!='Polygon':continue
        dr.polygon([((x-X0)/MS-.5,(z-Z0)/MS-.5) for x,z in p.exterior.coords],fill=v)
        for h in p.interiors: pass
M=np.zeros((mh,mw),np.uint8);mx,mz=np.meshgrid(X0+(np.arange(mw)+.5)*MS,Z0+(np.arange(mh)+.5)*MS);mp=shapely.points(mx.ravel(),mz.ravel())
def inside(g): shapely.prepare(g);return shapely.contains(g,mp).reshape(mh,mw)
M[~inside(land.intersection(FULL))]=1 # 시 경계 밖은 막는다
for b in B:
    if b[2]!=4: fill(b[4],1)
M|=np.asarray(im)
hh=np.array([hAt(x,z) for x,z in zip(mx.ravel(),mz.ravel())]).reshape(mh,mw);M[hh>1.2]=1
gsurf=unary_union([road,side,sideM,Polygon()]).buffer(1.5);M[inside(gsurf)]=0
if not hole.is_empty: M[inside(hole)]=1
log('mask blocked',M.mean())
# 칸 가운데가 보도 안쪽 0.4 m에 들 때만 턱으로 본다(차로 쪽으로 번지지 않게)
RZ_=RZ.buffer(-.4);nx_r,nz_r=int(X1-X0),int(Z1-Z0);RA=np.zeros((nz_r,nx_r),bool)
log('raised prep')
for p in getattr(RZ_,'geoms',[RZ_]):
    if p.geom_type!='Polygon' or p.is_empty: continue
    for q in shapely.get_parts(shapely.make_valid(p)):
        a,b_,c,d_=q.bounds;i0,i1=max(0,int(a-X0-.5)),min(nx_r-1,int(c-X0+.5));j0,j1=max(0,int(b_-Z0-.5)),min(nz_r-1,int(d_-Z0+.5))
        for ja in range(j0,j1+1,200):
            for ia in range(i0,i1+1,200):
                gx_,gz_=np.meshgrid(np.arange(ia,min(i1,ia+199)+1),np.arange(ja,min(j1,ja+199)+1));sub=q.intersection(box(X0+ia-1,Z0+ja-1,X0+ia+202,Z0+ja+202)) if i1-i0>200 or j1-j0>200 else q
                if sub.is_empty: continue
                shapely.prepare(sub);RA[gz_,gx_]|=shapely.contains_xy(sub,X0+gx_+.5,Z0+gz_+.5)
log('raised mask')
# ---------- trees & lamps
def over(q,y,m,up=9.5): # 이 자리 위나 바로 옆에 다른 길이 지나가는가
    return any(edges[j]['hi']>.06 and edges[j]['L'].distance(q)<edges[j]['w']/2+m and y+1.3<yat(j,q)<y+up for j in tr.query(q.buffer(14)))
def onroad(q,y,m,me=None): # 같은 높이의 찻길 안인가
    return any(j!=me and edges[j]['L'].distance(q)<edges[j]['w']/2+m and abs(yat(j,q)-y)<1.6 for j in tr.query(q.buffer(14)))
HIGH=[j for j,e in enumerate(edges) if max(e['y'])>.06];HT=STRtree([edges[j]['L'] for j in HIGH])
def high(q,m,top): # 키가 top인 물건을 여기 세우면 고가나 연결로를 뚫는가
    for k in HT.query(q.buffer(14)):
        j=HIGH[k];e=edges[j]
        if e['L'].distance(q)<e['w']/2+m and .1<yat(j,q)<top: return True
    return False
LN_=0
trees=[];lamps=[];bu=STRtree([b[4] for b in B]);shapely.prepare(road);road_=road;road=solidR;rng=np.random.default_rng(1+RI*100+RJ)
def blockd(q): return any(B[k][4].distance(q)<2 for k in bu.query(q.buffer(2)))
for e in edges:
    if e['cls'] not in('secondary','tertiary') or e['hi']>.06 or e['link']: continue
    LL=e['L'].length
    for d in np.arange(9,LL-8,18):
        a=e['L'].interpolate(d).coords[0];b=e['L'].interpolate(d+1).coords[0];dx,dz=b[0]-a[0],b[1]-a[1]
        for s in((1,) if e['dir'] else(1,-1)):
            o=s*(e['w']/2+1.5);q=Point(a[0]-dz*o,a[1]+dx*o)
            if road.contains(q) or shapely.dwithin(road,q,.7) or not (land.contains(q) or sideM.contains(q)) or blockd(q) or over(q,0,1.5) or onroad(q,0,.5): continue
            k=int(d/18)
            if k%3==1: lamps.append((q.x,0,q.y,math.atan2(-s*dx,s*dz)))
            elif land.contains(q): trees.append((q.x,q.y,1 if '해변' in e['name'] or 'APEC' in e['name'] or '마린시티' in e['name'] else 0))
for i in EL:
    e=edges[i]
    if e['cls']!='trunk': continue
    for d in np.arange(20,e['L'].length,36):
        a=e['L'].interpolate(d).coords[0];b=e['L'].interpolate(min(d+1,e['L'].length)).coords[0];l=math.dist(a,b) or 1;dx,dz=(b[0]-a[0])/l,(b[1]-a[1])/l;hw_=sidew(e,d)[1];o=hw_+.62
        y=np.interp(d,np.r_[0,np.cumsum([math.dist(p,q) for p,q in zip(e['pts'],e['pts'][1:])])],e['y'])
        q=Point(a[0]-dz*o,a[1]+dx*o)
        if y>.3 and (onroad(q,y,.55,i) or over(q,y,1.6)): LN_+=1;continue
        if y>2: lamps.append((a[0]-dz*o,float(y),a[1]+dx*o,math.atan2(-dx,dz)))
log('street trees','lamps dropped',LN_)
# 숲: 길에서 보이는 거리까지만 나무를 심는다
if edges and not forest.is_empty:
    zone=forest.intersection(CORE).difference(wat)
    if not zone.is_empty:
        shapely.prepare(zone);n_=int(RS*RS/620);X_=rng.uniform(CX0,CX1,n_);Z_=rng.uniform(CZ0,CZ1,n_);ok=map_coordinates(dist,[(Z_-H0)/G,(X_-W0)/G],order=1)<215;X_,Z_=X_[ok],Z_[ok];ok=shapely.contains_xy(zone,X_,Z_);X_,Z_=X_[ok],Z_[ok];ok=~shapely.dwithin(solidR,shapely.points(X_,Z_),5) if len(X_) else []
        trees+=[(x,z,2) for x,z in zip(X_[ok],Z_[ok]) if not high(Point(x,z),2.5,9)]
log('trees',len(trees),'lamps',len(lamps))
# ---------- 정류장·전봇대·세워 둔 차
prk=[];poles=[];stops=[];sideP=side;shapely.prepare(sideP);shapely.prepare(land);RT=STRtree([e['L'] for e in edges]);pts_=[]
def rect(x,z,t,hw,hl):
    c,s=math.cos(t),math.sin(t);return Polygon([(x+c*a-s*b,z+s*a+c*b) for a,b in((hl,hw),(hl,-hw),(-hl,-hw),(-hl,hw))])
def okcar(x,z,t,m=.25,walk=True):
    q=rect(x,z,t,.95+m,2.3+m)
    if hAt(x,z)>.35 or road.intersects(q) or (walk and sideP.intersects(q)) or not land.contains(q) or not DOM.contains(q): return False
    return not any(B[k][4].intersects(q) for k in bu.query(q)) and not high(Point(x,z),2.2,3.2)
near_=C.defaultdict(list)
def free(x,z,d):
    a,b=int(x//8),int(z//8)
    return not any(math.dist((x,z),p)<d for i in(-1,0,1) for j in(-1,0,1) for p in near_[a+i,b+j])
def addp(x,z,t,d):
    if free(x,z,d): prk.append((x,z,t));near_[int(x//8),int(z//8)].append((x,z));return True
for d in rd('infrastructure'):
    p=d;g=proj(d['g'])
    if p.get('class')=='parking' and g.geom_type=='Polygon' and DOM.contains(g) and g.area>120:
        r=g.minimum_rotated_rectangle.exterior.coords;a,b=max(zip(r,r[1:]),key=lambda q:math.dist(*q));t=math.atan2(b[1]-a[1],b[0]-a[0]);c,s_=math.cos(t),math.sin(t);o=g.centroid;R=math.dist(a,b);n=0
        for row in range(-12,13):
            y=(row//2)*16.4+(2.6 if row%2 else 7.8)
            for i in range(int(-R/2/2.55),int(R/2/2.55)+1):
                if rng.random()>.68 or n>70: continue
                xx=o.x+c*i*2.55-s_*y;zz=o.y+s_*i*2.55+c*y;T=t+math.pi/2+(math.pi if rng.random()<.3 else 0)
                if g.contains(rect(xx,zz,T,.9,2.2)) and okcar(xx,zz,T,.05,False) and addp(xx,zz,T,2.4): n+=1
    if p.get('class')=='bus_stop':
        g=g.centroid # 면으로 그려진 정류장도 있다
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
            if not road.intersects(q) and land.contains(q) and not any(B[k][4].intersects(q) for k in bu.query(q)) and hAt(x,z)<.5 and not high(Point(x,z),2.5,4.5) and all(math.dist((x,z),s[:2])>30 for s in stops): stops.append((x,z,t));break
for e in edges:
    if e['hi']>.06 or e['link'] or e['cls'] not in('residential','unclassified','living_street','service'): continue
    LL=e['L'].length;rng=np.random.default_rng(gid[L.index(e['L'])] if 0 else int(abs(e['pts'][0][0]*7+e['pts'][0][1]*13)))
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
            if shapely.dwithin(road,q,.2) or not land.contains(q) or not DOM.contains(q) or not free(x,z,3.0) or any(B[k][4].distance(q)<.3 for k in bu.query(q.buffer(1))) or any(math.dist((x,z),p[:2])<14 for p in poles[-400:]) or high(q,1.6,11): continue
            if last is not None and d-last[0]<34 and any(1<yat(HIGH[k],edges[HIGH[k]]['L'].intersection(W_).representative_point())<11 for W_ in[LineString([(last[1],last[2]),(x,z)])] for k in HT.query(W_) if edges[HIGH[k]]['L'].intersects(W_)): last=None # 전깃줄이 고가를 뚫지 않게 끊는다
            poles.append((x,z,t,*(last[1:] if last is not None and d-last[0]<34 else (0,0,9))));last=(d,x,z,t);break
log('parked',len(prk),'poles',len(poles),'stops',len(stops))
# ---------- 도시고속도로 이정표: 기둥은 오른쪽 방호벽 밖
GS=C.defaultdict(list)
for g,d,kd,T,rf,x0_,x1_,rt in N_['SIGN']:
    if g not in lid: continue
    e=edges[lid[g]];LL=e['L'].length;d=min(max(d,1),LL-1)
    if LL<3: continue
    for bk in(0,-12,-25,-40,12): # 기둥 둘 자리를 찾는다
        d2=d+bk
        if not 1<=d2<=LL-1: continue
        p=e['L'].interpolate(d2);a=e['L'].interpolate(max(0,d2-1));b=e['L'].interpolate(min(LL,d2+1));t=math.dist((a.x,a.y),(b.x,b.y)) or 1;ux,uz=(b.x-a.x)/t,(b.y-a.y)/t;y=yat(lid[g],p)
        if y<-.3: continue
        for o in(e['w']/2+.75,e['w']/2+1.6,e['w']/2+2.6):
            q=Point(p.x-uz*o,p.y+ux*o)
            if onroad(q,y,.4) or (y>.3 and o>e['w']/2+.8): continue
            break
        else: continue
        if over(q,y,1) or over(p,y,1) or (y<.3 and blockd(q)): continue
        k=tk(q.x,q.y)
        if k: GS[k].append([round(q.x,1),round(y,2),round(q.y,1),round(math.atan2(uz,ux),3),round(o,1),round(e['w'],1),e['n'],kd,T,rf,x0_,x1_,rt,int(e['cls']=='trunk')])
        break
log('highway signs',sum(map(len,GS.values())))
# ---------- 칸 파일
def pack(path,arrs,meta):
    bio=bytearray();man={}
    for name,a in arrs.items():
        a=np.asarray(a)
        while len(bio)%4: bio.append(0)
        man[name]=[len(bio),int(a.size),{'uint16':'u2','int16':'i2','uint8':'u1','float32':'f4','uint32':'u4','int32':'i4'}[a.dtype.name]];bio.extend(a.tobytes())
    man['meta']=meta;js=json.dumps(man,ensure_ascii=False,separators=(',',':')).encode();raw=struct.pack('<I',len(js))+js;raw+=b' '*((4-len(raw)%4)%4)
    out=gzip.compress(raw+bytes(bio),9,mtime=0);open(path,'wb').write(out);return len(out)
def i16(a,k): return np.clip(np.round(np.array(a,float)*k),-32768,32767).astype(np.int16)
by=C.defaultdict(lambda:C.defaultdict(list))
def sort(name,items,f=lambda q:(q[0],q[1])):
    for q in items:
        k=tk(*f(q))
        if k: by[k][name].append(q)
sort('pill',pill,lambda q:(q[0],q[2]));sort('lamps',lamps,lambda q:(q[0],q[2]));sort('trees',trees);sort('park',prk);sort('poles',poles);sort('stops',stops);sort('coast',CW)
sort('B',B,lambda b:(b[4].centroid.x,b[4].centroid.y))
for q,k in zip(EV,EK):
    if k: by[k]['ev'].append(q)
tot=0;done=0;os.makedirs(OUT,exist_ok=True)
for ti in range(RN):
    for tj in range(RN):
        x0,z0=CX0+ti*BT,CZ0+tj*BT;q=by[ti,tj];o={};tl=[];tv=[];tx=[]
        def grid(T):
            tl=[];tv=[];tx=[]
            for k,(v,ix,_) in sorted(T.items()):
                if not(ti*3<=k[0]-KI0<ti*3+3 and tj*3<=k[1]-KJ0<tj*3+3) or not ix: continue
                X_,Z_=ox+k[0]*TS,oz+k[1]*TS;a=np.zeros((len(v),4),np.uint16);va=np.array(v)
                a[:,0]=np.clip(np.round((va[:,0]-X_+80)*80),0,65535);a[:,1]=np.clip(np.round((va[:,1]-Z_+80)*80),0,65535);a[:,2]=np.round((va[:,2]%1000)*50).astype(int)%65536;a[:,3]=va[:,3]
                tl.append([X_-80,Z_-80,sum(map(len,tv)),len(v),sum(map(len,tx)),len(ix)]);tv.append(a);tx.append(np.array(ix,np.uint32))
            tx=np.concatenate(tx) if tx else np.zeros(0,np.uint32)
            return tl,np.concatenate(tv) if tv else np.zeros((0,4),np.uint16),tx.astype(np.uint16) if len(tx)==0 or tx.max()<65536 else tx
        tl,o['tv'],o['ti']=grid(tiles);wl,wv,wi=grid(WT);o['wv']=wv[:,:2];o['wi']=wi
        ev=np.array(q['ev'],float).reshape(-1,5) if q['ev'] else np.zeros((0,5));mv=np.array(MQ[ti,tj],float).reshape(-1,4,5) if MQ[ti,tj] else np.zeros((0,4,5))
        if len(mv): mv[:,:,3]-=np.floor(mv[:,:1,3]/24)*24
        mv=mv.reshape(-1,5)
        enc=lambda a:np.c_[i16(a[:,0]-x0,20),i16(a[:,1],100),i16(a[:,2]-z0,20)]
        o['ev']=enc(ev);o['ek']=ev[::4,4].astype(np.uint8);o['mv']=enc(mv);o['mu']=i16(mv[:,3],100);o['mk']=mv[::4,4].astype(np.uint8)
        a,b=8+tj*30,8+ti*30;hm=HM[a:a+33,b:b+33]
        if hm.max()>.3: o['hm']=np.round(hm*10).astype(np.uint16)
        a,b=tj*375,ti*375;ms=M[a:a+375,b:b+375]
        o['mask']=np.packbits(ms!=0);o['rz']=np.packbits(RA[tj*BT:tj*BT+BT,ti*BT:ti*BT+BT],axis=1)
        if not o['rz'].any(): del o['rz']
        for n,w in(('pill',5),('lamps',4),('park',3),('poles',6),('stops',3),('coast',4)): o[n]=np.array(q[n],np.float32).reshape(-1)
        tr_=np.array(q['trees'],float).reshape(-1,3);o['trees']=np.c_[i16(tr_[:,0]-x0,16),i16(tr_[:,1]-z0,16),tr_[:,2].astype(np.int16)].reshape(-1)
        bl=q['B'];bp=[(x-x0,z-z0) for b in bl for x,z in b[3]];o['bh']=np.array([v for b in bl for v in(b[0],b[1],b[2],len(b[3]))],np.float32);o['bp']=i16(bp,8).reshape(-1)
        wx=[]
        for b in bl:
            P_=b[3]
            for i,(x,z) in enumerate(P_):
                x2,z2=P_[(i+1)%len(P_)];l=math.dist((x,z),(x2,z2)) or 1;nx_,nz__=(z2-z)/l,-(x2-x)/l;mx_,mz_=(x+x2)/2,(z+z2)/2
                if b[4].contains(Point(mx_+nx_*.3,mz_+nz__*.3)): nx_,nz__=-nx_,-nz__
                wx.append((mx_+nx_*5.5,mz_+nz__*5.5))
        o['bf']=(shapely.dwithin(road_,shapely.points(np.array(wx)),4.5) if wx else np.zeros(0)).astype(np.uint8)
        if not tl and not len(ev) and not len(CW) and not wl or not tl and not len(ev) and not len(o['coast']): continue # 온통 바다
        o={k:v for k,v in o.items() if np.size(v)}
        gi,gj=RI*RN+ti,RJ*RN+tj;n=pack(f'{OUT}/{gi}_{gj}.bin',o,dict(tiles=tl,water=wl,**({'gs':GS[ti,tj]} if GS[ti,tj] else {})));tot+=n;done+=1
inv=set(k for k in SHAPE if tk(sigs[k[0]][0],sigs[k[0]][1]))
json.dump([[SID[k[0]],gid[k[1]],int(k[2]),SHAPE[k]] for k in inv],open(f'{RAW}/shape_{RI}_{RJ}.json','w'))
log('DONE tiles',done,'KB',tot//1024)
