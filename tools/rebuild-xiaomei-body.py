"""Fit Xiaomei's scanned face and hair to a production-weighted HumanForge body.

blender -b --python tools/rebuild-xiaomei-body.py -- portrait.blend donor.glb views output
"""
import importlib.util
from pathlib import Path
import sys

import bpy
import bmesh
import numpy as np
from mathutils import Matrix, Vector

spec = importlib.util.spec_from_file_location("build_xiaomei", Path(__file__).with_name("build-xiaomei.py"))
pipeline = importlib.util.module_from_spec(spec)
spec.loader.exec_module(pipeline)
prefix = "mixamorig:"


def points_and_weights(obj, transform, allowed=None):
    points, weights = [], []
    for vertex in obj.data.vertices:
        points.append(transform @ vertex.co)
        pairs = [(obj.vertex_groups[group.group].name, group.weight) for group in vertex.groups
                 if group.weight > .00005 and (allowed is None or obj.vertex_groups[group.group].name in allowed)]
        total = sum(weight for _, weight in pairs)
        weights.append([(name, weight / total) for name, weight in pairs] if total else [(prefix+"Head", 1.)])
    return points, weights


def limit_flex_to_joints(points, weights, rig):
    segments = {}
    for side in ("Left", "Right"):
        for start, end, width in (("Arm", "ForeArm", .082), ("ForeArm", "Hand", .065),
                                  ("UpLeg", "Leg", .092), ("Leg", "Foot", .065)):
            name = prefix+side+start
            head = rig.data.bones[name].head_local.copy()
            axis = rig.data.bones[prefix+side+end].head_local - head
            length = axis.length
            assert length > 2 * width
            segments[name] = head, axis.normalized(), length, width

    rigid = {name: 0 for name in segments}
    for index, point in enumerate(points):
        pairs = weights[index]
        if not pairs:
            continue
        primary, influence = max(pairs, key=lambda pair: pair[1])
        if primary not in segments or influence < .47:
            continue
        head, axis, length, width = segments[primary]
        along = (point-head).dot(axis)
        # Leave the joint creases soft. The middle of each limb follows its
        # single bone and cannot flex with the rotation of the next bone.
        blend = min(1., max(0., (min(along, length-along)-width*.52)/(width*.48)))
        blend = blend*blend*(3-2*blend)
        if blend == 1.:
            weights[index] = [(primary, 1.)]
            rigid[primary] += 1
        elif blend > 0.:
            weights[index] = [(name, amount*(1-blend)+(blend if name == primary else 0.))
                              for name, amount in pairs]
    print("Single-joint limb centers", rigid, flush=True)
    assert min(rigid.values()) > 20, "Some limb centers did not retain a rigid shaft"


def clothing_region(center, shoulder_width):
    x, y, z = center
    if z > .70 and abs(x) > .238:
        return "skin"
    if z < .625:
        return "sock"
    if z < .99:
        return "denim" if z > .802 else "skin"
    # Keep the straps inside the armhole and the scoop lower at the front.
    if z > 1.112 and abs(x) < shoulder_width and z < 1.40:
        neckline = 1.325 if y < -.06 else 1.370
        if z < neckline or abs(x) > .071:
            return "top"
    return "skin"


def leg_proportions(point):
    # Lengthen from the ground towards the pelvis, then ease back to the
    # original rib cage height. Identical offsets on mesh and bind skeleton
    # preserve the fit at the knees, hips, shoes and shoulder line.
    z = point.z
    t = min(1., max(0., z/.86))
    recover = min(1., max(0., (1.245-z)/.385))
    point.z += .034*t*recover*recover*(3.-2.*recover)
    return point


def build(portrait, donor, views, folder):
    bpy.ops.wm.open_mainfile(filepath=str(portrait), load_ui=False)
    folder.mkdir(parents=True, exist_ok=True)
    old = set(bpy.context.scene.objects)
    old_rig = next(obj for obj in old if obj.type == "ARMATURE")
    old_rig.data.pose_position = "REST"
    old_head = old_rig.data.bones[prefix+"Head"].head_local
    source_face = bpy.data.objects["Body_Skin"]
    source_face.name = "Scanned face"
    for name in ("Outfit_Courier", "Outfit_Aurora", "Outfit_Nova"):
        bpy.data.objects[name].name = "Scanned "+name
    photos = pipeline.source_views(views)
    imported = pipeline.import_glb(donor)
    rig = next(obj for obj in imported if obj.type == "ARMATURE")
    rig.name = "XiaomeiRig"
    body = next(obj for obj in imported if obj.type == "MESH" and obj.name.startswith("Mesh"))
    boot = next(obj for obj in imported if obj.type == "MESH" and obj.name.startswith("clothes-shoes"))
    for obj in list(imported - {rig, body, boot}):
        bpy.data.objects.remove(obj, do_unlink=True)
    # Move a uniformly proportioned, fully rigged donor to the in-game scale.
    scale = 1.10
    resize = Matrix.Scale(scale, 4)
    rig.data.transform(resize)
    for obj in (body, boot):
        obj.data.transform(resize @ obj.matrix_world)
        obj.matrix_world = Matrix.Identity(4)
        for vertex in obj.data.vertices:
            vertex.co = leg_proportions(vertex.co)
    bpy.context.view_layer.objects.active = rig
    bpy.ops.object.mode_set(mode="EDIT")
    fit_joints = [(joint, leg_proportions(joint.head.copy()), leg_proportions(joint.tail.copy()))
                  for joint in rig.data.edit_bones]
    for joint, head, tail in fit_joints:
        joint.head, joint.tail = head, tail
    bpy.ops.object.mode_set(mode="OBJECT")
    head = rig.data.bones[prefix+"Head"].head_local
    fit = (Matrix.Translation(head + Vector((0, -.004, -.008))) @ Matrix.Scale(.97, 4)
           @ Matrix.Translation(-old_head))
    neck_cut = head.z - .032
    old_neck_cut = (fit.inverted() @ Vector((0, 0, neck_cut))).z
    mask = [p.index for p in source_face.data.polygons if p.center.z >= old_neck_cut]
    face_points, face_weights = points_and_weights(source_face, fit, set(rig.data.bones.keys()))
    pipeline.extract("Body_Skin_Face", mask, source_face, face_points, face_weights, rig,
                     source_face.data.materials[0])

    for side in ("L", "R"):
        chain = [old_rig.data.bones[f"HairTail_{side}_{i}"] for i in range(3)]
        source_hair = bpy.data.objects["HairTail_"+side]
        source_hair.name = "Scanned tail "+side
        offset = Matrix.Translation(Vector((0, .026, 0))) @ fit
        bpy.context.view_layer.objects.active = rig
        bpy.ops.object.mode_set(mode="EDIT")
        parent = rig.data.edit_bones[prefix+"Head"]
        for bone in chain:
            joint = rig.data.edit_bones.new(bone.name)
            joint.head, joint.tail = offset @ bone.head_local, offset @ bone.tail_local
            joint.parent = parent
            parent = joint
        bpy.ops.object.mode_set(mode="OBJECT")
        # Drop small disconnected projections of clothing and neckline.
        adjacency = [[] for _ in source_hair.data.vertices]
        for edge in source_hair.data.edges:
            a, b = edge.vertices
            adjacency[a].append(b)
            adjacency[b].append(a)
        unused = set(range(len(adjacency)))
        components = []
        while unused:
            pending = [unused.pop()]
            group = set(pending)
            while pending:
                for vertex in adjacency[pending.pop()]:
                    if vertex in unused:
                        unused.remove(vertex)
                        group.add(vertex)
                        pending.append(vertex)
            components.append(group)
        main = max(components, key=len)
        hair_faces = [p.index for p in source_hair.data.polygons if all(i in main for i in p.vertices)]
        coords, weights = points_and_weights(source_hair, offset)
        pipeline.extract("HairTail_"+side, hair_faces, source_hair, coords, weights, rig,
                         source_hair.data.materials[0])
    scalp = bpy.data.objects["Hair_Scalp"]
    scalp.name = "Scanned scalp"
    coords, weights = points_and_weights(scalp, fit)
    pipeline.extract("Hair_Scalp", range(len(scalp.data.polygons)), scalp, coords, weights, rig, scalp.data.materials[0])

    # Cut the existing topology at the garment hems. BMesh interpolates the
    # donor's UVs and deform weights at each cut, so skin and cloth share edges.
    mesh = bmesh.new()
    mesh.from_mesh(body.data)
    for height in (.625, .802, .99, 1.112, 1.325, 1.370, 1.40, neck_cut):
        bmesh.ops.bisect_plane(mesh, geom=[*mesh.verts, *mesh.edges, *mesh.faces],
                             dist=.0001, plane_co=(0, 0, height), plane_no=(0, 0, 1))
    mesh.to_mesh(body.data)
    mesh.free()
    body.data.update()
    # Paint each garment in the donor UV layout. The front artwork supplies
    # the CUSP wordmark and seams, with continuous cloth colors around the sides.
    shoulder = abs(rig.data.bones[prefix+"LeftArm"].head_local.x) * .89
    regions = [clothing_region(poly.center, shoulder) for poly in body.data.polygons]
    def paint(samples, normals, index):
        x, y, z = samples.T
        photo = pipeline.project(samples, normals, photos)
        zone = regions[index]
        weave = np.sin(x * 370.) * np.sin(z * 420.)
        if zone == "skin":
            tone = np.array([.89, .725, .633])
            detail = np.clip(photo, tone-.12, tone+.10)
            return tone*.82+detail*.18
        if zone == "top":
            ink = np.array([.041, .046, .057])+weave[:,None]*.005
            # Limit the projection to the logo, excluding hair and bare arms.
            mask = (np.abs(x) < .061) & (z > 1.239) & (z < 1.278) & (normals[:,1] < -.56)
            ink[mask] = np.maximum(ink[mask], photo[mask] * .72)
            return ink
        if zone == "denim":
            tone = np.array([.105, .184, .280])
            detail = np.clip(photo, tone-.042, tone+.085)
            return tone*.57+detail*.43+weave[:,None]*.017
        stripe = ((z-.213) % .058 < .028) & (z < .605)
        return np.where(stripe[:,None], (.78,.75,.72), (.035,.041,.049))+weave[:,None]*.009

    rgb = pipeline.bake_projection(body, photos, folder, paint)
    skin, _, outfits = pipeline.material_sets(rgb, folder)
    coords, weights = points_and_weights(body, Matrix.Identity(4))
    limit_flex_to_joints(coords, weights, rig)
    skin_faces = [p.index for p in body.data.polygons if p.center.z < neck_cut and regions[p.index] == "skin"]
    fabric_faces = [p.index for p in body.data.polygons if p.center.z < neck_cut and regions[p.index] != "skin"]
    pipeline.extract("Body_Skin", skin_faces, body, coords, weights, rig, skin)
    shoe_map = pipeline.pixel_texture("Xiaomei-BootLeather", np.full((1024,1024,3),(.033,.036,.045)), folder, "JPEG")
    shoe_material = pipeline.build_material("Xiaomei Boot Leather", shoe_map, next(link.from_node.image for link in skin.node_tree.links if link.to_socket.name == "Roughness"), None)
    coords_boot, weights_boot = points_and_weights(boot, Matrix.Identity(4))
    pipeline.extract("Boots", range(len(boot.data.polygons)), boot, coords_boot, weights_boot, rig, shoe_material)
    for label, material in zip(("Outfit_Courier", "Outfit_Aurora", "Outfit_Nova"), outfits):
        group = bpy.data.objects.new(label, None)
        bpy.context.collection.objects.link(group)
        group.parent = rig
        pipeline.extract(label+"_Clothes", fabric_faces, body, coords, weights, rig, material, group)
    for obj in old | {body, boot}:
        if obj.name in bpy.data.objects:
            bpy.data.objects.remove(obj, do_unlink=True)
    bpy.ops.file.pack_all()
    bpy.ops.wm.save_as_mainfile(filepath=str(folder / "xiaomei.blend"))


args = [Path(value).resolve() for value in sys.argv[sys.argv.index("--")+1:]]
build(*args)
