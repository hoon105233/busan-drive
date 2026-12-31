import sys,os,json,time
import pyarrow.fs as fs, pyarrow.parquet as pq, pyarrow.compute as pc, pyarrow.dataset as ds
from concurrent.futures import ThreadPoolExecutor
from shapely import from_wkb
from shapely.geometry import mapping
s3=fs.S3FileSystem(anonymous=True,region='us-west-2',proxy_options=os.environ.get('HTTPS_PROXY'),tls_ca_file_path=os.path.expanduser('~/.ccr/ca-bundle.crt')) if 'tls_ca_file_path' in fs.S3FileSystem.__init__.__doc__ or 0 else None
if s3 is None:
    fs.initialize_s3 if 0 else None
    s3=fs.S3FileSystem(anonymous=True,region='us-west-2',proxy_options=os.environ.get('HTTPS_PROXY'))
B=(129.100,35.128,129.182,35.178)
R='overturemaps-us-west-2/release/2026-12-16.0/'
def st(md,rg,name,k):
    g=md.row_group(rg)
    c=g.column(IDX[name]); return getattr(c.statistics,k)
IDX={}
def one(f):
    p=pq.ParquetFile(s3.open_input_file(f)); md=p.metadata
    names={md.row_group(0).column(i).path_in_schema:i for i in range(md.num_columns)}
    hit=[]
    for r in range(md.num_row_groups):
        g=md.row_group(r); s=lambda n:g.column(names[n]).statistics
        if s('bbox.xmax').max>=B[0] and s('bbox.xmin').min<=B[2] and s('bbox.ymax').max>=B[1] and s('bbox.ymin').min<=B[3]: hit.append(r)
    out=[]
    for r in hit:
        t=p.read_row_group(r)
        b=t['bbox'].combine_chunks()
        m=pc.and_(pc.and_(pc.greater_equal(b.field('xmax'),B[0]),pc.less_equal(b.field('xmin'),B[2])),pc.and_(pc.greater_equal(b.field('ymax'),B[1]),pc.less_equal(b.field('ymin'),B[3])))
        for row in t.filter(m).to_pylist():
            g=mapping(from_wkb(row.pop('geometry'))); row.pop('bbox'); out.append({'type':'Feature','geometry':g,'properties':row})
    return out
for th,ty in [a.split('/') for a in sys.argv[1:]]:
    t0=time.time()
    fl=[f.path for f in s3.get_file_info(fs.FileSelector(R+f'theme={th}/type={ty}')) if f.path.endswith('parquet')]
    with ThreadPoolExecutor(16) as ex: rs=[x for l in ex.map(one,fl) for x in l]
    with open(ty+'.jsonl','w') as o:
        for r in rs: o.write(json.dumps(r,default=str,ensure_ascii=False)+'\n')
    print(ty,len(fl),len(rs),round(time.time()-t0),flush=True)
