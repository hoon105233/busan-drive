"""변환 도구가 함께 쓰는 좌표와 칸 크기"""
import math
import numpy as np, shapely
LON0,LAT0=129.1415,35.1535
KX=111320*math.cos(math.radians(LAT0))*1.0012; KY=110950
def P(c): return ((c[0]-LON0)*KX,-(c[1]-LAT0)*KY)   # x east, z south
def proj(g): return shapely.transform(g,lambda a:np.c_[(a[:,0]-LON0)*KX,-(a[:,1]-LAT0)*KY])
OX,OZ=-37500,-28500      # 칸 번호의 시작점
BT,RN=1500,4;RS=BT*RN    # 파일 한 칸(m), 한 번에 계산하는 칸 수
NI,NJ=9,8                # 계산 구역 수
