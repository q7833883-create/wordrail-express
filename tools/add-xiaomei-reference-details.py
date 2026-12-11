"""Recreate the reference choker and add a small inner backing behind damaged hair.

Apply after face/texture edits. No existing skeleton, animation or mesh is rewritten.
"""
import argparse
import importlib.util
from pathlib import Path

import numpy as np

preset = Path(__file__).with_name('refine-xiaomei-silhouette.py')
spec = importlib.util.spec_from_file_location('xiaomei_glb', preset)
glb = importlib.util.module_from_spec(spec)
spec.loader.exec_module(glb)


def append(doc, binary, matrix, target, component, kind, bounds=False):
    binary.extend(b'\0' * (-len(binary) % 4))
    view = len(doc['bufferViews'])
    doc['bufferViews'].append(dict(buffer=0, byteOffset=len(binary), byteLength=matrix.nbytes, target=target))
    binary.extend(matrix.tobytes())
    a = dict(bufferView=view, componentType=component, count=len(matrix), type=kind)
    if bounds:
        a.update(min=matrix.min(axis=0).tolist(), max=matrix.max(axis=0).tolist())
    doc['accessors'].append(a)
    return len(doc['accessors'])-1


def choker(doc, binary):
    if any(n.get('name') == 'XiaomeiChoker' for n in doc['nodes']):
        raise ValueError('A choker is already present')
    body_i = next(i for i,n in enumerate(doc['nodes']) if n.get('name') == 'Body_Skin')
    skin_i = doc['nodes'][body_i]['skin']
    owner = next(n for n in doc['nodes'] if body_i in n.get('children', []))
    skeleton = doc['skins'][skin_i]['joints']
    names = [doc['nodes'][i]['name'].split(':')[-1] for i in skeleton]
    binding = [names.index('Spine2'), names.index('Neck'), names.index('Head'), 0]
    # Elliptical sections measured around the existing neck: y, x radius,
    # back and front z, and weights transferred from the neighboring surfaces.
    rings = [
        (1.423, .057, -.025, .083, [.33,.43,.24,0.]),
        (1.426, .058, -.029, .085, [.30,.44,.26,0.]),
        (1.434, .055, -.040, .085, [.16,.48,.36,0.]),
        (1.443, .050, -.048, .061, [.02,.95,.03,0.]),
        (1.447, .049, -.047, .055, [0.,.97,.03,0.]),
    ]
    side_count = 72
    angles = np.linspace(0, np.pi*2, side_count, endpoint=False)
    positions, normals, colors, weights = [], [], [], []
    for k,(height,sx,z_min,z_max,weight) in enumerate(rings):
        height = 1.435 + .73*(height - 1.435)
        center,sz = (z_max+z_min)/2, (z_max-z_min)/2
        surfaces = np.column_stack((sx*np.sin(angles),height + .002*(1-np.cos(angles)),center+sz*np.cos(angles)))
        positions.extend(surfaces)
        normal = np.column_stack((np.sin(angles)/sx, np.zeros(side_count),np.cos(angles)/sz))
        if k in (0,4):
            normal[:,1] += (-1 if k == 0 else 1)*12
        normals.extend(normal/np.linalg.norm(normal,axis=1,keepdims=True))
        color = np.repeat([[.009,.010,.013] if k in (1,2,3) else [.026,.028,.032]],side_count,axis=0)
        if k == 2: # Five understated silver studs, in the same draw call.
            color[[0,5,10,side_count-5,side_count-10]] = [.22,.23,.26]
        colors.extend(color)
        weights.extend([weight]*side_count)
    tris=[]
    for k in range(len(rings)-1):
        for i in range(side_count):
            a=k*side_count+i
            b=k*side_count+(i+1)%side_count
            c=a+side_count;d=b+side_count
            tris.extend((a,b,d,a,d,c))
    attributes = {}
    for name, matrix, component, kind in (
        ('POSITION', np.asarray(positions,dtype='<f4'), 5126,'VEC3'),
        ('NORMAL', np.asarray(normals,dtype='<f4'), 5126,'VEC3'),
        ('COLOR_0', np.asarray(colors,dtype='<f4'), 5126,'VEC3'),
        ('JOINTS_0',np.tile(np.asarray(binding,dtype='<u2'),(len(positions),1)),5123,'VEC4'),
        ('WEIGHTS_0',np.asarray(weights,dtype='<f4'),5126,'VEC4'),
    ):
        attributes[name] = append(doc,binary,matrix,34962,component,kind,name=='POSITION')
    i = append(doc,binary,np.asarray(tris,dtype='<u2'),34963,5123,'SCALAR')
    material = len(doc['materials'])
    doc['materials'].append(dict(name='Xiaomei reference choker',doubleSided=True,
                                  pbrMetallicRoughness=dict(baseColorFactor=[1,1,1,1],roughnessFactor=.74,metallicFactor=.035)))
    mesh = len(doc['meshes'])
    doc['meshes'].append(dict(name='XiaomeiChoker',primitives=[dict(attributes=attributes,indices=i,material=material,mode=4)]))
    owner['children'].append(len(doc['nodes']))
    doc['nodes'].append(dict(name='XiaomeiChoker',mesh=mesh,skin=skin_i))
    doc['buffers'][0]['byteLength'] = len(binary)


def backing(doc,binary):
    if any(n.get('name')=='XiaomeiCrownBacking' for n in doc['nodes']):
        raise ValueError('A scalp backing is already present')
    scalp_i=next(i for i,n in enumerate(doc['nodes']) if n.get('name')=='Hair_Scalp')
    skin_i=doc['nodes'][scalp_i]['skin']
    owner=next(n for n in doc['nodes'] if scalp_i in n.get('children',[]))
    joints=doc['skins'][skin_i]['joints']
    head=next(k for k,i in enumerate(joints) if doc['nodes'][i]['name'].endswith(':Head'))
    # Stay inside the existing silhouette. The low ring is set back beneath
    # the two temples; the inner cap never overlays the eyes or fringe.
    rings=[
        (1.557,.083,-.084,-.012),
        (1.573,.091,-.089,.010),
        (1.594,.099,-.089,.062),
        (1.616,.104,-.087,.109),
        (1.640,.104,-.080,.104),
        (1.658,.085,-.066,.083),
        (1.672,.053,-.043,.055),
        (1.678,.014,-.012,.019),
        (1.6784,.001,-.001,.002),
    ]
    N=32
    t=np.linspace(0,2*np.pi,N,endpoint=False)
    sin,cos=np.sin(t),np.cos(t)
    pos,norm,tri=[],[],[]
    pivot=np.array([0.,1.608,.01])
    for y,r,zmin,zmax in rings:
        row=np.column_stack((r*sin,np.repeat(y,N),(zmax+zmin)/2+(zmax-zmin)/2*cos))
        pos.extend(row)
        delta=row-pivot
        norm.extend(delta/np.linalg.norm(delta,axis=1,keepdims=True))
    for k in range(len(rings)-1):
        for i in range(N):
            a=k*N+i;b=k*N+(i+1)%N;c=a+N;d=b+N
            tri.extend((a,b,d,a,d,c))
    attrs={}
    for tag,m,c,k in (
        ('POSITION',np.asarray(pos,dtype='<f4'),5126,'VEC3'),
        ('NORMAL',np.asarray(norm,dtype='<f4'),5126,'VEC3'),
        ('JOINTS_0',np.tile(np.asarray([head,0,0,0],dtype='<u2'),(len(pos),1)),5123,'VEC4'),
        ('WEIGHTS_0',np.tile(np.asarray([1,0,0,0],dtype='<f4'),(len(pos),1)),5126,'VEC4'),
    ):
        attrs[tag]=append(doc,binary,m,34962,c,k,tag=='POSITION')
    idx=append(doc,binary,np.asarray(tri,dtype='<u2'),34963,5123,'SCALAR')
    material=len(doc['materials'])
    doc['materials'].append(dict(name='Xiaomei inner black scalp',doubleSided=True,
        pbrMetallicRoughness=dict(baseColorFactor=[.0042,.0046,.0054,1],roughnessFactor=.91,metallicFactor=0)))
    mesh=len(doc['meshes'])
    doc['meshes'].append(dict(name='XiaomeiCrownBacking',primitives=[dict(attributes=attrs,indices=idx,material=material,mode=4)]))
    owner['children'].append(len(doc['nodes']))
    doc['nodes'].append(dict(name='XiaomeiCrownBacking',mesh=mesh,skin=skin_i))
    doc['buffers'][0]['byteLength']=len(binary)


def neck_bridge(doc,binary):
    from PIL import Image
    from io import BytesIO
    if any(n.get('name')=='Body_Skin_NeckBridge' for n in doc['nodes']):
        raise ValueError('A neck bridge is already present')
    body_i=next(i for i,n in enumerate(doc['nodes']) if n.get('name')=='Body_Skin')
    skin_i=doc['nodes'][body_i]['skin']
    owner=next(n for n in doc['nodes'] if body_i in n.get('children',[]))
    names=[doc['nodes'][i]['name'].split(':')[-1] for i in doc['skins'][skin_i]['joints']]
    binding=np.asarray([names.index('Spine2'),names.index('Neck'),names.index('Head'),0],dtype='<u2')
    samples=[]
    for nm,y0,y1 in [('Body_Skin',1.404,1.4375),('Body_Skin_Face',1.428,1.467)]:
        mesh=next(n['mesh'] for n in doc['nodes'] if n.get('name')==nm)
        prim=doc['meshes'][mesh]['primitives'][0]
        at=prim['attributes']
        pos=glb.accessor(doc,binary,at['POSITION'])
        uv_a=doc['accessors'][at['TEXCOORD_0']]
        uv_v=doc['bufferViews'][uv_a['bufferView']]
        uv=np.ndarray((uv_a['count'],2),'<f4',binary,uv_v.get('byteOffset',0)+uv_a.get('byteOffset',0),
                      (uv_v.get('byteStride',8),4))
        i=doc['materials'][prim['material']]['pbrMetallicRoughness']['baseColorTexture']['index']
        view=doc['bufferViews'][doc['images'][doc['textures'][i]['source']]['bufferView']]
        im=np.asarray(Image.open(BytesIO(binary[view.get('byteOffset',0):view.get('byteOffset',0)+view['byteLength']])).convert('RGBA'))
        y=pos[:,1];sel=(y>=y0)&(y<=y1)&(abs(pos[:,0])<.081)
        pixel=np.array([(im.shape[1]-1),(im.shape[0]-1)])*np.clip(uv[sel],0,1)
        pixel=np.rint(pixel).astype(int); rgba=im[pixel[:,1],pixel[:,0]]
        ok=(rgba[:,3]>=123)&(rgba[:,0]>130)
        rgb=rgba[ok,:3]/255
        colors=np.where(rgb<=.04045,rgb/12.92,((rgb+.055)/1.055)**2.4)
        samples.append((pos[sel][ok].copy(),colors))
    rings=[
        (1.419,.049,-.019,.069,[.35,.43,.22],0.0),
        (1.430,.047,-.022,.074,[.23,.47,.30],0.0),
        (1.436,.048,-.038,.077,[.13,.51,.36],.1),
        (1.444,.041,-.042,.052,[.025,.95,.025],.6),
        (1.451,.041,-.043,.047,[0.,.96,.04],.95),
        (1.466,.037,-.039,.043,[0.,.92,.08],1.0),
    ]
    N=48; th=np.linspace(0,2*np.pi,N,endpoint=False)
    pos,norm,color,wt,tri=[],[],[],[],[]
    for y,rx,zmin,zmax,w,mix in rings:
        c,s=(zmax+zmin)/2,(zmax-zmin)/2
        p=np.column_stack((rx*np.sin(th),np.full(N,y),c+s*np.cos(th)))
        n=np.column_stack((np.sin(th)/rx,np.zeros(N),np.cos(th)/s))
        pos.extend(p);norm.extend(n/np.linalg.norm(n,axis=1,keepdims=True))
        result=[]
        for sp,sc in samples:
            distances=np.sqrt(np.sum(((p[:,None]-sp)*[1,.48,1])**2,axis=2))
            j=np.argsort(distances,axis=1)[:,:8]
            d=np.take_along_axis(distances,j,axis=1)
            f=1/np.maximum(d,.002)
            result.append(np.sum(sc[j]*f[:,:,None],axis=1)/f.sum(axis=1)[:,None])
        color.extend(result[0]*(1-mix)+result[1]*mix)
        wt.extend([w+[0.]]*N)
    for k in range(len(rings)-1):
        for i in range(N):
            a=k*N+i;b=k*N+(i+1)%N;c=a+N;d=b+N
            tri.extend((a,b,d,a,d,c))
    attr={}
    for tag,mat,c,k in (
        ('POSITION',np.asarray(pos,dtype='<f4'),5126,'VEC3'),
        ('NORMAL',np.asarray(norm,dtype='<f4'),5126,'VEC3'),
        ('COLOR_0',np.asarray(color,dtype='<f4'),5126,'VEC3'),
        ('JOINTS_0',np.tile(binding,(len(pos),1)),5123,'VEC4'),
        ('WEIGHTS_0',np.asarray(wt,dtype='<f4'),5126,'VEC4'),
    ):
        attr[tag]=append(doc,binary,mat,34962,c,k,tag=='POSITION')
    idx=append(doc,binary,np.asarray(tri,dtype='<u2'),34963,5123,'SCALAR')
    ma=len(doc['materials']); doc['materials'].append(dict(name='Skin bridge',doubleSided=True,
        pbrMetallicRoughness=dict(roughnessFactor=.82,metallicFactor=0)))
    me=len(doc['meshes']); doc['meshes'].append(dict(name='Xiaomei neck bridge',
        primitives=[dict(attributes=attr,indices=idx,material=ma,mode=4)]))
    owner['children'].append(len(doc['nodes']))
    doc['nodes'].append(dict(name='Body_Skin_NeckBridge',mesh=me,skin=skin_i))
    doc['buffers'][0]['byteLength']=len(binary)


def tail_backing(doc,binary):
    nodes=doc['nodes']
    if any(n.get('name')=='XiaomeiPonytailBacking' for n in nodes):
        raise ValueError('A ponytail backing is already present')
    tail_ids=[next(i for i,n in enumerate(nodes) if n.get('name')==nm) for nm in ('HairTail_L','HairTail_R')]
    skin_i=nodes[tail_ids[0]]['skin']
    owner=next(n for n in nodes if tail_ids[0] in n.get('children',[]))
    skeleton=doc['skins'][skin_i]['joints']
    names=[nodes[i]['name'] for i in skeleton]
    pos,norm,indices,weights,tri=[],[],[],[],[]
    count=12
    phi=np.linspace(0,2*np.pi,count,endpoint=False)
    si,co=np.sin(phi),np.cos(phi)
    for tag,i in zip(('L','R'),tail_ids):
        p0=doc['meshes'][nodes[i]['mesh']]['primitives'][0]['attributes']
        verts=glb.accessor(doc,binary,p0['POSITION'])
        joints=glb.accessor(doc,binary,p0['JOINTS_0'])
        mix=glb.accessor(doc,binary,p0['WEIGHTS_0'])
        hair_indices=[names.index(f'HairTail_{tag}_{j}') for j in range(3)]
        start=len(pos)
        # Cross-sections follow the original tail's measured position and
        # skinning. The edges recede at the tip, preserving the layered strands.
        ys=np.linspace(1.067,1.642,14)
        for y in ys:
            near=abs(verts[:,1]-y)<.032
            band=verts[near][:,[0,2]]
            lo,hi=np.quantile(band,[.1,.9],axis=0)
            cx,cz=(lo+hi)/2
            sx,sz=np.clip((hi-lo)*.44,[.003,.004],[.020,.032])
            fade=np.clip((y-1.055)/.12,0,1)
            sx*=fade;sz*=fade
            pos.extend(np.column_stack((cx+sx*si,np.full(count,y),cz+sz*co)))
            n=np.column_stack((si/max(sx,.001),np.zeros(count),co/max(sz,.001)))
            norm.extend(n/np.linalg.norm(n,axis=1,keepdims=True))
            w=np.array([(np.where(joints[near]==k,mix[near],0)).sum(axis=1).mean() for k in hair_indices])
            w=w/max(w.sum(),1e-8)
            weights.extend([list(w)+[0.]]*count);indices.extend([hair_indices+[0]]*count)
        for k in range(len(ys)-1):
            for i in range(count):
                a=start+k*count+i;b=start+k*count+(i+1)%count;c=a+count;d=b+count
                tri.extend((a,b,d,a,d,c))
    attrs={}
    for tag,m,c,k in (
        ('POSITION',np.asarray(pos,dtype='<f4'),5126,'VEC3'),
        ('NORMAL',np.asarray(norm,dtype='<f4'),5126,'VEC3'),
        ('JOINTS_0',np.asarray(indices,dtype='<u2'),5123,'VEC4'),
        ('WEIGHTS_0',np.asarray(weights,dtype='<f4'),5126,'VEC4'),
    ):
        attrs[tag]=append(doc,binary,m,34962,c,k,tag=='POSITION')
    idx=append(doc,binary,np.asarray(tri,dtype='<u2'),34963,5123,'SCALAR')
    material=next(i for i,m in enumerate(doc['materials']) if m['name']=='Xiaomei inner black scalp')
    mesh=len(doc['meshes'])
    doc['meshes'].append(dict(name='XiaomeiPonytailBacking',primitives=[dict(attributes=attrs,indices=idx,material=material,mode=4)]))
    owner['children'].append(len(doc['nodes']))
    doc['nodes'].append(dict(name='XiaomeiPonytailBacking',mesh=mesh,skin=skin_i))
    doc['buffers'][0]['byteLength']=len(binary)


if __name__ == '__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('source')
    p.add_argument('destination')
    a=p.parse_args()
    assert Path(a.source).resolve()!=Path(a.destination).resolve()
    d,b=glb.read_glb(a.source)
    neck_bridge(d,b)
    choker(d,b)
    backing(d,b)
    tail_backing(d,b)
    glb.write_glb(a.destination,d,b)
