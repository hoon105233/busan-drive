"""3단계: 도시 전체가 함께 쓰는 파일(city.bin): 도로망, 신호, 길 이름, 전체 지도용 땅 모양, 칸 목록"""
import sys,os,json,glob,pickle,struct,gzip,hashlib
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H);sys.stdout.reconfigure(encoding='utf-8')
from common import *
import pyarrow.parquet as pq
from shapely.ops import unary_union
RAW,OUT=sys.argv[1:3];N=pickle.load(open(RAW+'/net.pkl','rb'));DOM=pickle.load(open(RAW+'/dom.pkl','rb'));E=N['edges']
bio=bytearray();man={}
def put(name,arr):
    while len(bio)%4: bio.append(0)
    a=np.asarray(arr);man[name]=[len(bio),int(a.size),{'uint16':'u2','int16':'i2','uint8':'u1','float32':'f4','uint32':'u4','int32':'i4'}[a.dtype.name]];bio.extend(a.tobytes())
# 지도에 외국어로만 적힌 도로 이름을 한글로 바꾼다
KO={'Noksansaneop-daero':'녹산산업대로','Garak-daero':'가락대로','Saneop Bridge':'산업교','Samnak 3 Hogyo':'삼락3호교','Hakgam-daero':'학감대로','洛東大路':'낙동대로','Singman-ro':'식만로','Gimhae Bridge':'김해교','Sinjeong Bridge':'신정교','Nakdongbuk-ro':'낙동북로','Dǒkchǒn-ro 14-Bǒngil':'덕천로14번길','海洋路':'해양로','Γέφυρα Νάμχανγκ':'남항대교','太宗路':'태종로','Busandaegyo Bridge':'부산대교','冬栢路':'동백로','Gwanmun-daero':'관문대로','Namhae Expressway':'남해고속도로','Jungang-daero':'중앙대로','Sewol Bridge':'세월교','Geumjeongno':'금정로','Saemaeulgyo':'새마을교','Cheyukgongwon-ro':'체육공원로','Bugok Bridge':'부곡교','釜山大学路':'부산대학로','Jungangcheonno':'중앙천로','Yeonsangyogil':'연산교길','Bansongno':'반송로','Jwadongsunhwan-ro':'좌동순환로','Br. Jwasuyeong':'좌수영교','Songjeonghaebyeongil':'송정해변길','Songjeongno':'송정로','東海高速道路':'동해고속도로','機張大路':'기장대로','Bansong-ro':'반송로','Gaejwa-ro':'개좌로','鉄馬路':'철마로','Hageun 2 Bridge':'하근2교','Hageun Bridge':'하근교'}
import re
for e in E: e['name']=KO.get(e['name'],e['name'] if re.search('[가-힣]',e['name']) else '')
names=sorted({e['name'] for e in E});ni={n:i for i,n in enumerate(names)};nid={n:i for i,n in enumerate(N['nodes'])}
CL=['trunk','secondary','tertiary','residential','unclassified','living_street','service'];eh=[];xy=[];yy=[]
for e in E:
    eh.append([nid[e['a']],nid[e['b']],len(e['pts']),e['dir'],e['n'],round(e['w']*100),round(e['lw']*100),ni[e['name']],e['spd'],CL.index(e['cls']),int(e['link'])]);xy+=e['pts'];yy+=e['y']
# 압축이 잘 되게 이웃한 값의 차이로 적는다
eh=np.array(eh,np.int32).T.copy();eh[:2,1:]-=eh[:2,:-1].copy();put('eh',eh)
q=np.round(np.array(xy)*50).astype(np.int32);q[1:]-=q[:-1].copy();put('ex',q[:,0]);put('ez',q[:,1]);put('ey',np.round(np.array(yy)*100).astype(np.int16))
SH={}
for f in glob.glob(RAW+'/shape_*.json'):
    for s,j,b,v in json.load(open(f)): SH[s,j,b]=v
sg=[];sa=[]
for s,(x,z,ap) in enumerate(N['sigs']):
    sg+=[x,z,len(sa)//8,len(ap)]
    for j,at_b,ph,off,mv,lm,bay in ap: sa+=[j,int(at_b),ph,off,mv,lm,bay,SH.get((s,j,int(at_b)),0)]
put('sg',np.array(sg,np.float32));put('sa',np.array(sa,np.float32));put('xw',np.array([v for t in N['XW'] for v in t],np.float32))
put('by',np.array([v for i,e in enumerate(E) for b in e['bay'] for v in(i,int(b[0]),b[1],b[2],b[3])],np.float32))
put('tp',np.array([v for i,e in enumerate(E) for b,w,l in e['tp'] for v in(i,int(b),w,l)],np.float32)) # 차로 수가 바뀌며 폭이 줄어드는 곳
# 전체 지도용 땅 모양: 3 m 단위 정수, 고리마다 길이
def rd(f): return pq.read_table(f'{RAW}/{f}.parquet').to_pylist()
def poly(f,c,tol,mn): return shapely.make_valid(unary_union([shapely.make_valid(proj(g)) for d in rd(f) if c(d) for g in [shapely.from_wkb(d['geometry'])] if 'Polygon' in g.geom_type])).simplify(tol)
AREA=DOM.buffer(1200).simplify(30);wat=poly('water',lambda d:d['class'] in('ocean','river','canal','water','pond'),12,0);land=AREA.difference(wat)
G={'land':land,'green':poly('land',lambda d:d['subtype']=='forest',18,0).intersection(DOM).intersection(land),'sand':poly('land',lambda d:d['class']=='beach',8,0).intersection(land),'out':AREA.difference(DOM).intersection(land)}
for k,g in G.items():
    n=[];v=[]
    for p in shapely.get_parts(g):
        if p.geom_type!='Polygon' or p.area<(600 if k=='sand' else 4000): continue
        for r in [p.exterior,*p.interiors]:
            c=np.round(np.array(r.coords)[:-1]/3).astype(np.int16)
            if r is not p.exterior and shapely.Polygon(r).area<4000: continue
            n.append(len(c));v.append(c)
    put('m_'+k+'_n',np.array(n,np.uint16));put('m_'+k,np.concatenate(v).reshape(-1))
T={};tot=0
for f in sorted(glob.glob(OUT+'/t/*.bin')): b=open(f,'rb').read();tot+=len(b);T[os.path.basename(f)[:-4]]=hashlib.sha1(b).hexdigest()[:6]
man['meta']=dict(names=names,nodes=len(nid),dom=[round(v,1) for v in DOM.bounds],grid=[OX,OZ,BT],tiles=T)
js=json.dumps(man,ensure_ascii=False,separators=(',',':')).encode();raw=struct.pack('<I',len(js))+js;raw+=b' '*((4-len(raw)%4)%4)
out=gzip.compress(raw+bytes(bio),9,mtime=0);open(OUT+'/city.bin','wb').write(out)
print('city KB',len(out)//1024,'raw KB',(len(raw)+len(bio))//1024,'tiles',len(T),'MB',round(tot/1e6,1),'turn shapes',len(SH))
