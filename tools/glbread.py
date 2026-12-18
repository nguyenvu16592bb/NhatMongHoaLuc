import json, struct, numpy as np
CT={5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32}
NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def load(p):
    b=open(p,'rb').read(); L=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+L]); B=b[28+L:]
    def acc(i):
        a=J['accessors'][i]; v=J['bufferViews'][a['bufferView']]; o=v.get('byteOffset',0)+a.get('byteOffset',0)
        n=NC[a['type']]; arr=np.frombuffer(B,CT[a['componentType']],a['count']*n,o)
        return arr.reshape(a['count'],n) if n>1 else arr
    return J,acc
def qm(q):
    x,y,z,w=q; return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
def nodemat(n):
    if 'matrix' in n: return np.array(n['matrix']).reshape(4,4).T
    M=np.eye(4); M[:3,:3]=qm(n.get('rotation',[0,0,0,1]))*np.array(n.get('scale',[1,1,1])); M[:3,3]=n.get('translation',[0,0,0]); return M
def tris(p):
    J,acc=load(p); out=[]
    def walk(i,P,top):
        n=J['nodes'][i]; M=P@nodemat(n); t=top or n.get('name','')
        if 'mesh' in n:
            for pr in J['meshes'][n['mesh']]['primitives']:
                v=acc(pr['attributes']['POSITION']).astype(float); v=(M[:3,:3]@v.T).T+M[:3,3]; idx=acc(pr['indices']).reshape(-1,3)
                out.append((t,n.get('name',''),v[idx]))
        for c in n.get('children',[]): walk(c,M,t)
    for r in J['scenes'][0]['nodes']:
        n=J['nodes'][r]
        for c in n.get('children',[]) : walk(c,nodemat(n),None)
        if 'mesh' in n: walk(r,np.eye(4),None)
    return out
if __name__=='__main__':
    import sys,collections; T=tris(sys.argv[1]); c=collections.Counter()
    for t,nm,tr in T: c[t]+=len(tr)
    print(c)
