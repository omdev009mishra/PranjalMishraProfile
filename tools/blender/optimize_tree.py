#!/usr/bin/env python3
"""Generate conservative tree LODs; mesh edits require the explicit --apply flag."""

import argparse
import sys
from pathlib import Path

import bpy


def blender_args():
    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", required=True, type=Path)
    parser.add_argument("--output-dir", required=True, type=Path)
    parser.add_argument("--lod", choices=("lod0", "lod1", "lod2"), required=True)
    parser.add_argument("--apply", action="store_true")
    parser.add_argument("--allow-foliage", action="store_true")
    parser.add_argument("--force", action="store_true")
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


def ratio_for(lod, category):
    ratios = {
        "lod1": {"trunk": 0.65, "branches": 0.5, "foliage": 0.85},
        "lod2": {"trunk": 0.4, "branches": 0.25, "foliage": 0.6},
    }
    return ratios.get(lod, {}).get(category)


def export_options(filepath):
    properties = bpy.ops.export_scene.gltf.get_rna_type().properties
    options = {
        "filepath": str(filepath),
        "export_format": "GLB",
        "export_materials": "EXPORT",
        "export_texcoords": True,
        "export_normals": True,
        "export_tangents": False,
        "export_image_format": "AUTO",
        "export_apply": False,
    }
    return {key: value for key, value in options.items() if key in properties}


def main():
    args = blender_args()
    if not args.source.is_file():
        raise FileNotFoundError(args.source)
    if args.lod != "lod0" and not args.apply:
        raise RuntimeError("Mesh edits are disabled. Re-run with --apply after review.")
    if not hasattr(bpy.ops.import_scene, "gltf"):
        raise RuntimeError("This Blender build does not provide import_scene.gltf")
    if not hasattr(bpy.ops.export_scene, "gltf"):
        raise RuntimeError("This Blender build does not provide export_scene.gltf")

    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(args.source))
    if args.lod != "lod0":
        for obj in list(bpy.context.scene.objects):
            if obj.type != "MESH":
                continue
            category = classify(
                f"{obj.name} {' '.join(slot.name for slot in obj.material_slots)}"
            )
            ratio = ratio_for(args.lod, category)
            if ratio is None or (category == "foliage" and not args.allow_foliage):
                continue
            modifier = obj.modifiers.new(f"{args.lod}_{category}_decimate", "DECIMATE")
            modifier.decimate_type = "COLLAPSE"
            modifier.ratio = ratio
            bpy.context.view_layer.objects.active = obj
            obj.select_set(True)
            bpy.ops.object.modifier_apply(modifier=modifier.name)
            obj.select_set(False)

    output = args.output_dir / f"{args.lod}.glb"
    if output.exists() and not args.force:
        raise FileExistsError(f"Refusing to overwrite {output}")
    output.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.export_scene.gltf(**export_options(output))
    print(f"Exported {output}")


if __name__ == "__main__":
    main()
