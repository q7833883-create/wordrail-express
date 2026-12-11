"""Sculpt Xiaomei's shoulders in bind space, after the reference-detail pass.
Usage: python tools/refine-xiaomei-shoulders.py INPUT.glb OUTPUT.glb
Requires NumPy. Only edits skin and wardrobe positions/normals; preserves rig and textures.
"""
from argparse import ArgumentParser
from importlib import import_module
from pathlib import Path

import numpy as np

glb = import_module('refine-xiaomei-silhouette')


def field(p):
    x, y, _ = p.T
    a = np.abs(x)
    s = glb.smooth
    # Pull the upper trapezius back into the neckline. Leave the collar join
    # and central neck fixed. Lift the shoulder cap without adding width.
    trap = s(.045, .075, a) * (1 - s(.088, .154, a))
    cap = s(.101, .163, a) * (1 - s(.181, .260, a))
    neck_window = s(1.319, 1.388, y) * (1 - s(1.428, 1.446, y))
    cap_window = s(1.292, 1.365, y)
    return -.012 * trap * neck_window + .010 * cap * cap_window


def bake(doc, data):
    changed = set()
    for node in doc['nodes']:
        name = node.get('name', '')
        if not (name == 'Body_Skin' or name in {
            'Outfit_Aurora_Clothes.001', 'Outfit_Courier_Clothes.001',
            'Outfit_Nova_Clothes.001',
        }):
            continue
        for prim in doc['meshes'][node['mesh']]['primitives']:
            attrs = prim['attributes']
            if attrs['POSITION'] in changed:
                continue
            pos = glb.accessor(doc, data, attrs['POSITION'])
            norm = glb.accessor(doc, data, attrs['NORMAL'])
            original = pos.astype(np.float64)
            delta = field(original)
            active = delta != 0
            assert active.any(), f'No compatible shoulder surface on {name}'
            points = original[active]
            # Inverse transpose of the vertical-only warp, preserving UV seams.
            h = .00005
            dx = np.array([h, 0, 0])
            dy = np.array([0, h, 0])
            g_x = (field(points + dx) - field(points - dx)) / (2 * h)
            g_y = (field(points + dy) - field(points - dy)) / (2 * h)
            assert (1 + g_y > .25).all(), 'Shoulder warp must not fold the mesh'
            normals = norm[active].astype(np.float64)
            normals[:, 1] /= 1 + g_y
            normals[:, 0] -= g_x * normals[:, 1]
            norm[active] = normals / np.linalg.norm(normals, axis=1)[:, None]
            pos[active, 1] = points[:, 1] + delta[active]
            for key, values in [('POSITION', pos), ('NORMAL', norm)]:
                entry = doc['accessors'][attrs[key]]
                if 'min' in entry:
                    entry['min'] = values.min(axis=0).tolist()
                if 'max' in entry:
                    entry['max'] = values.max(axis=0).tolist()
            changed.add(attrs['POSITION'])
            print(name, int(active.sum()), 'vertices')
    assert len(changed) == 4, 'Expected skin and all three outfits'
    return changed


if __name__ == '__main__':
    cli = ArgumentParser(description=__doc__)
    cli.add_argument('source')
    cli.add_argument('destination')
    args = cli.parse_args()
    assert Path(args.source).resolve() != Path(args.destination).resolve()
    doc, data = glb.read_glb(args.source)
    bake(doc, data)
    glb.write_glb(args.destination, doc, data)
