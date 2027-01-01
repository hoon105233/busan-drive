"""부산 전체의 Overture Maps 자료와 지형을 받는다.
  python fetch_overture.py 받을폴더 [--dry] segment infrastructure water land land_use building division_area dem"""
import sys,os,math,time,urllib.request
import pyarrow as pa, pyarrow.fs as fs, pyarrow.parquet as pq, pyarrow.compute as pc
from concurrent.futures import ThreadPoolExecutor
B=(128.74,34.98,129.33,35.40)  # 경도·위도 범위
R='overturemaps-us-west-2/release/2026-12-16.0/'
TY={'segment':('transportation',['id','geometry','bbox','subtype','class','subclass','names','road_flags','access_restrictions','level_rules','speed_limits','connectors','sources','width_rules','destinations','routes']),
 'infrastructure':('base',['id','geometry','bbox','subtype','class']),'water':('base',['id','geometry','bbox','subtype','class']),'land':('base',['id','geometry','bbox','subtype','class']),'land_use':('base',['id','geometry','bbox','subtype','class']),
 'building':('buildings',['id','geometry','bbox','names','height','num_floors','class','subtype']),'division_area':('divisions',['id','geometry','bbox','subtype','names','class'])}
def main(out,dry,ty):
    t0=time.time();os.makedirs(out,exist_ok=True)
    if ty=='dem':
        n=2**13;X=lambda lo:int((lo+180)/360*n);Y=lambda la:int((1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*n)
        J=[(x,y) for x in range(X(B[0]),X(B[2])+1) for y in range(Y(B[3]),Y(B[1])+1)];os.makedirs(out+'/dem',exist_ok=True)
        def g(q):
            f=f'{out}/dem/{q[0]}_{q[1]}.png'
            if not dry and not os.path.exists(f):
                d=urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/13/{q[0]}/{q[1]}.png',timeout=60).read();open(f,'wb').write(d)
        with ThreadPoolExecutor(12) as ex: list(ex.map(g,J))
        print('dem',len(J),round(time.time()-t0),flush=True);return
    th,cols=TY[ty];s3=fs.S3FileSystem(anonymous=True,region='us-west-2')
    fl=[f.path for f in s3.get_file_info(fs.FileSelector(R+f'theme={th}/type={ty}')) if f.path.endswith('parquet')]
    def scan(f):
        h=s3.open_input_file(f);md=pq.read_metadata(h);g0=md.row_group(0);nm={g0.column(i).path_in_schema:i for i in range(md.num_columns)};hit=[];size=0
        for r in range(md.num_row_groups):
            g=md.row_group(r);s=lambda k:g.column(nm[k]).statistics
            if s('bbox.xmax').max>=B[0] and s('bbox.xmin').min<=B[2] and s('bbox.ymax').max>=B[1] and s('bbox.ymin').min<=B[3]:
                hit.append(r);size+=sum(g.column(i).total_compressed_size for i in range(md.num_columns) if g.column(i).path_in_schema.split('.')[0] in cols)
        return f,hit,size
    with ThreadPoolExecutor(24) as ex: H=[h for h in ex.map(scan,fl) if h[1]]
    print(ty,'files',len(fl),'row groups',sum(len(h[1]) for h in H),'MB',round(sum(h[2] for h in H)/1e6,1),'s',round(time.time()-t0),flush=True)
    if dry: return
    def get(a):
        f,r=a;t=pq.ParquetFile(s3.open_input_file(f)).read_row_group(r,columns=cols);b=t['bbox'].combine_chunks()
        b=b.chunk(0) if isinstance(b,pa.ChunkedArray) else b;q=b.field
        return t.filter(pc.and_(pc.and_(pc.greater_equal(q('xmax'),B[0]),pc.less_equal(q('xmin'),B[2])),pc.and_(pc.greater_equal(q('ymax'),B[1]),pc.less_equal(q('ymin'),B[3]))))
    with ThreadPoolExecutor(8) as ex: T=pa.concat_tables(list(ex.map(get,[(f,r) for f,h,_ in H for r in h])))
    pq.write_table(T.drop_columns(['bbox']),f'{out}/{ty}.parquet',compression='zstd');print(ty,'rows',T.num_rows,'s',round(time.time()-t0),flush=True)
if __name__=='__main__':
    a=sys.argv[1:];dry='--dry' in a;a=[x for x in a if x!='--dry']
    for t in a[1:]: main(a[0],dry,t)
