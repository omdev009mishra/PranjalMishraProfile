#!/usr/bin/env python3
"""Classify tree meshes for foliage-aware optimization planning."""

import argparse
import json
import sys
from pathlib import Path

import bpy


def blender_args():
    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", required=True, type=Path)
    parser.add_argument("--report", required=True, type=Path)
    return parser.parse_args(argv)


def classify(name):
    value = name.lower()
    if any(token in value for token in ("leaf", "foliage", "twig", "needle")):
        return "foliage"
    if any(token in value for token in ("trunk", "bark", "stem")):
        return "trunk"
    if any(token in value for token in ("branch", "dead")):
        return "branches"
    return "unclassified"


def material_summary(obj):
    values = []
    for slot in obj.material_slots:
        material = slot.material
        if material is None:
            continue
        textures = []
        if material.use_nodes and material.node_tree:
            for node in material.node_tree.nodes:
                image = getattr(node, "image", None)
                if image:
                    textures.append(
                        {
                            "name": image.name,
                            "path": image.filepath,
                            "size": list(image.size),
                            "packed": image.packed_file is not None,
                        }
                    )
        values.append(
            {
                "name": material.name,
                "alpha_mode": getattr(material, "surface_render_method", None),
                "textures": textures,
            }
        )
    return values


def main():
    args = blender_args()
    if not hasattr(bpy.ops.import_scene, "gltf"):
        raise RuntimeError("This Blender build does not provide import_scene.gltf")
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(args.source))
    objects = []
    for obj in bpy.context.scene.objects:
        if obj.type != "MESH":
            continue
        category = classify(f"{obj.name} {' '.join(slot.name for slot in obj.material_slots)}")
        objects.append(
            {
                "name": obj.name,
                "category": category,
                "vertices": len(obj.data.vertices),
                "polygons": len(obj.data.polygons),
                "uv_maps": [layer.name for layer in obj.data.uv_layers],
                "materials": material_summary(obj),
                "parent": obj.parent.name if obj.parent else None,
            }
        )
    report = {
        "blender_version": list(bpy.app.version),
        "source": str(args.source),
        "objects": objects,
        "category_totals": {
            category: {
                "objects": sum(item["category"] == category for item in objects),
                "vertices": sum(
                    item["vertices"] for item in objects if item["category"] == category
                ),
                "polygons": sum(
                    item["polygons"] for item in objects if item["category"] == category
                ),
            }
            for category in ("trunk", "branches", "foliage", "unclassified")
        },
    }
    args.report.parent.mkdir(parents=True, exist_ok=True)
    args.report.write_text(json.dumps(report, indent=2) + "\n")
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
