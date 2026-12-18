# Lưới đi được + độ cao từ GLB làng: ô 0.5 m. Xuất navgrid.json (độ cao cm int16, cờ đi được)
import sys, json, numpy as np, base64
from glbread import tris
CS=0.5; X0,Z0=-67.2,-49.14; NX,NZ=int(134.4/CS)+1,int(98.28/CS)+1
WATER=-0.32
T=tris(sys.argv[1])
H=np.full((NZ,NX),-9.0); WALK_SURF=np.full((NZ,NX),-99.0)
def raster_top(tr,dst):
    for a,b,c in tr:
        xs=[a[0],b[0],c[0]]; zs=[a[2],b[2],c[2]]
        i0=max(0,int((min(xs)-X0)/CS)); i1=min(NX-1,int((max(xs)-X0)/CS)+1); j0=max(0,int((min(zs)-Z0)/CS)); j1=min(NZ-1,int((max(zs)-Z0)/CS)+1)
        if i1<i0 or j1<j0: continue
        I,Jj=np.meshgrid(np.arange(i0,i1+1),np.arange(j0,j1+1)); px=X0+I*CS; pz=Z0+Jj*CS
        d=(b[2]-c[2])*(a[0]-c[0])+(c[0]-b[0])*(a[2]-c[2])
        if abs(d)<1e-9: continue
        l1=((b[2]-c[2])*(px-c[0])+(c[0]-b[0])*(pz-c[2]))/d; l2=((c[2]-a[2])*(px-c[0])+(a[0]-c[0])*(pz-c[2]))/d; l3=1-l1-l2
        m=(l1>=-0.02)&(l2>=-0.02)&(l3>=-0.02); y=l1*a[1]+l2*b[1]+l3*c[1]
        sub=dst[j0:j1+1,i0:i1+1]; np.maximum(sub,np.where(m,y,-99),out=sub)
for t,nm,tr in T:
    if t=='DiaHinh': raster_top(tr,H)
for t,nm,tr in T:
    if t in('Cau','BenThuyen'): raster_top(tr,WALK_SURF)
G=H.copy(); walk=np.ones((NZ,NX),bool)
water=G<WATER+0.05; walk[water]=False
br=WALK_SURF>WATER   # cầu, bến
G[br]=np.maximum(G[br],WALK_SURF[br]); walk[br]=True
# vật cản: lấy mẫu dày trên tam giác
OB=np.zeros((NZ,NX),bool)
for t,nm,tr in T:
    if t in('DiaHinh','Nuoc','Cau','BenThuyen','Thuyen'): continue
    for a,b,c in tr:
        e1=b-a; e2=c-a; area=0.5*np.linalg.norm(np.cross(e1,e2)); n=int(min(400,max(3,area/0.04)))
        r=np.random.rand(n,2); f=r.sum(1)>1; r[f]=1-r[f]; P=a+r[:,:1]*e1+r[:,1:]*e2
        P=np.vstack([P,a,b,c])
        i=((P[:,0]-X0)/CS).round().astype(int); j=((P[:,2]-Z0)/CS).round().astype(int); ok=(i>=0)&(i<NX)&(j>=0)&(j<NZ)
        i,j,P=i[ok],j[ok],P[ok]; g=G[j,i]; hit=(P[:,1]>g+0.25)&(P[:,1]<g+2.0)
        OB[j[hit],i[hit]]=True
walk&=~OB
# bỏ viền
walk[:2,:]=walk[-2:,:]=False; walk[:,:2]=walk[:,-2:]=False
# giữ thành phần liên thông lớn nhất
from scipy import ndimage
lab,n=ndimage.label(walk); sz=ndimage.sum(walk,lab,range(1,n+1)); big=1+int(np.argmax(sz)); walk=lab==big
print('ô',NX,NZ,'đi được',walk.mean().round(3),'vật cản',OB.mean().round(3),'nước',water.mean().round(3))
hc=np.clip(np.round(G*100),-3000,3000).astype(np.int16)
json.dump({'cs':CS,'x0':X0,'z0':Z0,'nx':NX,'nz':NZ,'h':base64.b64encode(hc.tobytes()).decode(),'w':base64.b64encode(np.packbits(walk.ravel()).tobytes()).decode()},open(sys.argv[2],'w'))
from PIL import Image
im=np.zeros((NZ,NX,3),np.uint8); im[...,1]=np.clip((G+3)*30,0,255); im[walk]=[200,180,120]; im[OB]=[150,40,40]; im[water&~br]=[40,80,160]
Image.fromarray(im).resize((NX*3,NZ*3),0).save('/tmp/nav.png')
