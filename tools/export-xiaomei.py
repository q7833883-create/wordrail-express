"""Prepare, bind and export the avatar from Blender.

blender -b -t 4 --python tools/export-xiaomei.py -- prepare raw.glb xiaomei.blend
blender -b fitted.blend -t 4 --python tools/export-xiaomei.py -- bind bound.blend
blender -b xiaomei.blend -t 4 --python tools/export-xiaomei.py -- export runner.glb
"""
import argparse
from pathlib import Path
import sys

import bpy
from mathutils import Vector


OUTFITS = ("Outfit_Courier", "Outfit_Aurora", "Outfit_Nova")
CLIPS = {"idle", "run", "jump", "land", "slide", "hit"}
MAX_TRIANGLES = 30_000
MAX_BYTES = 8_000_000


def triangles(mesh):
    mesh.calc_loop_triangles()
    return len(mesh.loop_triangles)


def prepare(source, destination):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(source))
    meshes = [obj for obj in bpy.context.scene.objects if obj.type == "MESH"]
    if not meshes:
        raise ValueError(f"No mesh in {source}")
    for obj in meshes:
        if not obj.data.uv_layers:
            raise ValueError(f"No UV map on {obj.name}")
        count = triangles(obj.data)
        if count > MAX_TRIANGLES:
            bpy.context.view_layer.objects.active = obj
            modifier = obj.modifiers.new("Reduce source triangles", "DECIMATE")
            modifier.ratio = MAX_TRIANGLES / count
            bpy.ops.object.modifier_apply(modifier=modifier.name)
        print(f"{obj.name}: {triangles(obj.data)} triangles")
    bpy.ops.file.pack_all()
    bpy.ops.wm.save_as_mainfile(filepath=str(destination))


def avatar_objects():
    objects = bpy.context.scene.objects
    outfits = []
    for name in OUTFITS:
        group = objects.get(name)
        if not group:
            raise ValueError(f"Missing outfit group {name}")
        meshes = [child for child in group.children_recursive if child.type == "MESH"]
        if not meshes:
            raise ValueError(f"Empty outfit {name}")
        outfits.append(meshes)
    outfit_meshes = {obj for meshes in outfits for obj in meshes}
    shared = [obj for obj in objects if obj.type == "MESH" and obj not in outfit_meshes and not obj.hide_render]
    return shared, outfits


def attach_armature(obj, rig):
    if not any(mod.type == "ARMATURE" for mod in obj.modifiers):
        obj.modifiers.new("Avatar rig", "ARMATURE").object = rig


def tail_positions(obj, rig):
    transform = rig.matrix_world.inverted() @ obj.matrix_world
    points = sorted((transform @ vertex.co for vertex in obj.data.vertices), key=lambda point: -point.z)
    span = points[0].z - points[-1].z
    if span < .05:
        raise ValueError(f"{obj.name} has no usable vertical chain")
    anchors = []
    for index in range(4):
        height = points[0].z - span * index / 3
        samples = [point for point in points if abs(point.z - height) < span * .09]
        samples = samples or [min(points, key=lambda point: abs(point.z - height))]
        mean = sum(samples, Vector()) / len(samples)
        anchors.append(Vector((mean.x, mean.y, height)))
    return points[0].z, span, anchors


def bind(destination):
    objects = bpy.context.scene.objects
    donor = objects.get("WeightDonor")
    rigs = [obj for obj in objects if obj.type == "ARMATURE"]
    if not donor or len(rigs) != 1:
        raise ValueError("Fit the reference armature and a weighted WeightDonor to the imported T-pose first")
    rig = rigs[0]
    head = next((bone.name for bone in rig.data.bones if bone.name.lower().split(":")[-1] == "head"), None)
    if not head:
        raise ValueError("The shared armature has no Head bone")
    tails = [(side, objects.get(f"HairTail_{side}")) for side in "LR"]
    if not all(obj and obj.type == "MESH" and obj.data.vertices for _, obj in tails):
        raise ValueError("Separate the left and right ponytail meshes before binding")
    bpy.context.view_layer.objects.active = rig
    data = [(side, obj, *tail_positions(obj, rig)) for side, obj in tails]
    bpy.ops.object.mode_set(mode="EDIT")
    for side, _, _, _, anchors in data:
        parent = rig.data.edit_bones[head]
        for index in range(3):
            joint = rig.data.edit_bones.new(f"HairTail_{side}_{index}")
            joint.head, joint.tail, joint.parent = anchors[index], anchors[index + 1], parent
            parent = joint
    bpy.ops.object.mode_set(mode="OBJECT")
    for side, obj, highest, span, _ in data:
        transform = rig.matrix_world.inverted() @ obj.matrix_world
        groups = [obj.vertex_groups.new(name=f"HairTail_{side}_{index}") for index in range(3)]
        for vertex in obj.data.vertices:
            value = min(2, max(0, (highest - (transform @ vertex.co).z) * 3 / span - .35))
            low = int(value)
            groups[low].add([vertex.index], 1 - (value - low), "REPLACE")
            if value > low:
                groups[low + 1].add([vertex.index], value - low, "REPLACE")
        attach_armature(obj, rig)
    donor.hide_render = True
    shared, outfits = avatar_objects()
    for obj in [*shared, *(obj for outfit in outfits for obj in outfit)]:
        if obj in [tail for _, tail in tails]:
            continue
        for group in donor.vertex_groups:
            if not obj.vertex_groups.get(group.name):
                obj.vertex_groups.new(name=group.name)
        transfer = obj.modifiers.new("Transfer fitted skin weights", "DATA_TRANSFER")
        transfer.object = donor
        transfer.use_vert_data = True
        transfer.data_types_verts = {"VGROUP_WEIGHTS"}
        transfer.vert_mapping = "POLYINTERP_NEAREST"
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.modifier_move_to_index(modifier=transfer.name, index=0)
        bpy.ops.object.modifier_apply(modifier=transfer.name)
        attach_armature(obj, rig)
    bpy.ops.wm.save_as_mainfile(filepath=str(destination))


def export(destination, animated=True):
    objects = bpy.context.scene.objects
    body = objects.get("Body_Skin")
    armatures = [obj for obj in objects if obj.type == "ARMATURE"]
    if not body or body.type != "MESH" or len(armatures) != 1:
        raise ValueError("Expected Body_Skin and one shared armature")
    rig = armatures[0]
    for side in "LR":
        for index in range(3):
            if f"HairTail_{side}_{index}" not in rig.data.bones:
                raise ValueError(f"Missing ponytail joint {side} {index}")
    if animated and not CLIPS.issubset(bpy.data.actions.keys()):
        raise ValueError("The scene needs the six game actions")
    shared, outfits = avatar_objects()
    outfit_meshes = {obj for meshes in outfits for obj in meshes}
    shared_count = sum(triangles(obj.data) for obj in shared)
    for obj in (*shared, *outfit_meshes):
        if not any(mod.type == "ARMATURE" and mod.object == rig for mod in obj.modifiers):
            raise ValueError(f"{obj.name} does not bind to the avatar's armature")
    for name, meshes in zip(OUTFITS, outfits):
        count = shared_count + sum(triangles(obj.data) for obj in meshes)
        if count > MAX_TRIANGLES:
            raise ValueError(f"{name}: {count} triangles")
        print(f"{name}: {count} triangles")
    for image in bpy.data.images:
        if image.type == "IMAGE" and image.users and image.has_data and tuple(image.size) != (1024, 1024):
            image.scale(1024, 1024)
            image.pack()
    bpy.ops.object.select_all(action="DESELECT")
    selected = {rig, *shared, *outfit_meshes, *(objects[name] for name in OUTFITS)}
    for obj in tuple(selected):
        parent = obj.parent
        while parent:
            selected.add(parent)
            parent = parent.parent
    for obj in selected:
        obj.select_set(True)
    bpy.ops.export_scene.gltf(
        filepath=str(destination), export_format="GLB", export_skins=True,
        export_animations=animated, export_animation_mode="ACTIONS", export_apply=True,
        export_yup=True, export_cameras=False, export_lights=False, use_selection=True,
    )
    size = destination.stat().st_size
    if size > MAX_BYTES:
        raise ValueError(f"{destination.name}: {size} bytes exceeds the limit")
    print(f"{destination.name}: {size} bytes")


parser = argparse.ArgumentParser(description=__doc__)
sub = parser.add_subparsers(dest="mode", required=True)
preparation = sub.add_parser("prepare")
preparation.add_argument("source", type=Path)
preparation.add_argument("destination", type=Path)
binding = sub.add_parser("bind")
binding.add_argument("destination", type=Path)
final = sub.add_parser("export")
final.add_argument("destination", type=Path)
final.add_argument("--mesh-only", action="store_true")
args = parser.parse_args(sys.argv[sys.argv.index("--") + 1:])
if args.mode == "prepare":
    prepare(args.source.resolve(), args.destination.resolve())
elif args.mode == "bind":
    bind(args.destination.resolve())
else:
    export(args.destination.resolve(), animated=not args.mesh_only)
