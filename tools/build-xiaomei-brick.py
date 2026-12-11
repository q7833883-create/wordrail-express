"""Build Xiaomei's articulated construction-toy outfit on the 1.16.26 rig.

python tools/build-xiaomei-brick.py runner-1.16.26.glb runner-toy.glb
Offline dependencies: NumPy and Pillow.
"""
from argparse import ArgumentParser
from copy import deepcopy
from importlib import import_module
from io import BytesIO
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

glb = import_module('refine-xiaomei-silhouette')
TAU = np.pi * 2
COLORS = {
    'skin':'#ffe1ce', 'face':'#ffe1ce', 'hair':'#241f2a', 'hairlight':'#352e3b',
    'top':'#292632', 'shirt':'#292632', 'back':'#292632', 'denim':'#425d78',
    'shorts':'#425d78', 'pocket':'#425d78', 'boot':'#302d38', 'sole':'#20212b',
    'sock':'#eae1d3','stripe':'#383844','brass':'#dca354','tie':'#526d74',
    'collar':'#372c32','metal':'#84909a','joint':'#36333e','stitch':'#b88c70',
}
TILES = {name:i for i,name in enumerate(COLORS)}
COLS, TILE, SIZE = 5, 364, 2048


def portrait(wink=False):
    im=Image.new('RGB',(SIZE,SIZE),COLORS['skin'])
    draw=ImageDraw.Draw(im)
    scale=SIZE/256
    def box(coords):
        return tuple(round(v*scale) for v in coords)
    def line(points,color,width):
        draw.line([box(p) for p in points], fill=color, width=round(width*scale),joint='curve')
    for side in (-1,1):
        x=128+side*19
        def eye_path(points):
            return [(x+side*u,y) for u,y in points]
        line(eye_path([(-5.5,97),(0,93.8),(5.2,97.3)]),'#725148',1.8)
        draw.ellipse(box((x-7.4,144,x+7.4,150)),fill='#f3c3b6')
        if wink and side<0:
            line(eye_path([(-7,131),(-4.5,126),(0,123.5),(4,124),(7,127)]),'#413039',3)
            line(eye_path([(4.2,124.4),(7.3,120.2)]),'#413039',1.6)
            continue
        points=eye_path([(-7.2,126),(-6.2,117),(-4.3,110),(-1,106.5),(2.6,106),
                         (5.8,111),(7.3,120),(6.4,132),(3.6,139),(-.8,141),(-4.8,136)])
        draw.polygon([box(p) for p in points],fill='#fff6e6')
        draw.ellipse(box((x-5.15,106.5,x+5.8,140)),fill='#634837')
        draw.ellipse(box((x-4.15,109.3,x+4.8,137.7)),fill='#ae7c4e')
        draw.ellipse(box((x-3.2,108.5,x+3.4,131)),fill='#392e37')
        draw.ellipse(box((x-3.2,110,x-.25,118.5)),fill='#fff9eb')
        draw.ellipse(box((x+1.65,129.5,x+3.2,133.5)),fill='#f6d49a')
        line(eye_path([(-7.1,125),(-6,116),(-3.9,109.7),(-.4,106.5),(3.2,107),(6,112),(7.1,118)]),'#3b2c34',2.8)
        line(eye_path([(5.7,111.6),(8.5,106)]),'#3b2c34',1.8)
        line(eye_path([(-3.4,137.7),(-.5,140.5),(2,139.6)]),'#b87c60',1)
    draw.arc(box((120,144,136,167)),0,180,fill='#99554f',width=round(2.3*scale))
    draw.arc(box((125,158,132,169)),40,145,fill='#d38775',width=round(1.1*scale))
    return im

def print_atlas(variant='courier', glow=False):
    atlas = Image.new('RGB',(SIZE,SIZE),'black')
    accent = {'courier':'#b38a63','aurora':'#4bd2cb','nova':'#ee7768'}[variant]
    for tag,i in TILES.items():
        tile = Image.new('RGB',(256,256),'black' if glow else COLORS[tag])
        d = ImageDraw.Draw(tile)
        if tag in ('shirt','back'):
            if not glow:
                # Printed piping follows the moulded tank, including the back seam.
                d.line([(6,6),(19,22),(23,70),(32,91)],fill='#55515b',width=4)
                d.line([(249,6),(236,22),(232,70),(223,91)],fill='#55515b',width=4)
                d.line([(12,240),(244,240)],fill='#5f5558',width=3)
                if tag=='shirt':
                    d.ellipse((57,-91,199,67),fill=COLORS['skin'],outline='#59505a',width=5)
                    d.line([(84,40),(105,65),(128,84),(152,65),(172,40)],fill='#ba9474',width=2)
                    d.polygon([(128,77),(133,85),(128,94),(123,85)],fill='#dfac68')
                    glyphs = ['111/100/100/100/111','101/101/101/101/111',
                              '111/100/111/001/111','110/101/110/100/100']
                    for j,glyph in enumerate(glyphs):
                        for y,row in enumerate(glyph.split('/')):
                            for x,bit in enumerate(row):
                                if bit=='1':
                                    a,b=77+j*27+x*6,118+y*6
                                    d.rectangle((a,b,a+5,b+5),fill='#f5e9cf')
            if variant!='courier':
                for flip in (False,True):
                    path=[(6,185),(24,196),(48,196),(58,210)]
                    d.line([(255-x if flip else x,y) for x,y in path],fill=accent,width=5)
        if tag in ('shorts','pocket') and not glow:
            d.rectangle((0,0,255,37),fill='#334a61')
            d.line((0,42,255,42),fill='#b99a75',width=3)
            if tag=='shorts':
                for x in [41,207]:
                    d.rectangle((x-4,0,x+4,42),fill='#647a89')
                d.rounded_rectangle((116,9,142,32),3,outline='#d2a96f',width=5)
                d.line([(130,45),(130,93),(119,108)],fill='#30455e',width=4)
            else:
                d.line([(48,65),(208,65),(190,155),(129,178),(66,156),(48,65)],fill='#aa8c71',width=4)
            d.line((0,233,255,233),fill='#8491a0',width=4)
        if tag=='tie' and not glow:
            d.rectangle((0,67,255,89),fill='#92afaa')
            d.rectangle((0,173,255,187),fill='#304a52')
        atlas.paste(tile.resize((TILE,TILE),Image.Resampling.LANCZOS),((i%COLS)*TILE,(i//COLS)*TILE))
    return atlas


def uv(tag,u,v):
    if tag=='face':
        return [u,v]
    i=TILES[tag]
    return [((i%COLS)*TILE+3+u*(TILE-6))/SIZE,((i//COLS)*TILE+3+v*(TILE-6))/SIZE]


def unit(v):
    return v/max(np.linalg.norm(v),1e-10)


def swept_lock(mesh,controls,tag,bone):
    """Mould an oval lock across the crown; taper both width and thickness."""
    points=np.array(controls,dtype=float)
    padded=np.vstack((points[0],points,points[-1]))
    samples=[]
    for a,b,c,d in zip(padded,padded[1:],padded[2:],padded[3:]):
        for t in (0,1/3,2/3):
            samples.append(.5*(2*b+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3))
    samples=np.vstack((samples,points[-1]))
    centers=samples[:,:3]
    tangents=np.gradient(centers,axis=0)
    phi=np.arange(12)*TAU/12
    rings=[]
    for (x,y,z,width,depth),tangent in zip(samples,tangents):
        axis=unit(tangent)
        out=unit(np.array((.65*x,max(0,y-1.647)*1.8,z-.015)))
        across=unit(np.cross(axis,out))
        outside=unit(np.cross(across,axis))
        rings.append([x,y,z]+np.sin(phi)[:,None]*across*max(width,.001)
                     +np.cos(phi)[:,None]*outside*max(depth,.001))
    mesh.rings(rings,tag,[bone]*len(rings))


class Mesh:
    def __init__(self):
        self.p,self.n,self.uv,self.j,self.w,self.faces = [],[],[],[],[],[]

    def polygon(self,points,tag,joints,coords=None,normals=None):
        points=np.asarray(points)
        n=unit(np.cross(points[1]-points[0],points[2]-points[0]))
        ids=[]
        for k,p in enumerate(points):
            binding=joints[k] if isinstance(joints,list) else joints
            if isinstance(binding,tuple):
                a,b,f=binding
                bones,weights=[a,b,0,0],[1-f,f,0,0]
            else:
                bones,weights=[binding,0,0,0],[1,0,0,0]
            ids.append(len(self.p))
            self.p.append(p)
            self.n.append(n if normals is None else normals[k])
            self.uv.append(uv(tag,*(coords[k] if coords is not None else (.5,.5))))
            self.j.append(bones)
            self.w.append(weights)
        self.faces.extend((ids[0],ids[k],ids[k+1]) for k in range(1,len(ids)-1))

    def rings(self,levels,tag,bones,soft=True,panels=None,heights=None):
        # All contours start at the rear and wind with the front at u=.5.
        levels=np.asarray(levels)
        rows,count,_=levels.shape
        smooth=np.zeros_like(levels)
        for k in range(rows):
            for i in range(count):
                tangent=levels[k,(i+1)%count]-levels[k,(i-1)%count]
                rise=levels[min(k+1,rows-1),i]-levels[max(k-1,0),i]
                smooth[k,i]=unit(np.cross(tangent,rise))
        for k in range(rows-1):
            for i in range(count):
                j=(i+1)%count
                corners=[(k,i),(k,j),(k+1,j),(k+1,i)]
                tile=(panels or {}).get(i,tag)
                u0,u1=(0.,1.) if panels and i in panels else (i/count,(i+1)/count)
                v0,v1=(1-k/(rows-1),1-(k+1)/(rows-1)) if heights is None else (1-heights[k],1-heights[k+1])
                self.polygon([levels[r,c] for r,c in corners],tile,[bones[r] for r,c in corners],
                             [(u0,v0),(u1,v0),(u1,v1),(u0,v1)],
                             [smooth[r,c] for r,c in corners] if soft else None)
        for ring,bone in [(levels[0,::-1],bones[0]),(levels[-1],bones[-1])]:
            self.polygon(ring,tag,bone,[(.03,.03)]*count)

    def lathe(self,sections,tag,bone,sides=32):
        theta=np.linspace(-np.pi,np.pi,sides,endpoint=False)
        rings=[np.column_stack((x+rx*np.sin(theta),np.full(sides,y),z+rz*np.cos(theta)))
               for x,y,z,rx,rz in sections]
        y=np.asarray(sections)[:,1]
        self.rings(rings,tag,bone if isinstance(bone,list) else [bone]*len(rings),
                   heights=(y-y[0])/(y[-1]-y[0]))

    def block(self,cx,cz,sections,tag,bone,front=None,back=None):
        # Broad flat panels with a moulded 45-degree bevel at each corner.
        levels=[]
        for y,w,d in sections:
            a,b=w/2,d/2
            r=min(.013,a*.18,b*.18)
            levels.append([[cx+x,y,cz+z] for x,z in
                [(-a+r,-b),(-a,-b+r),(-a,b-r),(-a+r,b),(a-r,b),(a,b-r),(a,-b+r),(a-r,-b)]])
        panels={3:front or tag,7:back or tag}
        y=np.asarray(sections)[:,0]
        self.rings(levels,tag,[bone]*len(levels),soft=False,panels=panels,heights=(y-y[0])/(y[-1]-y[0]))

    def shaft(self,start,end,r1,r2,tag,bone,sides=16,depth=1):
        a,b=np.asarray(start),np.asarray(end)
        axis=unit(b-a)
        x=unit(np.cross(axis,[0,0,1] if abs(axis[2])<.9 else [1,0,0]))
        z=np.cross(x,axis)
        theta=np.arange(sides)*TAU/sides
        radial=np.sin(theta)[:,None]*x+depth*np.cos(theta)[:,None]*z
        levels=[a+(b-a)*t+radius*radial for t,radius in
                [(0,r1*.86),(.055,r1),(.945,r2),(1,r2*.86)]]
        self.rings(levels,tag,[bone]*4)


def head_and_hair(m,j):
    head=j['Head']
    skin=m['Body_Skin']
    face=m['Body_Skin_Face']
    hair=m['Hair_Scalp']
    skin.lathe([(0,1.343,.013,.068,.068),(0,1.470,.013,.066,.066)],'skin',j['Neck'])
    skin.lathe([(0,1.397,.013,.069,.069),(0,1.411,.013,.069,.069)],'collar',j['Neck'])
    face.lathe([(0,y,.022,rx,rz) for y,rx,rz in
        [(1.431,.139,.125),(1.451,.169,.149),(1.476,.175,.153),
         (1.676,.175,.153),(1.704,.164,.146),(1.721,.141,.126)]],'face',head,48)
    theta=np.linspace(-np.pi,np.pi,48,endpoint=False)
    levels=[]
    for k,(h,rx,rz) in enumerate([(1.494,.174,.155),(1.532,.185,.163),(1.648,.187,.165),
                                   (1.718,.176,.151),(1.757,.137,.119),(1.773,.078,.073)]):
        front=np.clip((np.cos(theta)+.12)/.85,0,1)
        y=h+([.170,.145,.038,0,0,0][k])*front
        levels.append(np.column_stack((rx*np.sin(theta),y,.016+rz*np.cos(theta))))
    hair.rings(levels,'hair',[head]*len(levels))
    # Split high on the left. Broad upper locks form the part; narrower
    # lower locks overlap them and turn away from the printed eyes.
    fringe=[
        ('hairlight',[(-.057,1.768,.065,.015,.009),(-.013,1.765,.102,.027,.012),
            (.050,1.740,.135,.030,.012),(.092,1.699,.154,.021,.010),(.124,1.648,.142,.002,.003)]),
        ('hair',[(-.048,1.764,.080,.012,.008),(-.019,1.748,.133,.025,.011),
            (.022,1.712,.161,.028,.012),(.064,1.669,.172,.017,.009),(.088,1.621,.158,.0015,.002)]),
        ('hairlight',[(-.058,1.749,.105,.012,.009),(-.040,1.728,.151,.022,.012),
            (-.006,1.689,.176,.023,.010),(.021,1.653,.181,.011,.007),(.040,1.608,.172,.0015,.002)]),
        ('hair',[(-.063,1.734,.122,.011,.009),(-.055,1.703,.163,.016,.011),
            (-.044,1.672,.178,.014,.011),(-.033,1.638,.181,.007,.006),(-.021,1.611,.176,.001,.002)]),
        ('hairlight',[(-.047,1.726,.137,.008,.005),(-.035,1.706,.163,.012,.009),
            (-.016,1.667,.180,.011,.007),(-.004,1.646,.182,.005,.004),(.006,1.628,.179,.001,.0015)]),
        ('hairlight',[(-.052,1.756,.076,.011,.009),(-.084,1.732,.113,.029,.015),
            (-.108,1.695,.145,.025,.012),(-.132,1.654,.149,.015,.009),(-.147,1.604,.128,.002,.003)]),
        ('hair',[(-.058,1.735,.119,.012,.008),(-.080,1.706,.151,.024,.014),
            (-.090,1.667,.170,.021,.013),(-.111,1.631,.162,.014,.010),(-.124,1.605,.148,.002,.003)]),
    ]
    for tag,controls in fringe:
        swept_lock(hair,controls,tag,head)
    for sign in (-1,1):
        # Face-framing layers step from the outer eye to the cheek and jaw.
        for tag,path in [
            ('hair',[(.100,1.735,.078,.032,.021),(.148,1.691,.104,.033,.022),
                     (.162,1.610,.103,.029,.019),(.163,1.524,.100,.018,.014),
                     (.151,1.461,.104,.003,.004)]),
            ('hairlight',[(.107,1.720,.109,.024,.014),(.140,1.677,.130,.027,.016),
                     (.149,1.619,.130,.022,.012),(.144,1.563,.135,.013,.009),
                     (.127,1.525,.140,.002,.003)]),
            ('hair',[(.103,1.695,.136,.014,.010),(.120,1.666,.151,.017,.011),
                     (.128,1.627,.155,.013,.009),(.120,1.582,.154,.002,.002)])]:
            swept_lock(hair,[(sign*x,y,z,w,d) for x,y,z,w,d in path],tag,head)
        side='L' if sign>0 else 'R'
        tail=m['HairTail_'+side]
        bones=[j['HairTail_'+side+'_'+str(i)] for i in range(3)]
        hair.shaft((sign*.146,1.664,-.063),(sign*.207,1.687,-.088),.047,.044,'tie',head)
        hair.shaft((sign*.192,1.688,-.085),(sign*.207,1.693,-.091),.046,.045,'brass',head)
        profile=[(.184,1.114,-.127,.013,.016),(.202,1.158,-.140,.029,.027),
                 (.213,1.294,-.143,.040,.037),(.213,1.411,-.129,.046,.041),
                 (.225,1.537,-.113,.048,.046),(.219,1.635,-.099,.053,.050),
                 (.205,1.692,-.088,.049,.045),(.195,1.713,-.085,.024,.026)]
        binding=[bones[2],bones[2],(bones[2],bones[1],.6),bones[1],(bones[1],bones[0],.65),
                 bones[0],bones[0],head]
        tail.lathe([(sign*x,y,z,w,d) for x,y,z,w,d in profile],'hair',binding,18)
    # A pair of brass clips is Xiaomei's own asymmetric accent.
    for y in (1.668,1.690):
        hair.shaft((.119,y,.158),(.158,y+.015,.123),.005,.005,'brass',head,8)


def claw(mesh,wrist,forearm,bone):
    axis=unit(wrist-forearm)
    cross=unit(np.cross(axis,[0,0,1]))
    normal=unit(np.cross(cross,axis))
    center=wrist+axis*.067
    mesh.shaft(wrist-axis*.014,wrist+axis*.043,.028,.029,'skin',bone)
    # A horseshoe grip with flat end faces and an open socket.
    angles=np.linspace(np.radians(45),np.radians(315),25)
    def points(radius,depth):
        return np.array([center+radius*(np.cos(t)*axis+np.sin(t)*cross)+depth*normal for t in angles])
    a,b,c,d=points(.049,.019),points(.027,.019),points(.027,-.019),points(.049,-.019)
    for i in range(len(angles)-1):
        k=i+1
        for quad in ([a[i],b[i],b[k],a[k]],[d[k],c[k],c[i],d[i]],
                     [a[k],d[k],d[i],a[i]],[b[i],c[i],c[k],b[k]]):
            mesh.polygon(quad,'skin',bone)
    mesh.polygon([a[0],d[0],c[0],b[0]],'skin',bone)
    mesh.polygon([a[-1],b[-1],c[-1],d[-1]],'skin',bone)


def body_and_outfit(m,j,p):
    skin=m['Body_Skin']
    boots=m['Boots']
    sets=[m['Outfit_'+s+'_Clothes.001'] for s in ('Courier','Aurora','Nova')]
    skin.block(0,.012,[(1.006,.246,.174),(1.012,.257,.179),(1.102,.259,.180),
                        (1.112,.249,.174)],'skin',j['Spine'])
    for outfit in sets:
        outfit.block(0,.010,[(1.081,.264,.187),(1.09,.280,.206),(1.348,.371,.214),
                              (1.371,.353,.202)],'top',j['Spine2'],'shirt','back')
        outfit.block(0,.022,[(.857,.287,.181),(.872,.311,.201),(1.016,.282,.189),
                             (1.027,.266,.177)],'denim',j['Hips'],'shorts','pocket')
    for side,sgn in [('Left',1),('Right',-1)]:
        arm,elbow,wrist=[p[side+s] for s in ('Arm','ForeArm','Hand')]
        upper,lower,hand=[j[side+s] for s in ('Arm','ForeArm','Hand')]
        skin.shaft(arm-[sgn*.026,0,0],arm+[sgn*.032,0,0],.051,.049,'skin',upper,24)
        skin.shaft(arm,elbow,.050,.042,'skin',upper,20)
        skin.shaft(elbow-(wrist-elbow)*.10,wrist,.043,.031,'skin',lower,20)
        claw(skin,wrist,elbow,hand)
        hip,knee,ankle=[p[side+s] for s in ('UpLeg','Leg','Foot')]
        thigh,shin,foot=[j[side+s] for s in ('UpLeg','Leg','Foot')]
        # Rectangular leg shells with pivot caps. Align sections to the rig's
        # individual rest axes so the knee and foot contacts track its clips.
        def section(mesh,start,end,t0,t1,width,depth,tag,joint,front=None):
            a=start+(end-start)*t0
            b=start+(end-start)*t1
            offset=len(mesh.p)
            length=np.linalg.norm(b-a)
            mesh.block(0,0,[(-length/2,width*.94,depth*.93),(-length/2+.009,width,depth),
                            (length/2-.009,width,depth),(length/2,width*.94,depth*.93)],tag,joint,front)
            y=unit(a-b)
            x=unit(np.cross(y,[0,0,1]))
            matrix=np.column_stack((x,y,np.cross(x,y)))
            mesh.p[offset:]=list(np.asarray(mesh.p[offset:])@matrix.T+(a+b)/2)
            mesh.n[offset:]=list(np.asarray(mesh.n[offset:])@matrix.T)
        for outfit in sets:
            section(outfit,hip,knee,-.07,.40,.169,.182,'denim',thigh,'pocket')
            section(outfit,hip,knee,.34,.405,.171,.185,'stitch',thigh)
        section(skin,hip,knee,.38,1.025,.155,.159,'skin',thigh)
        section(skin,hip,knee,.65,1.025,.158,.162,'sock',thigh)
        section(skin,knee,ankle,-.025,.86,.142,.152,'sock',shin)
        for t in (.68,.86):
            section(skin,hip,knee,t,t+.073,.160,.164,'stripe',thigh)
        for t in (.04,.25,.46,.67):
            section(skin,knee,ankle,t,t+.112,.144,.154,'stripe',shin)
        skin.shaft(knee+[sgn*.069,0,0],knee+[sgn*.082,0,0],.040,.038,'stripe',shin,20)
        boots.block(ankle[0],ankle[2]+.035,[(.005,.143,.227),(.018,.152,.232),
                    (.086,.148,.226),(.117,.137,.165)],'boot',foot)
        boots.block(ankle[0],ankle[2]+.035,[(.001,.144,.230),(.010,.154,.236),
                    (.020,.153,.234)],'sole',foot)
        section(boots,knee,ankle,.775,1,.143,.159,'boot',shin)


def build(source,destination):
    if source.resolve()==destination.resolve():
        raise ValueError('Use a separate output path')
    original,data=glb.read_glb(source)
    doc={key:deepcopy(original[key]) for key in ('scene','scenes','nodes','skins','animations')}
    doc['nodes']=doc['nodes'][:71]
    root=doc['nodes'][70]
    assert root['name']=='XiaomeiRig.001'
    root['children']=[i for i in root['children'] if i<71]
    doc.update(asset={'version':'2.0','generator':'Wordrail Xiaomei construction figure','extras':{}},
               meshes=[],materials=[],images=[],textures=[],accessors=[],bufferViews=[],buffers=[{'byteLength':0}],
               samplers=[{'magFilter':9729,'minFilter':9987,'wrapS':33071,'wrapT':33071}])
    binary=bytearray()
    def view(payload,target=None):
        binary.extend(bytes(-len(binary)%4))
        record={'buffer':0,'byteOffset':len(binary),'byteLength':len(payload)}
        if target:
            record['target']=target
        doc['bufferViews'].append(record)
        binary.extend(payload)
        return len(doc['bufferViews'])-1
    retained={}
    retained_views={}
    def retain(i):
        if i not in retained:
            a=deepcopy(original['accessors'][i])
            v=a['bufferView']
            if v not in retained_views:
                old=original['bufferViews'][v]
                offset=old.get('byteOffset',0)
                retained_views[v]=view(data[offset:offset+old['byteLength']])
                if 'byteStride' in old:
                    doc['bufferViews'][-1]['byteStride']=old['byteStride']
            a['bufferView']=retained_views[v]
            retained[i]=len(doc['accessors'])
            doc['accessors'].append(a)
        return retained[i]
    skin=original['skins'][0]
    inv=glb.accessor(original,data,skin['inverseBindMatrices'])
    names=[original['nodes'][i]['name'].split(':')[-1] for i in skin['joints']]
    joints={name:i for i,name in enumerate(names)}
    pos={name:np.linalg.inv(inv[i].reshape(4,4,order='F'))[:3,3] for i,name in enumerate(names)}
    for s in doc['skins']:
        s['inverseBindMatrices']=retain(s['inverseBindMatrices'])
    for anim in doc['animations']:
        for sampler in anim['samplers']:
            for key in ('input','output'):
                sampler[key]=retain(sampler[key])
    def texture(name,image):
        buf=BytesIO()
        image.save(buf,'PNG',optimize=True)
        i=len(doc['images'])
        doc['images'].append({'name':name,'bufferView':view(buf.getvalue()),'mimeType':'image/png'})
        doc['textures'].append({'sampler':0,'source':i})
        return i
    normal=texture('Mould normal',Image.new('RGB',(1024,1024),(128,128,255)))
    rough=texture('Satin plastic',Image.new('RGB',(1024,1024),(255,175,0)))
    def material(name,base,emissive=None):
        mat={'name':name,'doubleSided':True,'pbrMetallicRoughness':{'baseColorTexture':{'index':base},
             'metallicRoughnessTexture':{'index':rough},'metallicFactor':0,'roughnessFactor':.83}}
        mat['normalTexture']={'index':normal}
        if emissive is not None:
            mat.update(emissiveTexture={'index':emissive},emissiveFactor=[.65,.65,.65])
        doc['materials'].append(mat)
        return len(doc['materials'])-1
    neutral=texture('Xiaomei mould and prints',print_atlas())
    face=material('Xiaomei printed face',texture('Xiaomei printed eyes',portrait()))
    doc['asset']['extras']['xiaomeiWinkTexture']=texture('Xiaomei printed wink',portrait(wink=True))
    base=material('Xiaomei satin plastic',neutral)
    wardrobe={'Courier':material('CUSP original',neutral)}
    for label in ('Aurora','Nova'):
        variant=label.lower()
        ink=texture(label+' print',print_atlas(variant))
        em=texture(label+' inlay',print_atlas(variant,glow=True).resize((1024,1024),Image.Resampling.LANCZOS))
        wardrobe[label]=material(label+' CUSP',ink,em)
    parts={n['name']:Mesh() for n in doc['nodes'] if 'mesh' in n}
    head_and_hair(parts,joints)
    body_and_outfit(parts,joints,pos)
    def accessor(array,dtype,kind,component,target,bounds=False):
        val=np.asarray(array,dtype=dtype)
        a={'bufferView':view(val.tobytes(),target),'componentType':component,'count':len(val),'type':kind}
        if bounds:
            a.update(min=val.min(axis=0).tolist(),max=val.max(axis=0).tolist())
        doc['accessors'].append(a)
        return len(doc['accessors'])-1
    for node in doc['nodes']:
        if 'mesh' not in node:
            continue
        mesh=parts[node['name']]
        attrs={}
        for tag,values,dtype,kind,component in [
            ('POSITION',mesh.p,'<f4','VEC3',5126),('NORMAL',mesh.n,'<f4','VEC3',5126),
            ('TEXCOORD_0',mesh.uv,'<f4','VEC2',5126),('JOINTS_0',mesh.j,'u1','VEC4',5121),
            ('WEIGHTS_0',mesh.w,'<f4','VEC4',5126)]:
            attrs[tag]=accessor(values,dtype,kind,component,34962,tag=='POSITION')
        idx=accessor(np.asarray(mesh.faces).reshape(-1),'<u2','SCALAR',5123,34963)
        outfit=node['name'].split('_')[1] if node['name'].startswith('Outfit_') else None
        node['mesh']=len(doc['meshes'])
        doc['meshes'].append({'name':node['name'],'primitives':[{'attributes':attrs,'indices':idx,
            'material':wardrobe[outfit] if outfit else face if node['name']=='Body_Skin_Face' else base,'mode':4}]})
    doc['buffers'][0]['byteLength']=len(binary)
    glb.write_glb(destination,doc,binary)


if __name__=='__main__':
    cli=ArgumentParser(description=__doc__)
    cli.add_argument('source',type=Path)
    cli.add_argument('destination',type=Path)
    args=cli.parse_args()
    build(args.source,args.destination)
