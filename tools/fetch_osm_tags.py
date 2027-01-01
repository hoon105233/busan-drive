"""큰길의 차로 수·차로별 방향·이정표 같은 OSM 태그를 받는다.
  python fetch_osm_tags.py 자료폴더
Overture에는 차로 수가 없어서, 공개된 전체 OSM 파일(AWS osm-pds, 약 90 GB)에서 부산 길이 든 조각만 이분 탐색으로 골라 읽는다"""
import sys,re,json,zlib,struct,time,threading,http.client,ssl,urllib.request
from concurrent.futures import ThreadPoolExecutor,wait,FIRST_COMPLETED
import pyarrow.parquet as pq
RAW=sys.argv[1];U='https://osm-pds.s3.amazonaws.com/planet-latest.osm.pbf';T0=time.time();stat=[0,0]
def rng(a,n):
    for k in range(6):
        try:
            d=urllib.request.urlopen(urllib.request.Request(U,headers={'Range':f'bytes={a}-{a+n-1}','If-Match':ETAG}),timeout=60).read();stat[0]+=1;stat[1]+=len(d);return d
        except Exception as e:
            if k==5 or getattr(e,'code',0)==412: raise
            time.sleep(.5*2**k)
h=urllib.request.urlopen(urllib.request.Request(U,method='HEAD'),timeout=60);SIZE=int(h.headers['Content-Length']);ETAG=h.headers['ETag'];print('planet GB',round(SIZE/1e9,1),h.headers['Last-Modified'],flush=True)
def vi(b,i):
    r=s=0
    while True:
        c=b[i];i+=1;r|=(c&127)<<s
        if c<128: return r,i
        s+=7
def fields(b,i=0,e=None):
    e=len(b) if e is None else e
    while i<e:
        t,i=vi(b,i);w=t&7
        if w==0: v,i=vi(b,i);yield t>>3,v,0
        elif w==2: n,i=vi(b,i);yield t>>3,i,i+n;i+=n
        elif w==5: i+=4
        else: i+=8
SIG=re.compile(rb'\x0a\x07OSMData(?:\x12|\x18)')
def blob_at(d,i):
    """d[i]가 덩어리 머리의 4바이트 길이일 때 (자료 시작, 크기)"""
    n=struct.unpack('>I',d[i:i+4])[0]
    if n>200 or len(d)<i+4+n: return None
    for f,v,e in fields(d,i+4,i+4+n):
        if f==3: return i+4+n,v
def unz(b):
    for f,v,e in fields(b):
        if f==1: return b[v:e]
        if f==3: return zlib.decompress(b[v:e])
    raise ValueError('compression')
def first(raw):
    """첫 원소의 (종류, 번호)"""
    for f,v,e in fields(raw):
        if f!=2: continue
        for g,a,z in fields(raw,v,e):
            if g==1: return 0,next(x for k,x,_ in fields(raw,a,z) if k==1)
            if g==2: a,z=next((x,y) for k,x,y in fields(raw,a,z) if k==1);q,_=vi(raw,a);return 0,q>>1
            if g==3: return 1,next(x for k,x,_ in fields(raw,a,z) if k==1)
            if g==4: return 2,next(x for k,x,_ in fields(raw,a,z) if k==1)
def probe(off,end):
    """off 뒤 첫 덩어리의 위치와 첫 번호"""
    d=b'';n=1<<18
    while off+len(d)<end+(1<<22):
        d+=rng(off+len(d),n);m=SIG.search(d,4)
        if m:
            b=blob_at(d,m.start()-4)
            if b:
                if b[0]+b[1]>len(d): d+=rng(off+len(d),b[0]+b[1]-len(d))
                return off+m.start()-4,first(unz(d[b[0]:b[0]+b[1]]))
        if off+len(d)>=SIZE: break
    return None
def ways(raw,want,out):
    st=[];P=list(fields(raw))
    for f,v,e in P:
        if f==1: st=[(a,z) for k,a,z in fields(raw,v,e) if k==1]
    for f,v,e in P:
        if f!=2: continue
        for g,a,z in fields(raw,v,e):
            if g!=3: continue
            i=next(x for k,x,_ in fields(raw,a,z) if k==1)
            if i not in want: continue
            K=[];V=[]
            for k,x,y in fields(raw,a,z):
                if k in(2,3):
                    while x<y: q,x=vi(raw,x);(K if k==2 else V).append(raw[st[q][0]:st[q][1]].decode())
            out[i]=dict(zip(K,V))
S=pq.read_table(RAW+'/segment.parquet',columns=['class','sources']).to_pylist()
ids=sorted({int(re.match(r'w(\d+)',s['record_id'])[1]) for r in S if r['class'] in('motorway','trunk','primary','secondary','tertiary') for s in r['sources'] if re.match(r'w\d',s.get('record_id') or '')})
print('ways',len(ids),flush=True);out={};want=set(ids)
def node(lo,hi,I):
    """[lo,hi) 안에 I가 모두 있다. lo는 덩어리의 시작"""
    if hi-lo<1_500_000 or len(I)*300_000>hi-lo and hi-lo<12_000_000:
        d=rng(lo,hi-lo);i=0
        while i<len(d):
            b=blob_at(d,i)
            if not b: break
            ways(unz(d[b[0]:b[0]+b[1]]),want,out);i=b[0]+b[1]
        return []
    m=probe((lo+hi)//2,hi)
    if not m or m[0]>=hi: # 뒤쪽 반이 덩어리 하나
        d=rng(lo,hi-lo);i=0
        while i<len(d):
            b=blob_at(d,i)
            if not b: break
            ways(unz(d[b[0]:b[0]+b[1]]),want,out);i=b[0]+b[1]
        return []
    p,k=m;A=[x for x in I if (1,x)<k];B=[x for x in I if (1,x)>=k];return [(l,h,q) for l,h,q in((lo,p,A),(p,hi,B)) if q]
with ThreadPoolExecutor(48) as ex:
    F={ex.submit(node,0,SIZE,ids)};n=0
    while F:
        D,F=wait(F,return_when=FIRST_COMPLETED)
        for f in D:
            n+=1;F|={ex.submit(node,*q) for q in f.result()}
            if n%1000==0: print(round(time.time()-T0),'s jobs',n,'left',len(F),'found',len(out),'MB',stat[1]//10**6,flush=True)
json.dump({str(k):v for k,v in out.items()},open(RAW+'/osm_tags.json','w'),ensure_ascii=False)
print('found',len(out),'of',len(ids),'s',round(time.time()-T0),'MB',stat[1]//10**6)
