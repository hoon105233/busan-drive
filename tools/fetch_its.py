"""표준노드링크(its.go.kr/nodelink, 이용허락범위 제한 없음)의 NODELINKDATA.zip에서 부산 링크의 차로 수만 뽑아 tools/its_lanes.json.gz를 만든다.
쓰기: python fetch_its.py MOCT_LINK가_풀린_폴더   (pyshp, pyproj 필요)"""
import sys,os,json,gzip,shapefile
from pyproj import Transformer
from shapely.geometry import LineString
R=shapefile.Reader(os.path.join(sys.argv[1],'MOCT_LINK'),encoding='cp949',encodingErrors='replace')
T=Transformer.from_crs(5186,4326,always_xy=True);F=Transformer.from_crs(4326,5186,always_xy=True)
out=[]
for sr in R.iterShapeRecords(bbox=[*F.transform(128.73,34.87),*F.transform(129.33,35.41)]):
    d=sr.record.as_dict();p=sr.shape.points
    if len(p)<2 or not str(d['LANES']).strip().isdigit() or not 1<=int(d['LANES'])<=8: continue
    q=LineString(p).simplify(1).coords
    out.append([int(d['LANES']),d['ROAD_NAME'].strip(),[[round(v,5) for v in T.transform(*c)] for c in q]])
with gzip.GzipFile(os.path.join(os.path.dirname(os.path.abspath(__file__)),'its_lanes.json.gz'),'wb',mtime=0) as z: z.write(json.dumps(out,ensure_ascii=False,separators=(',',':')).encode())
print(len(out))
