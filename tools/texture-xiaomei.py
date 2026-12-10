"""Rebake Xiaomei's base color images and face UVs in an existing runner GLB.

blender -b --python-exit-code 1 --python tools/texture-xiaomei.py -- base.glb views/front.png output.glb scratch
"""
import json
from pathlib import Path
import struct
import sys

import bpy
import numpy as np

SIZE = 2048
TYPES = {5121: np.dtype("u1"), 5123: np.dtype("<u2"), 5125: np.dtype("<u4"), 5126: np.dtype("<f4")}
WIDTHS = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4}
CUSP = (
    ("01110", "10001", "10000", "10000", "10000", "10001", "01110"),
    ("10001", "10001", "10001", "10001", "10001", "10001", "01110"),
    ("01111", "10000", "10000", "01110", "00001", "00001", "11110"),
    ("11110", "10001", "10001", "11110", "10000", "10000", "10000"),
)
LOGO = np.array([[int(value) for value in "0".join(letter[y] for letter in CUSP)] for y in range(7)])


def read_image(path):
    im = bpy.data.images.load(str(path), check_existing=False)
    width, height = im.size
    rgb = np.empty(width * height * 4, np.float32)
    im.pixels.foreach_get(rgb)
    bpy.data.images.remove(im)
    return rgb.reshape(height, width, 4)


def save_image(path, rgb):
    im = bpy.data.images.new(path.stem, SIZE, SIZE, alpha=rgb.shape[2]==4)
    im.colorspace_settings.name = "sRGB"
    data = np.ones((SIZE, SIZE, 4), np.float32)
    data[:, :, :rgb.shape[2]] = np.clip(rgb, 0., 1.)
    im.pixels.foreach_set(data.reshape(-1))
    im.filepath_raw = str(path)
    im.file_format = "PNG" if path.suffix == ".png" else "JPEG"
    im.save()
    bpy.data.images.remove(im)
    return path.read_bytes()


def smooth(low, high, value):
    t = np.clip((value-low)/(high-low), 0, 1)
    return t*t*(3-2*t)


def pad(rgb, filled):
    # Bleed into unused texels so linear and mip filtering do not reveal
    # dark gaps at a UV seam. Extend each island without wrapping the atlas.
    for _ in range(10):
        for axis, offset in ((0, 1), (0, -1), (1, 1), (1, -1)):
            valid = np.roll(filled, offset, axis=axis) & ~filled
            if axis == 0:
                valid[0 if offset == 1 else -1, :] = False
            else:
                valid[:, 0 if offset == 1 else -1] = False
            rgb[valid] = np.roll(rgb, offset, axis=axis)[valid]
            filled[valid] = True


def rasterize(geometry, image, filled, painter):
    positions, normals, uv, indices = geometry
    for tri in indices:
        uvs = uv[tri] * (SIZE-1)
        if np.ptp(uvs[:, 0]) > SIZE*.72:
            continue
        lo = np.maximum(0, np.floor(uvs.min(axis=0)).astype(int))
        hi = np.minimum(SIZE-1, np.ceil(uvs.max(axis=0)).astype(int))
        if (lo > hi).any():
            continue
        yy, xx = np.mgrid[lo[1]:hi[1]+1, lo[0]:hi[0]+1]
        a, b = uvs[1:]-uvs[0]
        area = a[0]*b[1]-a[1]*b[0]
        if abs(area) < .00001:
            continue
        dx, dy = xx-uvs[0, 0], yy-uvs[0, 1]
        u = (dx*b[1]-dy*b[0])/area
        v = (a[0]*dy-a[1]*dx)/area
        inside = (u>=-.006) & (v>=-.006) & (u+v<=1.006)
        if not inside.any():
            continue
        row, col = yy[inside], xx[inside]
        weights = np.stack([1-u[inside]-v[inside], u[inside], v[inside]], axis=1)
        coords = weights@positions[tri]
        direction = weights@normals[tri]
        image[row, col] = painter(coords, direction, positions[tri].mean(axis=0))
        filled[row, col] = True


def skin_color(points, normals):
    x, y, z = points.T
    warmth = np.maximum(np.exp(-((y-.48)/.12)**2)*.11, np.exp(-((abs(x)-.35)/.11)**2)*.10)
    skin = np.tile((.92,.757,.657), (len(points), 1))
    skin += warmth[:, None] * np.array((.018,-.066,-.055))
    skin += .018 * np.clip(normals[:, 2], -.7, .7)[:, None]
    abdomen = smooth(1.002,1.021,y)*(1-smooth(1.088,1.111,y))*smooth(.40,.78,normals[:,2])
    line_x = .038+.019*(y-1.05)
    lines = np.exp(-((np.abs(x)-line_x)/.0078)**2)
    light = np.exp(-((np.abs(x)-line_x-.007)/.0065)**2)
    skin += (abdomen*(-lines*.087+light*.033))[:,None]*np.array((.79,.94,1.0))
    return skin


def shirt(points, normals):
    x,y,z = points.T
    forward = smooth(-.22,.65,normals[:,2])
    opening = 1.366-.057*forward+.061*smooth(.033,.127,np.abs(x))
    edge = .149+.022*(1-smooth(1.25,1.385,y))
    return ((1-smooth(opening-.0015,opening+.0015,y)) *
            (1-smooth(edge-.0015,edge+.0015,np.abs(x))) *
            smooth(1.113,1.116,y))


def material_skin(points, normals, _center):
    skin = skin_color(points,normals)
    top = shirt(points,normals)[:,None]
    return skin*(1-top)+top*np.array((.009,.010,.014))


def material_cloth(points, normals, center, front, back):
    x, y, z = points.T
    thread = np.sin(x*820)*np.sin(y*910)
    if center[1] < .625:
        phase = ((y-.225)/.058) % 1.
        stripe = smooth(.025,.061,phase)*(1-smooth(.501,.548,phase))
        stripe *= 1-smooth(.599,.604,y)
        return np.array((.013,.014,.017))+stripe[:,None]*np.array((.907,.899,.880))+thread[:,None]*.005
    if center[1] < .99:
        waist = np.exp(-((y-.972)/.006)**2)
        hem = np.exp(-((y-.814)/.004)**2)
        view = normals[:,2]
        fly = np.exp(-(x/.0018)**2)*smooth(.822,.876,y)*(1-smooth(.965,.982,y))*smooth(.56,.82,view)
        color = np.array((.049,.181,.337))+(waist*.035+hem*.052+fly*.043+thread*.011)[:,None]*np.array((.79,1,1.17))
        # Align the reference denim waist and hems to the fitted geometry.
        # Preserve its pockets, fly and belt loops without sampling nearby skin.
        photo_y = .5+(np.interp(y,(.802,.99),(.814,1.007))-.845)*.49926
        for photo,side in ((front,1),(back,-1)):
            sample = bilinear(photo,.5+side*x*.454,photo_y)
            r,g,b = sample[:,:3].T
            blue = smooth(.018,.080,b-r)*smooth(.004,.027,b-g)
            amount = blue*smooth(.35,.79,view*side)*sample[:,3]*.87
            reference = np.clip((sample[:,:3]-.34)*.89+(.235,.319,.417),.025,.78)
            color = color*(1-amount[:,None])+reference*amount[:,None]
        return color
    ink = np.array((.009,.010,.014))+thread[:,None]*.003
    col = np.floor((x+.040)/.080*LOGO.shape[1]).astype(int)
    row = np.floor((1.268-y)/.019*7).astype(int)
    in_logo = (col>=0)&(col<LOGO.shape[1])&(row>=0)&(row<7)&(normals[:,2]>.42)
    logo = np.zeros(len(points), dtype=bool)
    logo[in_logo] = LOGO[row[in_logo],col[in_logo]] > 0
    ink[logo] = (.90,.88,.84)
    top = shirt(points,normals)[:,None]
    return skin_color(points,normals)*(1-top)+ink*top


def bilinear(image, u, v):
    height, width = image.shape[:2]
    x = np.clip(u*(width-1), 0, width-1.0001)
    y = np.clip(v*(height-1), 0, height-1.0001)
    ix, iy = x.astype(int), y.astype(int)
    fx, fy = (x-ix)[:,None], (y-iy)[:,None]
    return ((image[iy,ix] * (1-fx) + image[iy,ix+1] * fx) * (1-fy) +
            (image[iy+1,ix] * (1-fx) + image[iy+1,ix+1] * fx) * fy)


def material_boot(points, normals, _center):
    x,y,z = points.T
    center = np.abs(x)-.153
    leather = np.tile((.013,.014,.018),(len(points),1))
    front = smooth(.28,.78,normals[:,2])*(1-smooth(.022,.038,np.abs(center)))
    in_laces = front*smooth(.082,.097,y)*(1-smooth(.205,.22,y))
    row = ((y-np.abs(center)*.38)*165.)%1.
    laces = (1-smooth(.12,.26,np.abs(row-.5)))*in_laces
    sole = (1-smooth(.018,.030,y))*np.sin(x*760.+z*470.)**2
    leather += (laces*.076+sole*.022)[:,None]*np.array((.86,.88,.95))
    return leather


def enlarge(image):
    old = image.shape[0]
    coords = np.linspace(0,old-1,SIZE)
    left = np.minimum(np.floor(coords).astype(int),old-2)
    weight = coords-left
    horizontal = image[:,left]*(1-weight)+image[:,left+1]*weight
    return horizontal[left,:]*(1-weight[:,None])+horizontal[left+1,:]*weight[:,None]


def face_painter(photo, target_head, wink=False):
    # Recover source-space coordinates from the uniform fit used to attach
    # the original Pixal portrait to the HumanForge rig.
    original_head = np.array((.0022,1.4356,.0146))
    center = target_head + np.array((0.,-.008,.004))
    scale = (1080/1280)/1.69
    def paint(points, normals, _center):
        original = (points-center)/.97+original_head
        x, y, z = original.T
        u,v = .5+x*scale, .5+(y-.845)*scale
        projected = bilinear(photo,u,v)
        # Concentrate the extra contrast around eyebrows, lashes and lips.
        eyes = np.exp(-((y-1.534)/.038)**4)*smooth(.008,.028,np.abs(x))
        lips = np.exp(-((y-1.452)/.018)**4-(x/.039)**4)
        nearby = (bilinear(photo,u+.00155,v)[:,:3]+bilinear(photo,u-.00155,v)[:,:3]+
                  bilinear(photo,u,v+.00155)[:,:3]+bilinear(photo,u,v-.00155)[:,:3])*.25
        projected[:,:3] += (projected[:,:3]-nearby)*(.32+.92*np.maximum(eyes,lips))[:,None]
        # The front original supplies the features directly. Blend only
        # outside the front of the head for ears, side planes and neckline.
        forward = z-.006
        angle = np.abs(np.arctan2(x, forward))
        mask = (1-smooth(.82,1.39,angle)) * smooth(.42,.85,projected[:,3])
        mask *= smooth(1.385,1.447,y)
        base = np.tile((.907,.735,.643), (len(points),1))
        ear = smooth(.062,.104,abs(x))*smooth(1.450,1.485,y)*(1-smooth(1.54,1.58,y))
        blush = np.exp(-((abs(x)-.040)/.017)**2-((y-1.489)/.023)**2)
        nose = np.exp(-(x/.020)**2-((y-1.491)/.019)**2)
        base += (ear*.21+blush*.17)[:,None]*np.array((.060,-.095,-.071))
        photo_color = np.clip((projected[:,:3]-.48)*1.075+.492,0,1)
        photo_color += (blush*.20+nose*.08)[:,None]*np.array((.060,-.078,-.043))
        if wink:
            eye = (x+.047)/.029
            lid = 1.531+.007*(1-eye*eye)-.002*eye
            eyelid = (1-smooth(.77,1.17,np.abs(eye)))*(1-smooth(.012,.020,np.abs(y-1.533)))
            reference = bilinear(photo,.5+x*scale,.5+(np.full_like(y,1.505)-.845)*scale)[:,:3]
            closed = reference*np.array((1.02,.962,.948))
            lash = (1-smooth(.70,1.0,np.abs(eye)))*(1-smooth(.0008,.0038,np.abs(y-lid)))
            closed = closed*(1-lash[:,None])+lash[:,None]*np.array((.068,.036,.036))
            photo_color = photo_color*(1-eyelid[:,None])+closed*eyelid[:,None]
        rgb = base*(1-mask[:,None])+photo_color*mask[:,None]
        temple = smooth(.078,.105,abs(x))*smooth(.89,1.19,angle)
        ear_opening = smooth(1.46,1.485,y)*(1-smooth(1.527,1.557,y))
        fringe = temple*(1-ear_opening*.88)
        return rgb*(1-fringe[:,None])+np.array((.009,.009,.013))*fringe[:,None]
    return paint


def active_face_triangles(positions, triangles, center):
    # The scan includes small disconnected flakes beside the cheeks. Mask
    # those flakes in the face atlas instead of editing the underlying mesh.
    _, unique = np.unique(np.round(positions*10000).astype(int), axis=0, return_inverse=True)
    adjacency = [set() for _ in range(unique.max()+1)]
    for face in unique[triangles]:
        for vertex in face:
            adjacency[vertex].update(face)
    groups = np.full(len(adjacency), -1)
    sizes = []
    for vertex, group in enumerate(groups):
        if group >= 0:
            continue
        queue = [vertex]
        groups[vertex] = len(sizes)
        for member in queue:
            for neighbor in adjacency[member]:
                if groups[neighbor] < 0:
                    groups[neighbor] = len(sizes)
                    queue.append(neighbor)
        sizes.append(len(queue))
    face_groups = groups[unique[triangles[:,0]]]
    head = face_groups == np.argmax(sizes)
    features = (np.max(np.abs(positions[triangles,0]-center[0]),axis=1)<.086) & (positions[triangles,2].mean(axis=1)>center[2]+.018)
    return triangles[head|features]


def main(source, front, output, scratch):
    scratch.mkdir(parents=True, exist_ok=True)
    packed = source.read_bytes()
    offset, = struct.unpack_from("<I", packed, 12)
    end = 20+offset
    gltf = json.loads(packed[20:end])
    original = packed[end+8:]
    data = bytearray(original)
    photo = read_image(front)
    back = read_image(front.with_name("back.png"))

    def array(index):
        a = gltf["accessors"][index]
        view = gltf["bufferViews"][a["bufferView"]]
        dtype = TYPES[a["componentType"]]
        width = WIDTHS[a["type"]]
        start = view.get("byteOffset",0)+a.get("byteOffset",0)
        stride = view.get("byteStride", width*dtype.itemsize)
        return np.ndarray((a["count"],width), dtype, buffer=data, offset=start, strides=(stride,dtype.itemsize))

    def primitive(node):
        item = next(value for value in gltf["nodes"] if value["name"].startswith(node) and "mesh" in value)
        return gltf["meshes"][item["mesh"]]["primitives"][0]

    def geometry(obj):
        attrs = obj["attributes"]
        return (array(attrs["POSITION"]).copy(), array(attrs["NORMAL"]).copy(),
                array(attrs["TEXCOORD_0"]).copy(), array(obj["indices"]).copy().reshape(-1,3))

    def base_image(obj):
        mat = gltf["materials"][obj["material"]]
        texture = mat["pbrMetallicRoughness"]["baseColorTexture"]["index"]
        return gltf["textures"][texture]["source"]

    images = {}
    def replace(index, label, rgb):
        suffix = ".png" if rgb.shape[2]==4 else ".jpg"
        mime = "image/png" if suffix==".png" else "image/jpeg"
        images[index] = (label, mime, save_image(scratch/(label+suffix), rgb))

    body = primitive("Body_Skin")
    courier = primitive("Outfit_Courier_Clothes")
    aurora = primitive("Outfit_Aurora_Clothes")
    nova = primitive("Outfit_Nova_Clothes")
    face = primitive("Body_Skin_Face")
    hair = primitive("Hair_Scalp")
    rgb = np.zeros((SIZE,SIZE,3),np.float32)
    filled = np.zeros((SIZE,SIZE), bool)
    # Garment and body used to share one atlas. At the edges of imported
    # islands the clothing sampler could pull in pale skin at a lower mip.
    # Give skin its own image so those colors never bleed into fabric.
    rasterize(geometry(body), rgb, filled, material_skin)
    pad(rgb, filled)
    skin_index = len(gltf["images"])
    gltf["images"].append({"bufferView": len(gltf["bufferViews"])})
    gltf["bufferViews"].append({"buffer": 0, "byteLength": 0})
    skin_material = gltf["materials"][body["material"]]["pbrMetallicRoughness"]
    old_sampler = gltf["textures"][skin_material["baseColorTexture"]["index"]]["sampler"]
    skin_material["baseColorTexture"]["index"] = len(gltf["textures"])
    gltf["textures"].append({"sampler": old_sampler, "source": skin_index})
    replace(skin_index,"Xiaomei-Skin-Base",rgb[::-1])

    rgb.fill(.011)
    filled.fill(False)
    rasterize(geometry(courier), rgb, filled, lambda points,normals,center: material_cloth(points,normals,center,photo,back))
    pad(rgb, filled)
    for outfit,label,tint in ((courier,"Xiaomei-CUSP",(1,1,1)),
                              (aurora,"Xiaomei-Aurora-Base",(1,1.035,1.055)),
                              (nova,"Xiaomei-Nova-Base",(1.06,1.015,1.04))):
        replace(base_image(outfit),label,(rgb*np.array(tint))[::-1])

    boot = primitive("Boots")
    boot_pixels = np.full_like(rgb, .013)
    boot_filled = np.zeros_like(filled)
    rasterize(geometry(boot),boot_pixels,boot_filled,material_boot)
    pad(boot_pixels,boot_filled)
    replace(base_image(boot),"Xiaomei-BootLeather",boot_pixels[::-1])

    face_geom = geometry(face)
    positions = face_geom[0]
    head = next(i for i,node in enumerate(gltf["nodes"]) if node["name"]=="mixamorig:Head")
    parent = {child:i for i,node in enumerate(gltf["nodes"]) for child in node.get("children",[])}
    def bone_matrix(index):
        node = gltf["nodes"][index]
        x,y,z,w = node.get("rotation",(0,0,0,1))
        transform = np.array([[1-2*y*y-2*z*z,2*x*y-2*z*w,2*x*z+2*y*w,0.],
                              [2*x*y+2*z*w,1-2*x*x-2*z*z,2*y*z-2*x*w,0.],
                              [2*x*z-2*y*w,2*y*z+2*x*w,1-2*x*x-2*y*y,0.],[0,0,0,1.]])
        transform[:3,3] = node.get("translation",(0,0,0))
        return bone_matrix(parent[index])@transform if index in parent else transform
    target_head = bone_matrix(head)[:3,3]
    theta = np.arctan2(positions[:,0]-target_head[0],positions[:,2]-target_head[2])
    low, high = positions[:,1].min()-.007,positions[:,1].max()+.007
    face_uv = np.stack((.5+theta/(2*np.pi),(high-positions[:,1])/(high-low)),axis=1)

    face_triangles = active_face_triangles(positions,face_geom[3],target_head)
    retained = np.zeros(len(positions),dtype=bool)
    retained[face_triangles.reshape(-1)] = True
    face_uv[~retained] = (.005,.005)
    array(face["attributes"]["TEXCOORD_0"])[:] = face_uv
    material = gltf["materials"][face["material"]]
    material.update(alphaMode="MASK",alphaCutoff=.48)
    original_texture = material["pbrMetallicRoughness"]["baseColorTexture"]["index"]
    wink_index = len(gltf["images"])
    gltf["images"].append({"bufferView": len(gltf["bufferViews"])})
    gltf["bufferViews"].append({"buffer": 0, "byteLength": 0})
    gltf["asset"].setdefault("extras",{})["xiaomeiWinkTexture"] = len(gltf["textures"])
    gltf["textures"].append({"sampler":gltf["textures"][original_texture]["sampler"],"source":wink_index})
    for index,label,wink in ((base_image(face),"Xiaomei-Face-2048",False),(wink_index,"Xiaomei-Wink",True)):
        face_pixels = np.full_like(rgb, (.907,.735,.643))
        coverage = np.zeros_like(filled)
        rasterize((positions,face_geom[1],face_uv,face_triangles),face_pixels,coverage,face_painter(photo,target_head,wink))
        alpha = coverage.copy()
        alpha[1:,:] |= coverage[:-1,:]
        alpha[:-1,:] |= coverage[1:,:]
        alpha[:,1:] |= coverage[:,:-1]
        alpha[:,:-1] |= coverage[:,1:]
        pad(face_pixels,coverage)
        replace(index,label,np.dstack((face_pixels,alpha))[::-1])

    index = base_image(hair)
    image = gltf["images"][index]
    view = gltf["bufferViews"][image["bufferView"]]
    start = view.get("byteOffset",0)
    old_hair = scratch/"hair-before.jpg"
    old_hair.write_bytes(original[start:start+view["byteLength"]])
    shade = enlarge(read_image(old_hair)[:,:,:3].mean(axis=2))
    bands = smooth(.031,.080,shade)**2
    black = np.array((.006,.006,.009))+bands[:,:,None]*np.array((.044,.046,.051))
    replace(index,"Xiaomei-BlackHair",black)

    # Repack existing buffer views in their original order. Changed entries
    # are restricted to the face UV accessor and base-color images.
    views = {gltf["images"][i]["bufferView"]: blob for i,(_,_,blob) in images.items()}
    binary = bytearray()
    for index,view in enumerate(gltf["bufferViews"]):
        start = view.get("byteOffset",0)
        chunk = views.get(index,data[start:start+view["byteLength"]])
        view["byteOffset"] = len(binary)
        view["byteLength"] = len(chunk)
        binary.extend(chunk)
        binary.extend(b"\0"*((-len(binary))%4))
    for index,(label,mime,_blob) in images.items():
        gltf["images"][index].update(name=label,mimeType=mime)
    gltf["buffers"][0]["byteLength"] = len(binary)
    description = json.dumps(gltf,ensure_ascii=False,separators=(",",":")).encode("utf8")
    description += b" "*((-len(description))%4)
    output.write_bytes(struct.pack("<4sIII4s",b"glTF",2,28+len(description)+len(binary),len(description),b"JSON")
                       + description + struct.pack("<I4s",len(binary),b"BIN\0") + binary)

main(*(Path(value).resolve() for value in sys.argv[sys.argv.index("--")+1:]))
