#!/usr/bin/env python3
"""Offline finishing pass for the v1.16.22 Xiaomei bind-pose asset (Pillow + NumPy).

Run on the original BEFORE changing her silhouette. Does not export or alter meshes,
UVs, the rig, animation, lighting, emissive/normal/roughness maps, or alpha masks.
--front accepts the ORIGINAL, calibrated full-body front view from the art pipeline
(not a portrait crop or an in-game screenshot). Otherwise explicitly finish the
existing 2K projection rather than claiming access to the source art.
"""
import argparse
import io
import hashlib
import json
import struct
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

BASES = ("Xiaomei-CUSP", "Xiaomei-Aurora-Base", "Xiaomei-Nova-Base")
FACES = ("Xiaomei-Face-2048", "Xiaomei-Wink")
HAIR = "Xiaomei-BlackHair"
BODY = "Xiaomei-Skin-Base"
COLORS = set((*BASES, *FACES, HAIR, BODY))
SIZE = 2048


def ramp(lo, hi, x):
    t = np.clip((x-lo)/(hi-lo), 0, 1)
    return t*t*(3-2*t)


def bytes8(a):
    return np.clip(np.rint(a), 0, 255).astype(np.uint8)


def mix(a, b, weight):
    return a + (b-a) * weight[..., None]


class Asset:
    def __init__(self, path):
        src = path.read_bytes()
        magic, version, total, n, kind = struct.unpack_from("<4sIII4s", src)
        if magic != b"glTF" or version != 2 or total != len(src) or kind != b"JSON":
            raise ValueError("expected one binary glTF 2 asset")
        self.g = json.loads(src[20:20+n])
        length, kind = struct.unpack_from("<I4s", src, 20+n)
        if kind != b"BIN\0" or len(self.g["buffers"]) != 1 or length != len(src)-28-n:
            raise ValueError("unsupported GLB buffer layout")
        data = memoryview(src)[28+n:]
        if any(v["buffer"] != 0 for v in self.g["bufferViews"]):
            raise ValueError("unexpected external buffer")
        self.views = [data[v.get("byteOffset", 0):v.get("byteOffset", 0)+v["byteLength"]]
                      for v in self.g["bufferViews"]]
        self.ids = {im["name"]:im["bufferView"] for im in self.g["images"]}
        if not COLORS <= self.ids.keys():
            raise ValueError("not the Xiaomei 2K asset; expected named base/face/eye layers")

    def array(self, i):
        a = self.g["accessors"][i]
        dtype = np.dtype({5121:"u1", 5123:"<u2", 5125:"<u4", 5126:"<f4"}[a["componentType"]])
        width = {"SCALAR":1, "VEC2":2, "VEC3":3, "VEC4":4}[a["type"]]
        v = self.g["bufferViews"][a["bufferView"]]
        return np.ndarray((a["count"],width), dtype, self.views[a["bufferView"]],
                          a.get("byteOffset",0), (v.get("byteStride", width*dtype.itemsize),dtype.itemsize))

    def primitive(self, prefix):
        idx = next(n["mesh"] for n in self.g["nodes"] if "mesh" in n and n["name"].startswith(prefix))
        obj = self.g["meshes"][idx]["primitives"][0]
        attr = obj["attributes"]
        return (self.array(attr["POSITION"]), self.array(attr["NORMAL"]), self.array(attr["TEXCOORD_0"]),
                self.array(obj["indices"]).reshape(-1,3))

    def read(self, name):
        im = Image.open(io.BytesIO(self.views[self.ids[name]]))
        if im.size != (SIZE,SIZE):
            raise ValueError(f"{name} should be a 2K atlas")
        return im

    def write(self, name, im):
        dest = io.BytesIO()
        if name in FACES:
            im.save(dest, "PNG", optimize=True)
        else:
            # Chroma subsampling can move the blue denim edge across pale skin.
            im.save(dest, "JPEG", quality=91, subsampling=0, optimize=True)
        self.views[self.ids[name]] = dest.getvalue()

    def finish(self, path):
        b = bytearray()
        for v,data in zip(self.g["bufferViews"], self.views):
            v.update(byteOffset=len(b), byteLength=len(data))
            b.extend(data)
            b.extend(b"\0" * ((-len(b)) % 4))
        self.g["buffers"][0]["byteLength"] = len(b)
        j = json.dumps(self.g, ensure_ascii=False, separators=(",",":")).encode()
        j += b" " * ((-len(j)) % 4)
        path.write_bytes(struct.pack("<4sIII4s", b"glTF",2,28+len(j)+len(b),len(j),b"JSON") +
                         j + struct.pack("<I4s",len(b),b"BIN\0")+b)


def coverage(geom):
    """Sample rest positions on the EXISTING charts, not disconnected atlas islands by pixel color."""
    p, n, uv, idx = geom
    # xyz, facing, triangle y, vertical pixel footprint, valid (bool via last slot)
    maps = np.zeros((SIZE,SIZE,7),np.float32)
    for tri in idx:
        t = uv[tri]*(SIZE-1)
        if np.ptp(t[:,0]) > SIZE*.72:
            continue
        a,b = t[1:]-t[0]
        area = a[0]*b[1]-a[1]*b[0]
        if abs(area) < .00001:
            continue
        lo = np.maximum(0, np.floor(t.min(axis=0)).astype(int))
        hi = np.minimum(SIZE-1, np.ceil(t.max(axis=0)).astype(int))
        if np.any(lo>hi):
            continue
        yy, xx = np.mgrid[lo[1]:hi[1]+1, lo[0]:hi[0]+1]
        dx,dy = xx-t[0,0],yy-t[0,1]
        u,v = (dx*b[1]-dy*b[0])/area, (dy*a[0]-dx*a[1])/area
        ok = (u>=-.002)&(v>=-.002)&(u+v<=1.002)
        if not ok.any():
            continue
        w = np.stack((1-u[ok]-v[ok],u[ok],v[ok]),axis=1)
        du,dv = p[tri[1:],1]-p[tri[0],1]
        footprint = (abs((du*b[1]-dv*a[1])/area) + abs((dv*a[0]-du*b[0])/area))*.5
        maps[yy[ok],xx[ok]] = np.column_stack((w@p[tri], w@n[tri,2],np.full(len(w),p[tri,1].mean()),
                                                 np.full(len(w),footprint),np.ones(len(w))))
    return maps


def expand(maps, steps=5):
    # Carry color-class/position into a small mip gutter; never wrap from one edge to another.
    for _ in range(steps):
        for a,b in (((slice(1,None),slice(None)),(slice(None,-1),slice(None))),
                    ((slice(None,-1),slice(None)),(slice(1,None),slice(None))),
                    ((slice(None),slice(1,None)),(slice(None),slice(None,-1))),
                    ((slice(None),slice(None,-1)),(slice(None),slice(1,None)))):
            src,dst = maps[a],maps[b]
            use = (src[...,6] > 0)&(dst[...,6] == 0)
            dst[use] = src[use]


def wordmark():
    """Draw a compact, hand-set four-letter screenprint; no font dependency."""
    im = Image.new("L",(1152,256))
    pen = ImageDraw.Draw(im)
    for i, parts in enumerate((
        (((.83,.22),(.55,-.01),(.13,.10),(.12,.49)),((.12,.49),(.10,.86),(.52,1.01),(.84,.80))),
        (((.13,.10),(.13,.34),(.13,.48),(.13,.62)),((.13,.62),(.13,1.01),(.84,1.01),(.84,.62)),((.84,.62),(.84,.48),(.84,.34),(.84,.10))),
        (((.82,.22),(.48,-.09),(.01,.27),(.22,.43)),((.22,.43),(.40,.57),(.90,.47),(.79,.73)),((.79,.73),(.70,.99),(.32,.97),(.11,.78))),
        (((.16,.92),(.16,.59),(.16,.37),(.16,.11)),((.16,.11),(.37,.11),(.43,.11),(.58,.11)),((.58,.11),(.94,.11),(.94,.56),(.58,.56)),((.58,.56),(.43,.56),(.32,.56),(.16,.56))),
    )):
        points = []
        for part in parts:
            v = np.asarray(part)
            t = np.linspace(0,1,22)[:,None]
            p = (1-t)**3*v[0]+3*(1-t)**2*t*v[1]+3*(1-t)*t*t*v[2]+t**3*v[3]
            points += [((i+x)*282+12, y*242+5) for x,y in p]
        pen.line(points, fill=255, width=28, joint="curve")
        for x,y in (points[0],points[-1]):
            pen.ellipse((x-13,y-13,x+13,y+13),fill=255)
    return np.asarray(im.resize((576,128),Image.Resampling.LANCZOS))


def sample(tex, u, v):
    h,w = tex.shape[:2]
    x,y = np.clip(u,0,1)*(w-1),np.clip(v,0,1)*(h-1)
    x0,y0 = x.astype(int),y.astype(int)
    x1,y1 = np.minimum(w-1,x0+1),np.minimum(h-1,y0+1)
    fx,fy=x-x0,y-y0
    if tex.ndim==3:
        fx,fy=fx[...,None],fy[...,None]
    return (tex[y0,x0]*(1-fx)+tex[y0,x1]*fx)*(1-fy)+(tex[y1,x0]*(1-fx)+tex[y1,x1]*fx)*fy


def skin(rgb):
    # Green/blue separation from baked flat peach; keeps deep shadow/hair and eye whites off the mask.
    r,g,b = rgb.T
    mask = ramp(13,38,r-b)*ramp(2,20,r-g)*ramp(92,172,g)
    lift = (1-.42*ramp(208,255,g))*mask
    return rgb+lift[:,None]*np.array([7.5,4.3,8.8],np.float32)


def garment(im, maps, logo):
    out = np.asarray(im.convert("RGB")).copy()
    for top in range(0,SIZE,96):
        t = out[top:top+96]
        m = maps[top:top+96]
        valid = m[...,6] > 0
        xyz = m[valid]
        x,y,_,nz,cy,fw,_ = xyz.T
        before = t[valid].astype(np.float32)
        paint = skin(before)
        # Mirror by SHARED physical height. An analytic per-pixel footprint keeps diagonal UV islands
        # clean at grazing angles without a blurry neutral band on both legs.
        socks = cy < .625
        if np.any(socks):
            h = y[socks]
            f = np.clip(fw[socks]+.00012,.00035,.0022)
            phase = ((h-.225) % .058)
            white = ramp(.002-f,.002+f,phase)*(1-ramp(.0308-f,.0308+f,phase))*(1-ramp(.601-f,.601+f,h))
            paint[socks] = np.array((3,4,6))+white[:,None]*np.array((243,241,236))
        denim = (cy>=.625)&(cy<.99)
        d = before[denim]
        if len(d):
            # Preserve source pockets, belt loops, fly and seam shading, never replace them by a flat swatch.
            lum = d@np.array([.2126,.7152,.0722])
            paint[denim] = np.clip(lum[:,None]+1.23*(d-lum[:,None])+(-2,3,13),0,255)
        chest = cy>=.99
        fabric = chest & (before.max(axis=1)<64)
        paint[fabric] = np.array([1.0,1.0,1.8])+before[fabric]*.33
        logo_area = chest & (abs(x)<=.051) & (y>=1.2405)&(y<=1.2745)&(nz>.42)
        if np.any(logo_area):
            xx,yy = x[logo_area],y[logo_area]
            lum = sample(logo,(xx+.049)/.098,(1.273-yy)/.0304)
            paint[logo_area] = np.array((2.,2.,3.))+lum[:,None]/255.*np.array((243.,241.,233.))
        t[valid] = bytes8(paint)
    return Image.fromarray(out)


def black_hair(im):
    rgb = np.asarray(im.convert("RGB"),dtype=np.float32)
    light = rgb@np.array([.2126,.7152,.0722],dtype=np.float32)
    # The old 2K hair atlas contains a shallow ~2-14/255 ramp. Use only its
    # strand-oriented crest for a reflected band instead of raising its whole base.
    band = ramp(9.3,14.0,light)**1.75
    return Image.fromarray(bytes8(np.array([1.1,1.1,1.3])+band[...,None]*np.array([17.,19.,24.])))


def body(im):
    a = np.asarray(im.convert("RGB")).copy()
    for top in range(0,SIZE,128):
        tile=a[top:top+128]
        tile[:] = bytes8(skin(tile.reshape(-1,3).astype(np.float32))).reshape(tile.shape)
    return Image.fromarray(a)


def face(im):
    """Color and edge finish on separate expressions, using only existing authored features."""
    rgb = im.convert("RGB")
    # Local contrast for eyelids/lashes and lip line; preserve large gradients on temples/skin.
    sharp = np.asarray(rgb.filter(ImageFilter.UnsharpMask(radius=2.6,percent=102,threshold=3)))
    base = np.asarray(rgb)
    out = np.empty_like(base)
    u = np.linspace(0,1,SIZE,dtype=np.float32)[None,:]
    for top in range(0,SIZE,96):
        tile=base[top:top+96].astype(np.float32)
        v = (top+np.arange(len(tile),dtype=np.float32)[:,None])/(SIZE-1)
        def spot(cx,cy,rx,ry):
            return np.exp(-((u-cx)/rx)**2-((v-cy)/ry)**2)
        eyes = np.maximum(spot(.401,.269,.049,.078),spot(.550,.269,.050,.078))
        lips = spot(.478,.598,.034,.035)
        cheeks = np.maximum(spot(.411,.422,.034,.070),spot(.548,.422,.031,.070))
        cheek_skin=ramp(20,49,tile[:,:,0]-tile[:,:,2])*ramp(125,183,tile[:,:,1])
        paint=skin(tile.reshape(-1,3)).reshape(tile.shape)
        paint+= (sharp[top:top+len(tile)].astype(np.float32)-tile)*(.17+.79*np.maximum(eyes,lips))[...,None]
        paint+= (cheeks*cheek_skin)[...,None]*np.array([7.0,-3.8,-.6])
        red=ramp(24,52,tile[:,:,0]-tile[:,:,1])
        paint+= (red*lips)[...,None]*np.array([6.2,-4.0,.8])
        # Local response to light that already exists on the lower lip, not an invented white stripe.
        glint=spot(.478,.616,.021,.011)*ramp(145,203,tile[:,:,1])*red
        paint+=glint[...,None]*np.array([9.0,9.8,10.0])
        out[top:top+len(tile)]=bytes8(paint)
    result=Image.fromarray(out)
    result.putalpha(im.getchannel("A"))    # scanned cheek flakes remain masked
    return result


def reference_center(asset):
    nodes=asset.g["nodes"]
    parents={v:i for i,n in enumerate(nodes) for v in n.get("children",())}
    i=next(i for i,n in enumerate(nodes) if n["name"]=="mixamorig:Head")
    mat=np.eye(4)
    while True:
        n=nodes[i]; x,y,z,w=n.get("rotation",(0,0,0,1))
        local=np.eye(4)
        local[:3,:3]=np.array([[1-2*y*y-2*z*z,2*x*y-2*z*w,2*x*z+2*y*w],
                                [2*x*y+2*z*w,1-2*x*x-2*z*z,2*y*z-2*x*w],
                                [2*x*z-2*y*w,2*y*z+2*x*w,1-2*x*x-2*y*y]]) @ np.diag(n.get("scale",(1,1,1)))
        local[:3,3]=n.get("translation",(0,0,0)); mat=local @ mat
        if i not in parents: break
        i=parents[i]
    return mat[:3,3]+(0,-.008,.004)


def project_front(asset, im, maps, reference, wink):
    """Re-project from the original pipeline crop/registration, not a guessed replacement portrait.

    Front texels use a single direction, no side/front color average. Four subtexel bilinear
    reference samples stabilize fine lashes. The back of the head and wink eyelid remain authored.
    """
    center=reference_center(asset)
    scale=(1080/1280)/1.69
    original=np.array((.0022,1.4356,.0146))
    rgba=np.asarray(im.convert("RGBA")).copy()
    photo=np.asarray(reference.convert("RGBA"))
    # Pixel footprint straight from the UV->calibrated-view Jacobian in each local chart.
    h,w=photo.shape[:2]
    for row in range(0,SIZE,96):
        m=maps[row:row+96]; t=rgba[row:row+96]
        ok=(m[...,6]>.5)&(t[...,3]>0)
        p=(m[ok,:3]-center)/.97+original
        x,y,z=p.T
        u,v=.5+x*scale, .5-(y-.845)*scale
        color=(sample(photo,u+.25/w,v+.25/h)+sample(photo,u-.25/w,v+.25/h)+
               sample(photo,u+.25/w,v-.25/h)+sample(photo,u-.25/w,v-.25/h))*.25
        angle=abs(np.arctan2(x,z-.006))
        weight=(1-ramp(.82,1.39,angle))*ramp(1.385,1.447,y)*ramp(.42,.85,color[:,3]/255)
        if wink:
            weight*=1-(1-ramp(.77,1.17,abs((x+.047)/.029)))*(1-ramp(.012,.020,abs(y-1.533)))
        t[ok,:3]=bytes8(mix(t[ok,:3].astype(np.float32),color[:,:3],weight))
    return Image.fromarray(rgba)


def projection_map(geometry, center):
    """Original cylindrical atlas, radial closest surface wins wherever scan faces overlap."""
    p, _, uv, tris = geometry
    pos = np.full((SIZE,SIZE,3),np.nan,np.float32)
    radial = np.full((SIZE,SIZE),-1.,np.float32)
    for tri in tris:
        texcoords = uv[tri]
        # The source atlas sends rejected scan vertices to (.005,.005).
        # A tiny face bridging from that sentinel into valid UVs is not a
        # projection surface: rasterizing it would scribble across the eye.
        if np.any(np.all(np.abs(texcoords-.005)<1e-5,axis=1)):
            continue
        t = texcoords*(SIZE-1)
        if np.ptp(t[:,0]) > SIZE*.72:
            continue
        a,b = t[1:]-t[0]
        area = a[0]*b[1]-a[1]*b[0]
        if abs(area) < .00001:
            continue
        lo = np.maximum(0,np.floor(t.min(axis=0)).astype(int))
        hi = np.minimum(SIZE-1,np.ceil(t.max(axis=0)).astype(int))
        if (lo>hi).any():
            continue
        yy,xx = np.mgrid[lo[1]:hi[1]+1,lo[0]:hi[0]+1]
        dx,dy = xx-t[0,0],yy-t[0,1]
        u,v = (dx*b[1]-dy*b[0])/area,(dy*a[0]-dx*a[1])/area
        ok=(u>=-.0015)&(v>=-.0015)&(u+v<=1.0015)
        wt=np.stack((1-u[ok]-v[ok],u[ok],v[ok]),axis=1)
        xyz=wt@p[tri]
        # UV uses head origin rather than the camera-calibration model offset.
        distance=(xyz[:,0]-center[0])**2+(xyz[:,2]-center[2])**2
        r,c=yy[ok],xx[ok]; wins=distance>radial[r,c]
        pos[r[wins],c[wins]] = xyz[wins]
        radial[r[wins],c[wins]] = distance[wins]
    return pos


def pad_new_face(paint, authored_mask, steps=5):
    # Keep the original alpha cutout. Propagate the NEW colors into its filter gutter.
    for _ in range(steps):
        for a,b in (((slice(1,None),slice(None)),(slice(None,-1),slice(None))),
                    ((slice(None,-1),slice(None)),(slice(1,None),slice(None))),
                    ((slice(None),slice(1,None)),(slice(None),slice(None,-1))),
                    ((slice(None),slice(None,-1)),(slice(None),slice(1,None)))):
            src,dst=authored_mask[a],authored_mask[b]
            use=src&~dst
            paint[b][use] = paint[a][use]
            dst[use] = True


class Plate:
    """One authored view; outside white backdrop is not an albedo sample."""
    def __init__(self, source, box):
        self.left,self.top,self.right,self.bottom = box
        crop = source.crop(box).convert("RGB")
        rgb = np.asarray(crop)
        pale = (rgb.min(axis=2)>239)&(np.ptp(rgb.astype(np.int16),axis=2)<10)
        matte=Image.fromarray(np.uint8(pale)*255)
        # White sclera and face highlights that aren't joined to the backdrop stay opaque.
        for edge in ((i,0) for i in range(crop.width)):
            if matte.getpixel(edge)==255: ImageDraw.floodfill(matte,edge,127)
        for edge in ((i,crop.height-1) for i in range(crop.width)):
            if matte.getpixel(edge)==255: ImageDraw.floodfill(matte,edge,127)
        for i in range(crop.height):
            for edge in ((0,i),(crop.width-1,i)):
                if matte.getpixel(edge)==255: ImageDraw.floodfill(matte,edge,127)
        mask=Image.fromarray(np.uint8(np.asarray(matte)!=127)*255).filter(ImageFilter.MinFilter(3))
        # Premultiply before Lanczos so the cutout cannot import a pale rim into hair and skin.
        rgb=np.asarray(crop)*np.asarray(mask,dtype=np.float32)[...,None]/255
        shape=(crop.width*4,crop.height*4)
        rgb_hi=np.asarray(Image.fromarray(bytes8(rgb)).resize(shape,Image.Resampling.LANCZOS))
        alpha_hi=np.asarray(mask.resize(shape,Image.Resampling.LANCZOS))
        self.data=np.dstack((rgb_hi,alpha_hi))

    def read(self, x, y):
        u=((x-self.left+.5)*4-.5)/(self.data.shape[1]-1)
        v=((y-self.top+.5)*4-.5)/(self.data.shape[0]-1)
        # Enough to cover the fractional source pixel. Higher output resolution is not
        # new detail: it only avoids a nearest-neighbor stair along eyelashes and lip edges.
        delta=.18
        du=delta*4/(self.data.shape[1]-1)
        dv=delta*4/(self.data.shape[0]-1)
        d=(sample(self.data,u+du,v+dv)+sample(self.data,u-du,v+dv)+
           sample(self.data,u+du,v-dv)+sample(self.data,u-du,v-dv))*.25
        support=np.minimum(np.minimum(x-self.left,self.right-1-x),np.minimum(y-self.top,self.bottom-1-y))
        opacity=(d[:,3]/255)*ramp(.5,2.,support)
        color=np.clip(d[:,:3]*255/np.maximum(1.,d[:,3,None]),0,255)
        return color,opacity


def wink_from_front(plate, px, py, color, weight):
    """Close her one eye over the newly projected neutral skin, not over the old differently toned cheek."""
    # Canthi in the supplied frontal view. The right eye and brows keep the unchanged projection.
    u=(px-376.3)/20.5
    line=200.5 - 3.45*(1-u*u) + 1.25*u
    eye_edge=1-ramp(.90,1.12,abs(u))
    wipe=(1-ramp(8.6,11.5,abs(py-200.35)))*eye_edge
    x_skin=np.clip(px,361.,392.)
    cheek,_=plate.read(x_skin,np.full_like(px,215.1))
    inner,_=plate.read(np.full_like(px,393.2),np.full_like(px,216.3))
    # Skin borrowed from directly below the actual lash keeps a subtle tonal
    # gradient. Exclude the fringe from this sampling, not just the eyelid mask.
    skin_color=mix(np.clip(cheek,(196,143,128),(250,211,195)),inner,ramp(.49,1.,u)*.36)
    shade=(1-ramp(188,200,py))*ramp(.22,.7,1-abs(u))*.88
    lid=skin_color-shade[:,None]*np.array((12,22,20))
    lash=(1-ramp(.72,1.75,abs(py-line)))*(1-ramp(.78,1.04,abs(u)))
    lid=mix(lid,np.broadcast_to((35.,19.,25.),lid.shape),lash*.96)
    return mix(color,lid,wipe*ramp(.46,.91,weight))



def project_turntable(asset, frontal, wink, turntable):
    """Projection with anchored camera angles and an alpha/skin seam, not mean color averaging."""
    source = turntable.convert("RGB")
    if source.size != (1920,1280):
        raise ValueError("--turntable requires the registered original FRONT/SIDE/BACK source (1920x1280)")
    direct = Plate(source,(306,160,505,276))
    profile = Plate(source,(900,169,1046,269))
    center = reference_center(asset)
    pos = projection_map(asset.primitive("Body_Skin_Face"), center-(0,-.008,.004))
    result = np.asarray(frontal.convert("RGBA")).copy()
    wink_out = result.copy()
    seen = np.zeros((SIZE,SIZE),bool)
    source_count=side_count=0
    scale=1080/1.69
    for row in range(0,SIZE,64):
        t=result[row:row+64]; w=wink_out[row:row+64]; g=pos[row:row+64]
        ok=np.isfinite(g[...,0])&(t[...,3]>0)
        src=(g[ok]-center)/.97+np.array((.0022,1.4356,.0146))
        x,y,z=src.T
        yaw=np.abs(np.arctan2(x-.0012,z-.006))
        # Front camera at +Z, side frame faces right (camera at -X). Native x/y are in
        # PIL row coordinates, and are kept in the same authored orthographic scale.
        px=407+x*scale
        py=640-(y-.845)*scale
        # The registered front/side rows agree at the scalp and ear. The raw scan's
        # profile nose sticks out by ~4 pixels: align the center not the body width.
        side_x = 952.0+(z-.0146)*scale*.97+9.20
        col_front, visible_front=direct.read(px,py)
        old=t[ok,:3].astype(np.float32)
        # The cheek planes seen from the front should reproduce the original, not
        # borrow the other vista's brows/irises. Fade across the hair-covered side.
        front_weight=visible_front*(1-ramp(1.015,1.30,yaw))*(1-ramp(258,271,py))
        front_weight*=ramp(165,172,py)
        face_color=mix(old,col_front,front_weight)
        source_count+=int(np.count_nonzero(front_weight>.9))
        col_profile, visible_side=profile.read(side_x,py)
        r,g_,b=col_profile.T
        side_skin=ramp(14,35,r-b)*ramp(73,116,g_)*ramp(8,21,r-g_)
        correct_side=(.70+.24*(x<0))
        # Preserve front and its boundary hairs. Project clean skin seen in the
        # actual profile onto the ear/temple/jaw only, not the profile's duplicate eye.
        side_only=ramp(1.013,1.46,yaw)*(1-ramp(1.71,2.24,yaw))
        side_only*=ramp(187,199,py)*(1-ramp(248,264,py))
        side_only*= (1-ramp(985,1000,side_x)) +(ramp(211,222,py)*ramp(998,1005,side_x))*(1-ramp(1009,1018,side_x))
        side_weight=np.clip(side_only,0,1)*side_skin*correct_side*visible_side*(1-front_weight)
        side_count+=int(np.count_nonzero(side_weight>.22))
        # Negative space and attached scan fragments can expose a white albedo stripe
        # below either ear. Clean out background spill without changing existing alpha
        # cutouts or the pale reflections inside an eye.
        surround=(1-ramp(10,44,np.ptp(old,axis=1)))*ramp(194,239,old.min(axis=1))
        outside_skin=ramp(.79,1.16,yaw)*(1-ramp(247,267,py))*ramp(211,224,py)
        # Color match using skin from the same profile, behind the strand; if the
        # source ray falls on the backdrop, use low-chroma filtered existing skin.
        cheek_spill=surround*outside_skin
        cheek=(np.array((206,151,132))[None,:]*np.ones_like(old))
        match=mix(cheek,col_profile,side_skin*visible_side)
        face_color=mix(face_color,match,cheek_spill*.92*(1-front_weight))
        face_color=mix(face_color,col_profile,side_weight)
        # Only the pale, achromatic slivers on the two lower locks contain
        # the source backdrop. Keep face skin and the profile ear intact.
        moved_spill=(1-ramp(11,35,np.ptp(face_color,axis=1)))*ramp(146,208,face_color.min(axis=1))
        lock_zone=ramp(34.5,39.5,abs(px-407.))*(1-ramp(57,65,abs(px-407.)))
        lock_zone*=ramp(206,215,py)*(1-ramp(251,263,py))*(1-ramp(1.23,1.62,yaw))
        left=348.6+.19*(py-205)
        right=453.4-.18*(py-205)
        strand,_=direct.read(np.where(x<0,left,right),py)
        strand=np.minimum(strand,(42,42,48))
        face_color=mix(face_color,strand,np.clip(moved_spill*lock_zone,0,1))
        # Keep the eye and lip contrast and original color in the primary facial plane.
        t[ok,:3]=bytes8(face_color)
        w[ok,:3]=bytes8(wink_from_front(direct,px,py,face_color,front_weight))
        seen[row:row+64][ok] = True
    # Share all color data except the eyelid. Retain the independently authored original alpha.
    wink_out[...,3]=np.asarray(wink.getchannel("A"))
    if not np.array_equal(result[...,3],wink_out[...,3]):
        raise ValueError("this original asset must have identical neutral/wink alpha")
    for val in (result,wink_out):
        pad_new_face(val[:,:,:3],seen.copy())
    if min(source_count,side_count)<4300:
        raise ValueError("source views did not cover the expected frontal/side UV regions")
    print(f"frontal source texels (weight > .90): {source_count:,}; profile source texels (weight > .22): {side_count:,}")
    return Image.fromarray(result),Image.fromarray(wink_out)


def run(src, dst, front=None, turntable=None):
    if src.resolve()==dst.resolve():
        raise ValueError("use a separate output so the original projection can be recovered")
    asset=Asset(src)
    if asset.g["asset"].get("extras",{}).get("xiaomeiColorFinish"):
        raise ValueError("already color-finished; run from the original bind-pose asset")
    # World-space print/stripe registration must match the original 1.16.22 bind mesh, not a
    # second/final sculpt. A changed face UV or shaped garment produces plausible but incorrect paint.
    geometry_stamp=hashlib.sha256()
    for prefix in ("Body_Skin","Body_Skin_Face","Outfit_Courier_Clothes"):
        for arr in asset.primitive(prefix)[:3]:  # POSITION, NORMAL, TEXCOORD_0, in fixed order
            geometry_stamp.update(arr.tobytes())
    if geometry_stamp.hexdigest()!="dc455360c40ef9ceffbf77b123d202e07f48a86789023acb0fd751e1abbb2fd4":
        raise ValueError("expected original 1.16.22 bind geometry; finish colors BEFORE sculpting")
    reference=Image.open(front) if front else None
    if reference and (reference.width!=reference.height or reference.width<1280 or 'A' not in reference.getbands()):
        raise ValueError("--front requires the registered square RGBA view from prepare-xiaomei-views.py (1280px or more)")
    master=Image.open(turntable) if turntable else None
    if master and master.size != (1920,1280):
        raise ValueError("--turntable needs the original three-view sheet at 1920x1280")
    maps=coverage(asset.primitive("Outfit_Courier_Clothes")); expand(maps)
    logo=wordmark()
    for name in BASES:
        asset.write(name,garment(asset.read(name),maps,logo))
    del maps
    asset.write(BODY,body(asset.read(BODY)))
    asset.write(HAIR,black_hair(asset.read(HAIR)))
    if master:
        baked=project_turntable(asset,face(asset.read(FACES[0])),asset.read(FACES[1]),master)
        for name,im in zip(FACES,baked):
            asset.write(name,im)
    else:
        if reference:
            maps=coverage(asset.primitive("Body_Skin_Face"))
        for name in FACES:
            im=asset.read(name)
            if reference:
                im=project_front(asset,im,maps,reference,name==FACES[1])
            asset.write(name,face(im))
    description="existing-2k-frontal-bake"
    if front:
        description="supplied-calibrated-frontal-view"
    if master:
        description="supplied-turntable-front-and-profile"
    asset.g["asset"].setdefault("extras",{})["xiaomeiColorFinish"]={
      "revision":3 if master else 1,"source":description}
    asset.finish(dst)
    print(f"{dst}: {dst.stat().st_size:,} bytes; face source: {asset.g['asset']['extras']['xiaomeiColorFinish']['source']}")


if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input",type=Path)
    parser.add_argument("output",type=Path)
    reference=parser.add_mutually_exclusive_group()
    reference.add_argument("--turntable",type=Path,help="original 1920x1280 FRONT/SIDE/BACK sheet (kept outside Git)")
    reference.add_argument("--front",type=Path,help="calibrated original front view from the turntable (optional)")
    a=parser.parse_args()
    run(a.input,a.output,a.front,a.turntable)
