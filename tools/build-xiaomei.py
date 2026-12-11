"""Adapt a selected textured Pixal3D reconstruction to Wordrail's animation rig."""
import math
import sys
from pathlib import Path

import bpy
import bmesh
import numpy as np
from mathutils import Matrix, Vector


def import_glb(path):
    before = set(bpy.context.scene.objects)
    bpy.ops.import_scene.gltf(filepath=str(path))
    return set(bpy.context.scene.objects) - before


def generated_mesh(path, facing):
    added = import_glb(path)
    meshes = [obj for obj in added if obj.type == "MESH"]
    bpy.ops.object.select_all(action="DESELECT")
    for obj in meshes:
        obj.select_set(True)
    mesh = max(meshes, key=lambda obj: len(obj.data.polygons))
    bpy.context.view_layer.objects.active = mesh
    if len(meshes) > 1:
        bpy.ops.object.join()
    mesh.data.transform(mesh.matrix_world)
    mesh.parent = None
    mesh.matrix_world = Matrix.Identity(4)
    coords = np.zeros(len(mesh.data.vertices) * 3, dtype=np.float32)
    mesh.data.vertices.foreach_get("co", coords)
    pts = coords.reshape(-1, 3)
    spread = np.ptp(pts, axis=0)
    if spread.argmax() == 1:
        mesh.data.transform(Matrix.Rotation(math.pi / 2, 4, "X"))
    elif spread.argmax() == 0:
        mesh.data.transform(Matrix.Rotation(-math.pi / 2, 4, "Y"))
    mesh.data.transform(Matrix.Rotation(math.radians(facing), 4, "Z"))
    bm = bmesh.new()
    bm.from_mesh(mesh.data)
    bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=.00002)
    bm.to_mesh(mesh.data)
    bm.free()
    mesh.data.remesh_voxel_size = .0036
    mesh.data.remesh_voxel_adaptivity = .1
    bpy.ops.object.voxel_remesh()
    for _ in range(3):
        mesh.data.calc_loop_triangles()
        count=len(mesh.data.loop_triangles)
        print("Decimation input triangles",count,flush=True)
        if count<=28500:
            break
        modifier = mesh.modifiers.new("Preserve silhouette", "DECIMATE")
        modifier.ratio = 28200 / count
        bpy.ops.object.modifier_apply(modifier=modifier.name)
    bm = bmesh.new()
    bm.from_mesh(mesh.data)
    unseen = set(bm.verts)
    components = []
    while unseen:
        start = unseen.pop()
        group = [start]
        for vert in group:
            for edge in vert.link_edges:
                other = edge.other_vert(vert)
                if other in unseen:
                    unseen.remove(other)
                    group.append(other)
        components.append(group)
    main = max(components,key=len)
    ground=min(v.co.z for v in main)
    scraps=[v for component in components if component is not main and
            max(v.co.z for v in component)<ground-.003 for v in component]
    bmesh.ops.delete(bm,geom=scraps,context="VERTS")
    bm.to_mesh(mesh.data)
    bm.free()
    coords=np.zeros(len(mesh.data.vertices)*3,dtype=np.float32)
    pts=coords.reshape(-1,3)
    mesh.data.vertices.foreach_get("co", coords)
    low, high = pts.min(axis=0), pts.max(axis=0)
    center = (high + low) / 2
    center[2] = low[2]
    scale = 1.69 / (high[2] - low[2])
    pts[:] = (pts - center) * scale
    mesh.data.vertices.foreach_set("co", coords)
    mesh.data.update()

    return mesh


def image_pixels(image):
    size = tuple(image.size)
    data = np.empty(size[0] * size[1] * 4, dtype=np.float32)
    image.pixels.foreach_get(data)
    return data.reshape(size[1], size[0], 4)


def weight_pairs(z, joints):
    if z <= joints[0][0]:
        return [(joints[0][1], 1.0)]
    for (low, a), (high, b) in zip(joints, joints[1:]):
        if z <= high:
            t = (z-low)/(high-low)
            t = t*t*(3-2*t)
            return [(a, 1-t), (b, t)]
    return [(joints[-1][1], 1.0)]


def fitted_arm(rig, side, sign, pts):
    zone = pts[(pts[:, 0] * sign > .31) & (pts[:, 2] > 1.16) & (pts[:, 2] < 1.50)]
    if not len(zone):
        raise ValueError("Missing arm in reconstructed T-pose")
    hand_x = np.percentile(zone[:, 0] * sign, 99)
    if hand_x < .49:
        raise ValueError("Reconstructed arm is too short")
    heights = np.median(zone[:, 2])
    lookup = {}
    positions = [Vector((sign*x, float(np.median(zone[:,1])), heights)) for x in
                 (.17, .17+(hand_x-.17)*.45, .17+(hand_x-.17)*.83, hand_x)]
    for i, name in enumerate((side+"Arm",side+"ForeArm",side+"Hand")):
        bone = rig.data.bones["mixamorig:"+name]
        target = bone.matrix_local
        axis = (bone.tail_local-bone.head_local).normalized()
        tdir = (positions[i+1]-positions[i]).normalized()
        rotation = axis.rotation_difference(tdir) @ target.to_quaternion()
        pose = rotation.to_matrix().to_4x4()
        pose.translation = positions[i]
        lookup[name] = target @ pose.inverted()
    return positions, lookup


def weighted_vertices(obj, rig, tail_regions):
    pts = np.zeros(len(obj.data.vertices)*3, dtype=np.float32)
    obj.data.vertices.foreach_get("co", pts)
    pts = pts.reshape(-1,3)
    arms = {side:fitted_arm(rig,side,sign,pts) for side,sign in (("Left",1),("Right",-1))}
    rig_names = set(rig.data.bones.keys())
    weights = []
    output = []
    for v in obj.data.vertices:
        p = v.co.copy()
        x, y, z = p
        side = "Left" if x>=0 else "Right"
        arm, warp = arms[side]
        if v.index in tail_regions:
            pair = [("Head",1)]
        elif abs(x)>.155 and 1.18<z<1.48:
            pair = weight_pairs(abs(x),[(.145,side+"Shoulder"),(.205,side+"Arm"),
                    (abs(arm[1].x)+.045,side+"ForeArm"),(abs(arm[2].x)+.012,side+"Hand")])
            p = sum((warp.get(b,Matrix.Identity(4)) @ v.co * w for b,w in pair), Vector())
        elif z<.86:
            pair = weight_pairs(z,[(.065,side+"Foot"),(.165,side+"Leg"),(.53,side+"UpLeg"),(.86,"Hips")])
        else:
            pair = weight_pairs(z,[(.91,"Hips"),(1.030,"Spine"),(1.14,"Spine1"),
                                    (1.28,"Spine2"),(1.42,"Neck"),(1.46,"Head")])
        weights.append([("mixamorig:"+b,w) for b,w in pair if w>.00005 and "mixamorig:"+b in rig_names])
        output.append(p)
    return output, weights


def group_by_faces(obj, image):
    pixels = image_pixels(image)
    height, width, _ = pixels.shape
    uv = obj.data.uv_layers.active.data
    groups = {"body":[],"outfit":[],"scalp":[],"L":[],"R":[]}
    for poly in obj.data.polygons:
        x,y,z=poly.center
        uv_mean=sum((uv[i].uv for i in poly.loop_indices),Vector((0,0)))/poly.loop_total
        r,g,b,_=pixels[min(height-1,max(0,int(uv_mean.y*height))),min(width-1,max(0,int(uv_mean.x*width)))]
        dark = max(r,g,b)<.31
        blue = b>r*1.31 and b>g*1.06
        in_tail = dark and ((.70<z<1.61 and .108<abs(x)<.27 and y>.022) or
                            (1.42<z<1.65 and .108<abs(x)<.23))
        garment = (z<.565 or (.72<z<1.045 and (blue or z<.87)) or
                   (1.01<z<1.445 and dark and abs(x)<.236))
        region = ("L" if x>0 else "R") if in_tail else "scalp" if z>1.565 or (z>1.49 and y>.03 and dark) else "outfit" if garment else "body"
        groups[region].append(poly.index)
    # Broad dark objects that are far from the upper body must stay with the outfit.
    for name, ids in groups.items():
        print(name,len(ids))
    if any(not groups[r] for r in groups):
        raise ValueError("Could not separate skin, outfit and both tails")
    return groups


def extract(label, faces, raw, points, weights, rig, material, position_parent=None):
    ids = {}
    vertices, polys, assigned, uvs = [],[],[],[]
    uv_layers = raw.data.uv_layers.active.data
    for face in faces:
        poly = raw.data.polygons[face]
        indices = []
        for loop_id in poly.loop_indices:
            old = raw.data.loops[loop_id].vertex_index
            if old not in ids:
                ids[old] = len(vertices)
                vertices.append(points[old])
                assigned.append(weights[old])
            indices.append(ids[old])
            uvs.append(tuple(uv_layers[loop_id].uv))
        polys.append(indices)
    geom = bpy.data.meshes.new(label)
    geom.from_pydata(vertices, [], polys)
    geom.update()
    layer = geom.uv_layers.new(name="UVMap")
    layer.data.foreach_set("uv", np.array(uvs,dtype=np.float32).reshape(-1))
    geom.validate(clean_customdata=False)
    geom.update(calc_edges=True)
    for poly in geom.polygons:
        poly.use_smooth = True
    out = bpy.data.objects.new(label, geom)
    bpy.context.collection.objects.link(out)
    geom.materials.append(material)
    out.parent = position_parent or rig
    groups = {}
    for vertex, pairs in enumerate(assigned):
        for bone, amount in pairs:
            if bone not in groups:
                groups[bone] = out.vertex_groups.new(name=bone)
            groups[bone].add([vertex],amount,"REPLACE")
    out.modifiers.new("Avatar rig","ARMATURE").object = rig
    return out


def source_views(folder):
    return [image_pixels(bpy.data.images.load(str(folder / (view + ".png"))))
            for view in ("front", "side", "back")]


def project(points, normals, photos):
    x, y, z = points.T
    normal_x, normal_y, _ = normals.T
    pos_x = [x, -y, -x]
    directions = [np.maximum(0,-normal_y), np.abs(normal_x), np.maximum(0,normal_y)]
    rgb = np.zeros((len(points),3),dtype=np.float32)
    total = np.zeros(len(points),dtype=np.float32)
    # The reference is centered in a 1280px image with a 1080px standing figure.
    scale = (1080/1280)/1.69
    for photo, px, direction in zip(photos,pos_x,directions):
        height,width,_ = photo.shape
        u=np.clip(((.5+px*scale)*(width-1)).astype(int),0,width-1)
        v=np.clip(((.5+(z-.845)*scale)*(height-1)).astype(int),0,height-1)
        sample=photo[v,u]
        strength=(.18+direction)**4*sample[:,3]
        rgb+=sample[:,:3]*strength[:,None]
        total+=strength
    return np.where(total[:,None]>.0001,rgb / np.maximum(total[:,None],.0001),(.16,.145,.155))


def pixel_texture(name,rgb,folder,fmt="PNG",linear=False):
    height,width,_=rgb.shape
    r=bpy.data.images.new(name,width,height,alpha=False)
    r.colorspace_settings.name="Non-Color" if linear else "sRGB"
    rgba=np.ones((height,width,4),dtype=np.float32)
    rgba[:,:,:3]=rgb
    r.pixels.foreach_set(rgba.reshape(-1))
    r.file_format=fmt
    r.filepath_raw=str(folder / (name+(".jpg" if fmt=="JPEG" else ".png")))
    r.save()
    r.pack()
    return r


def bake_projection(obj, photos, folder, painter=None):
    if not obj.data.uv_layers:
        bpy.context.view_layer.objects.active=obj
        bpy.ops.object.mode_set(mode="EDIT")
        bpy.ops.mesh.select_all(action="SELECT")
        bpy.ops.uv.smart_project(angle_limit=math.radians(70),island_margin=.013)
        bpy.ops.object.mode_set(mode="OBJECT")
    mesh=obj.data
    mesh.calc_loop_triangles()
    size=1024
    rgb=np.zeros((size,size,3),dtype=np.float32)
    filled=np.zeros((size,size),dtype=bool)
    loops=np.empty(len(mesh.loops)*2,dtype=np.float32)
    mesh.uv_layers.active.data.foreach_get("uv",loops)
    loops=loops.reshape(-1,2)*(size-1)
    vectors=np.array([tuple(v.co) for v in mesh.vertices],dtype=np.float32)
    normals=np.array([tuple(v.normal) for v in mesh.vertices],dtype=np.float32)
    for tri in mesh.loop_triangles:
        uv=loops[list(tri.loops)]
        low=np.maximum(0,np.floor(uv.min(axis=0)).astype(int))
        high=np.minimum(size-1,np.ceil(uv.max(axis=0)).astype(int))
        if (high<low).any():continue
        yy,xx=np.mgrid[low[1]:high[1]+1,low[0]:high[0]+1]
        ab=uv[1]-uv[0];ac=uv[2]-uv[0]
        det=ab[0]*ac[1]-ab[1]*ac[0]
        if abs(det)<1e-6:continue
        dx,dy=xx-uv[0,0],yy-uv[0,1]
        b=(dx*ac[1]-dy*ac[0])/det;c=(ab[0]*dy-ab[1]*dx)/det
        a=1-b-c
        valid=(a>=-.002)&(b>=-.002)&(c>=-.002)
        if not valid.any():continue
        factors=np.stack((a[valid],b[valid],c[valid]),axis=1)
        ids=list(tri.vertices)
        points, directions = factors @ vectors[ids], factors @ normals[ids]
        rgb[yy[valid],xx[valid]] = painter(points, directions, tri.polygon_index) if painter else project(points, directions, photos)
        filled[yy[valid],xx[valid]]=True
    for _ in range(5):
        for axis, step in ((0,1),(1,1),(0,-1),(1,-1)):
            available=np.roll(filled,step,axis=axis)&~filled
            rgb[available]=np.roll(rgb,step,axis=axis)[available]
            filled|=available
    return np.clip(rgb,0,1)


def build_material(label, color, rough, fine, glow=None):
    m=bpy.data.materials.new(label)
    m.use_nodes=True
    tree=m.node_tree
    shader=next(node for node in tree.nodes if node.type=="BSDF_PRINCIPLED")
    def link(img,target):
        node=tree.nodes.new("ShaderNodeTexImage")
        node.image=img
        tree.links.new(node.outputs["Color"],target)
        return node
    link(color,shader.inputs["Base Color"])
    link(rough,shader.inputs["Roughness"])
    if fine is not None:
        normal=tree.nodes.new("ShaderNodeNormalMap")
        normal.inputs["Strength"].default_value=.27
        link(fine,normal.inputs["Color"])
        tree.links.new(normal.outputs["Normal"],shader.inputs["Normal"])
    if glow is not None:
        link(glow,shader.inputs["Emission Color"])
        shader.inputs["Emission Strength"].default_value=.56
    return m


def material_sets(rgb, folder):
    y,x=np.mgrid[0:1024,0:1024]
    weave=np.cos(x*math.pi/2)*np.cos(y*math.pi/2)
    fine=np.stack((.5+weave*.019,.5+np.roll(weave,1,axis=0)*.021,np.ones_like(x)*.99),axis=2)
    rough=np.repeat((.69+weave*.025)[:,:,None],3,axis=2)
    fine=pixel_texture("Xiaomei-FabricNormal",fine,folder,linear=True)
    rough=pixel_texture("Xiaomei-Roughness",rough,folder,linear=True)
    keys=[]
    original=pixel_texture("Xiaomei-Original",rgb,folder,"JPEG")
    skin=build_material("Xiaomei Skin",original,rough,None)
    sheen=np.clip(rgb.mean(axis=2),0,.26)*.28+.021
    black=np.stack((sheen*.96,sheen*.93,sheen),axis=2)
    hair_color=pixel_texture("Xiaomei-BlackHair",black,folder,"JPEG")
    hair=build_material("Xiaomei Black Hair",hair_color,rough,None)
    colors=[(original,None)]
    for name, color, interval in (("Aurora",(.21,.88,1.),105),("Nova",(.96,.39,.82),68)):
        edge=np.abs(((x+y*.59 + 11*np.sin(y/46))%interval)-interval*.5)
        stripes=np.clip(1-edge/3.4,0,1)**2
        out=np.clip(rgb*.92+stripes[:,:,None]*np.array(color)*.29,0,1)
        emission=np.stack((stripes*.76,stripes*.76,stripes*.76),axis=2)
        colors.append((pixel_texture("Xiaomei-"+name,out,folder,"JPEG"),
                       pixel_texture("Xiaomei-"+name+"-Emission",emission,folder)))
    for label,(color,glow) in zip(("CUSP","CUSP Aurora","CUSP Nova"),colors):
        keys.append(build_material(label,color,rough,fine,glow))
    return skin,hair,keys


def add_hair_bones(rig, tails):
    bpy.context.view_layer.objects.active=rig
    bpy.ops.object.mode_set(mode="EDIT")
    head=rig.data.edit_bones["mixamorig:Head"]
    for side, obj in tails:
        points=[v.co.copy() for v in obj.data.vertices]
        low,high=min(p.z for p in points),max(p.z for p in points)
        span=high-low
        anchors=[]
        for i in range(4):
            z=high-span*i/3
            nearby=[p for p in points if abs(p.z-z)<span*.12] or [min(points,key=lambda p:abs(p.z-z))]
            m=sum(nearby,Vector())/len(nearby)
            anchors.append(Vector((m.x,m.y,z)))
        parent=head
        for i in range(3):
            joint=rig.data.edit_bones.new(f"HairTail_{side}_{i}")
            joint.head,joint.tail,joint.parent=anchors[i],anchors[i+1],parent
            parent=joint
    bpy.ops.object.mode_set(mode="OBJECT")
    for side, obj in tails:
        obj.vertex_groups.clear()
        names=[obj.vertex_groups.new(name=f"HairTail_{side}_{i}") for i in range(3)]
        highest=max(v.co.z for v in obj.data.vertices)
        span=max(.001,highest-min(v.co.z for v in obj.data.vertices))
        for v in obj.data.vertices:
            w=max(0,min(2,(highest-v.co.z)*3/span-.25))
            i=int(w)
            names[i].add([v.index],1-(w-i),"REPLACE")
            if w>i:
                names[i+1].add([v.index],w-i,"REPLACE")


def build():
    argv=sys.argv[sys.argv.index("--")+1:]
    raw_path,look_path,rig_path,folder=map(Path,argv[:4])
    facing=int(argv[4]) if len(argv)>4 else 0
    folder.mkdir(parents=True, exist_ok=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    raw=generated_mesh(raw_path,facing)
    photos=source_views(look_path)
    rgb=bake_projection(raw,photos,folder)
    skin,hair,outfits=material_sets(rgb,folder)
    base=bpy.data.images.get("Xiaomei-Original")
    meshes_before=set(bpy.context.scene.objects)
    old=import_glb(rig_path)
    rig=next(obj for obj in old if obj.type=="ARMATURE")
    cam_groups=group_by_faces(raw,base)
    tail_indices={v for side in "LR" for fid in cam_groups[side] for v in raw.data.polygons[fid].vertices}
    points,weights=weighted_vertices(raw,rig,tail_indices)
    for obj in old:
        if obj != rig:
            obj.name="MotionSource_"+obj.name
    rig.name="XiaomeiRig"
    extract("Body_Skin",cam_groups["body"],raw,points,weights,rig,skin)
    extract("Hair_Scalp",cam_groups["scalp"],raw,points,weights,rig,hair)
    tails=[]
    for side in "LR":
        tails.append((side,extract("HairTail_"+side,cam_groups[side],raw,points,weights,rig,hair)))
    add_hair_bones(rig,tails)
    for label,mat in zip(("Outfit_Courier","Outfit_Aurora","Outfit_Nova"),outfits):
        group=bpy.data.objects.new(label,None)
        bpy.context.collection.objects.link(group)
        group.parent=rig
        extract(label+"_Clothes",cam_groups["outfit"],raw,points,weights,rig,mat,group)
    for obj in old|meshes_before:
        if obj == rig:
            continue
        if obj.name in bpy.data.objects:
            bpy.data.objects.remove(obj,do_unlink=True)
    bpy.ops.file.pack_all()
    bpy.ops.wm.save_as_mainfile(filepath=str(folder/"xiaomei.blend"))

if __name__ == "__main__":
    build()
