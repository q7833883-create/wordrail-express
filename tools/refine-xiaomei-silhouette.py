"""Bake Xiaomei's silhouette into GLB vertex accessors, without rebinding.
Usage: python tools/refine-xiaomei-silhouette.py INPUT.glb OUTPUT.glb
Requires NumPy. Input is the 1.16.22 rig, optionally with revised textures.
"""
import argparse
import json
import re
import struct
from pathlib import Path

import numpy as np


def read_glb(path):
    raw = Path(path).read_bytes()
    magic, version, size, count, chunk = struct.unpack_from('<4sIII4s', raw)
    assert (magic, version, size, chunk) == (b'glTF', 2, len(raw), b'JSON')
    n, kind = struct.unpack_from('<I4s', raw, 20 + count)
    assert kind == b'BIN\0' and n == len(raw) - 28 - count
    return json.loads(raw[20:20 + count]), bytearray(raw[28 + count:])


def write_glb(path, doc, binary):
    j = json.dumps(doc, separators=(',', ':'), ensure_ascii=True).encode('ascii')
    j += b' ' * (-len(j) % 4)
    b = bytes(binary) + b'\0' * (-len(binary) % 4)
    Path(path).write_bytes(struct.pack('<4sIII4s', b'glTF', 2, 28 + len(j) + len(b), len(j), b'JSON')
                           + j + struct.pack('<I4s', len(b), b'BIN\0') + b)


def accessor(doc, binary, i):
    a = doc['accessors'][i]
    v = doc['bufferViews'][a['bufferView']]
    width = {'VEC3': 3, 'VEC4': 4, 'MAT4': 16}[a['type']]
    fmt = np.dtype({5126: '<f4', 5123: '<u2', 5121: 'u1'}[a['componentType']])
    return np.ndarray((a['count'], width), fmt, binary,
                      v.get('byteOffset', 0) + a.get('byteOffset', 0),
                      (v.get('byteStride', fmt.itemsize * width), fmt.itemsize))


def smooth(a, b, x):
    t = np.clip((x-a)/(b-a), 0, 1)
    return t*t*(3-2*t)


def edit_positions(positions, weights, index, joints, mesh_role):
    p = np.asarray(positions, dtype=np.float64)
    y = p[:, 1]
    out = p.copy()
    # Move the visible pelvis and shorts hem down ~5 cm above the knee,
    # keeping the anatomical knee, foot contacts and all bone lengths unchanged.
    # This reduces the apparent inseam by about six percent.
    pelvis = (1-smooth(.92, 1.14, y))*smooth(.62, .80, y)
    if not mesh_role:
        out[:, 1] -= .052*pelvis*(1-smooth(.225, .30, abs(p[:, 0])))
        waist = smooth(.91, 1.035, y)*(1-smooth(1.078, 1.23, y))
        upper = smooth(1.11, 1.25, y)*(1-smooth(1.34, 1.437, y))
        # Only centreline torso vertices: never pull hands standing near the hips.
        center = 1-smooth(.195, .26, abs(p[:, 0]))
        out[:, 0] *= 1-(.115*waist+.04*upper)*center
        out[:, 2] -= (p[:, 2]-.015)*(.105*waist+.108*upper)*center
        # A little more width at the deltoids, not at the rib cage.
        collar = smooth(1.215, 1.33, y)*(1-smooth(1.407, 1.445, y))
        out[:, 0] += np.sign(p[:, 0])*.017*collar*smooth(.064, .15, abs(p[:, 0]))*(1-smooth(.255, .33, abs(p[:, 0])))
        for ji, (name, point, axis) in enumerate(joints):
            w = np.sum(np.where(index == ji, weights, 0), axis=1)
            if not np.any(w):
                continue
            arm = re.fullmatch(r'(Left|Right)(Arm|ForeArm)', name)
            leg = re.fullmatch(r'(Left|Right)(UpLeg|Leg)', name)
            if not arm and not leg:
                continue
            d = p - point
            radial = d - np.outer(d @ axis, axis)
            category = (arm or leg)[2]
            amp = {'Arm': .135, 'ForeArm': .105, 'UpLeg': .12, 'Leg': .105}[category]
            if leg:
                w *= smooth(.20, .29, y)*(1-smooth(.79, .94, y))
                radial[:, 1] = 0
            else:
                # Let the armhole contour, shoulder joint and wrist stay the same.
                w *= 1 - smooth(1.31, 1.39, y)
            out -= radial * (w*amp)[:, None]
    else:
        # Grow the head and scalp together, taper at the existing neck cut.
        # Ponytail tips keep their original silhouette/weight near the shoulders.
        head = smooth(1.438, 1.478, y)
        out[:, 0] *= 1+.09*head
        out[:, 1] += ((y-1.455)*.09-.013)*head
        # The reference shell has a tall cap of hair; keep eyes/jaw fixed and
        # flatten excess hair volume to keep the overall silhouette near 7.5 heads.
        out[:, 1] -= .032*smooth(1.595, 1.715, y)
        out[:, 2] += (p[:, 2]-.022)*.09*head
    return out


def bake(doc, data):
    roles = {'Body_Skin_Face', 'Hair_Scalp', 'HairTail_L', 'HairTail_R'}
    changed = set()
    for node in doc['nodes']:
        if 'mesh' not in node or 'skin' not in node:
            continue
        skin = doc['skins'][node['skin']]
        inv = accessor(doc, data, skin['inverseBindMatrices'])
        joints = []
        for i, bone_id in enumerate(skin['joints']):
            m = np.linalg.inv(inv[i].reshape((4, 4), order='F'))
            bone = re.sub(r'^mixamorig:?', '', doc['nodes'][bone_id]['name'])
            axis = m[:3, 1]
            joints.append((bone, m[:3, 3], axis/np.linalg.norm(axis)))
        for prim in doc['meshes'][node['mesh']]['primitives']:
            a = prim['attributes']
            if a['POSITION'] in changed:
                continue
            pos = accessor(doc, data, a['POSITION'])
            norm = accessor(doc, data, a['NORMAL'])
            index = accessor(doc, data, a['JOINTS_0'])
            w = accessor(doc, data, a['WEIGHTS_0']).astype(np.float64)
            sums = w.sum(axis=1)[:, None]
            np.divide(w, sums, out=w, where=sums != 0)
            is_head = node.get('name') in roles
            before = pos.astype(np.float64)
            final = edit_positions(before, w, index, joints, is_head)
            # Local inverse-transpose normals preserve smooth source shading and atlas splits.
            step = np.eye(3)*.0001
            jac = np.stack([(edit_positions(before+v, w, index, joints, is_head)-final)/.0001
                            for v in step], axis=-1)
            ns = np.linalg.solve(jac.transpose(0,2,1), norm.astype(np.float64)[:,:,None])[:,:,0]
            ns /= np.maximum(np.linalg.norm(ns, axis=1)[:, None], 1e-8)
            pos[:] = final
            norm[:] = ns
            for i, buffer in [(a['POSITION'], pos), (a['NORMAL'], norm)]:
                item = doc['accessors'][i]
                if 'min' in item:
                    item['min'] = buffer.min(axis=0).tolist()
                if 'max' in item:
                    item['max'] = buffer.max(axis=0).tolist()
            changed.add(a['POSITION'])
    assert changed, 'No compatible Xiaomei rig buffers found'
    return len(changed)


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('source')
    cli.add_argument('destination')
    args = cli.parse_args()
    assert Path(args.source).resolve() != Path(args.destination).resolve()
    d, b = read_glb(args.source)
    assert any(n.get('name') == 'Body_Skin_Face' for n in d['nodes'])
    count = bake(d,b)
    write_glb(args.destination,d,b)
    print(f'Refined {count} skinned surfaces; skeleton, animations, UV and textures were not rewritten.')
