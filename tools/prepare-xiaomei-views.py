"""Split the supplied T-pose sheet into registered RGBA Pixal3D inputs.

blender -b --python tools/prepare-xiaomei-views.py -- path/to/reference-directory
"""
import array
import bpy
import collections
import json
import math
from pathlib import Path
import sys

root = Path(sys.argv[sys.argv.index("--") + 1])
source = bpy.data.images.load(str(root / "xiaomei-three-view.webp"))
width, height = source.size
pixels = array.array("f", [0.0]) * (width * height * 4)
source.pixels.foreach_get(pixels)
out = root / "views"
out.mkdir(exist_ok=True)
size = 1280
top = 0
frames = []
for name, center, left, right, azimuth in (
    ("front", 407, 0, 820, 0),
    ("side", 953, 836, 1076, -90),
    ("back", 1508, 1084, 1920, 180),
):
    rgba = array.array("f", [0.0]) * (size * size * 4)
    outside = bytearray(b"\x01") * (size * size)
    dest_x = size // 2 + left - center
    row_width = right - left
    for y in range(size):
        source_y = height - 1 - top - (size - 1 - y)
        if not 0 <= source_y < height:
            continue
        src = (source_y * width + left) * 4
        dst = (y * size + dest_x) * 4
        rgba[dst:dst + row_width * 4] = pixels[src:src + row_width * 4]
        for x in range(dest_x, dest_x + row_width):
            index = y * size + x
            i = index * 4
            outside[index] = min(rgba[i], rgba[i + 1], rgba[i + 2]) > .95
    queue = collections.deque([0, size - 1, size * (size - 1), size * size - 1])
    while queue:
        index = queue.popleft()
        if outside[index] != 1:
            continue
        outside[index] = 2
        i = index * 4
        rgba[i] = rgba[i + 1] = rgba[i + 2] = rgba[i + 3] = 0
        x = index % size
        if x:
            queue.append(index - 1)
        if x < size - 1:
            queue.append(index + 1)
        if index >= size:
            queue.append(index - size)
        if index < size * (size - 1):
            queue.append(index + size)
    view = bpy.data.images.new(name, width=size, height=size, alpha=True)
    view.colorspace_settings.name = source.colorspace_settings.name
    view.pixels.foreach_set(rgba)
    view.filepath_raw = str(out / (name + ".png"))
    view.file_format = "PNG"
    view.save()
    radians = math.radians(azimuth)
    cosine, sine = math.cos(radians), math.sin(radians)
    frames.append({"file_path": name + ".png", "name": name, "transform_matrix": [
        [round(cosine, 8), 0, round(sine, 8), round(3.1192 * sine, 8)],
        [round(sine, 8), 0, -round(cosine, 8), round(-3.1192 * cosine, 8)],
        [0, 1, 0, 0], [0, 0, 0, 1],
    ]})
    bpy.data.images.remove(view)
(out / "transforms.json").write_text(
    json.dumps({"mesh_scale": 1.0, "camera_angle_x": math.radians(20), "frames": frames}, indent=2),
    encoding="utf8",
)
