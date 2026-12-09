"""Regenerate the checked-in Android launcher artwork using Inkscape 1.x."""
from pathlib import Path
from subprocess import run
from tempfile import TemporaryDirectory
import xml.etree.ElementTree as ET

ART = Path(__file__).resolve().parent
RES = ART.parent / "res"
NS = "http://www.w3.org/2000/svg"
ET.register_namespace("", NS)


def document(size, layers, rounded=False):
    root = ET.parse(ART / "launcher.svg").getroot()
    for el in list(root):
        if el.get("id") and el.get("id") not in layers:
            root.remove(el)
    if rounded:
        root.set("viewBox", "18 18 72 72")
        defs = root.find(f"{{{NS}}}defs")
        clip = ET.SubElement(defs, f"{{{NS}}}clipPath", {"id": "mask"})
        ET.SubElement(clip, f"{{{NS}}}rect", x="18", y="18", width="72",
                      height="72", rx="15")
        # Clip the composite, not each layer individually: no doubled seams.
        group = ET.SubElement(root, f"{{{NS}}}g", {"clip-path": "url(#mask)"})
        for el in list(root):
            if el.get("id") in layers:
                root.remove(el)
                group.append(el)
    root.set("width", str(size))
    root.set("height", str(size))
    return ET.ElementTree(root)


def render(dest, size, layers, rounded=False):
    artwork = document(size, layers, rounded)
    with TemporaryDirectory() as temp:
        svg = Path(temp) / "icon.svg"
        artwork.write(svg, encoding="utf-8")
        dest.parent.mkdir(parents=True, exist_ok=True)
        run(["inkscape", str(svg), f"--export-filename={dest}"], check=True)


if __name__ == "__main__":
    import sys
    density = RES / "drawable-xxxhdpi"
    render(density / "rail_icon_background.png", 432, {"background"})
    render(density / "rail_icon_foreground.png", 432, {"foreground"})
    render(RES / "mipmap-xxxhdpi/ic_launcher.png", 192, {"background", "foreground"}, True)
    source = ET.parse(ART / "launcher.svg").getroot()
    silhouette = next(el.get("d") for el in source if el.get("id") == "silhouette")
    (RES / "drawable/rail_icon_monochrome.xml").write_text(
        '<?xml version="1.0" encoding="utf-8"?>\n'
        '<vector xmlns:android="http://schemas.android.com/apk/res/android"\n'
        '    android:width="108dp" android:height="108dp"\n'
        '    android:viewportWidth="108" android:viewportHeight="108">\n'
        '    <path android:fillColor="#FFFFFFFF" android:fillType="evenOdd"\n'
        f'        android:pathData="{silhouette}"/>\n'
        '</vector>\n',
        encoding="utf-8",
    )
    favicon = ET.tostring(document(72, {"background", "foreground"}, True).getroot(),
                          encoding="unicode")
    (ART.parents[1] / "favicon.svg").write_text(
        "\n".join(line.rstrip() for line in favicon.splitlines()) + "\n", encoding="utf-8")
    if len(sys.argv) > 1:
        render(Path(sys.argv[1]).resolve(), 768, {"background", "foreground"}, True)
