"""부산 전체 맵 만들기.
  python fetch_overture.py 자료폴더        # 지도 자료 받기
  python fetch_osm_tags.py 자료폴더        # 실제 차로 수·차로별 방향·이정표(OSM 태그) 받기
  python build_map.py 자료폴더 [구역 i,j ...]  # 도로망 → 구역별 칸 → 전체 목록. 구역을 적으면 그곳만 다시 만든다
결과는 docs/map/ (전체 도로망 city.bin, 1.5 km 칸 t/가로_세로.bin)"""
import sys,os,subprocess,time,glob,json,pickle
from concurrent.futures import ThreadPoolExecutor
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H)
from common import *
from shapely.geometry import box
RAW=os.path.abspath(sys.argv[1]);OUT=os.path.join(H,'..','docs','map');T=os.path.join(OUT,'t');os.makedirs(T,exist_ok=True);T0=time.time()
run=lambda *a:subprocess.run([sys.executable,'-I',*a],capture_output=True,text=True,encoding='utf-8')
only=[tuple(map(int,a.split(','))) for a in sys.argv[2:] if ',' in a]
if not os.path.exists(RAW+'/net.pkl') or '--net' in sys.argv:
    r=run(H+'/net.py',RAW);print(r.stdout[-400:],r.stderr[-800:],flush=True)
    if r.returncode: sys.exit(1)
AREA=pickle.load(open(RAW+'/dom.pkl','rb')).buffer(1200)
J=only or [(i,j) for i in range(NI) for j in range(NJ) if box(OX+i*RS,OZ+j*RS,OX+i*RS+RS,OZ+j*RS+RS).intersects(AREA)]
def job(ij):
    i,j=ij
    for f in glob.glob(T+'/*.bin'): # 이 구역의 옛 칸을 지운다
        a,b=map(int,os.path.basename(f)[:-4].split('_'))
        if a//RN==i and b//RN==j: os.remove(f)
    r=run(H+'/region.py',RAW,T,str(i),str(j));open(f'{RAW}/log_{i}_{j}.txt','w',encoding='utf-8').write(r.stdout+r.stderr)
    print(round(time.time()-T0),ij,'실패 '+r.stderr[-300:] if r.returncode else r.stdout.strip().split('\n')[-1],flush=True);return r.returncode
if '--merge' not in sys.argv:
    with ThreadPoolExecutor(int(os.environ.get('JOBS','5'))) as ex: bad=sum(map(bool,ex.map(job,J)))
    if bad: print('실패한 구역',bad);sys.exit(1)
r=run(H+'/merge.py',RAW,OUT);print(r.stdout,r.stderr[-800:]);sys.exit(r.returncode)
