#!/usr/bin/env python3
"""Import a glTF asset and export a standalone GLB without mesh edits."""

import argparse
import sys
from pathlib import Path

import bpy


def blender_args():
    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", required=True, type=Path)
    parser.add_argument("--output", required=True, type=Path)
    parser.add_argument("--force", action="store_true")
    return parser.parse_args(argv)


def supported_options(options):
    properties = bpy.ops.export_scene.gltf.get_rna_type().properties
    return {key: value for key, value in options.items() if key in properties}


def main():
    args = blender_args()
    if not args.source.is_file():
        raise FileNotFoundError(args.source)
    if args.output.exists() and not args.force:
        raise FileExistsError(f"Refusing to overwrite {args.output}")
    if not hasattr(bpy.ops.import_scene, "gltf"):
        raise RuntimeError("This Blender build does not provide import_scene.gltf")
    if not hasattr(bpy.ops.export_scene, "gltf"):
        raise RuntimeError("This Blender build does not provide export_scene.gltf")

    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(args.source))
    args.output.parent.mkdir(parents=True, exist_ok=True)
    options = supported_options(
        {
            "filepath": str(args.output),
            "export_format": "GLB",
            "export_materials": "EXPORT",
            "export_texcoords": True,
            "export_normals": True,
            "export_tangents": False,
            "export_image_format": "AUTO",
            "export_apply": False,
        }
    )
    bpy.ops.export_scene.gltf(**options)
    print(f"Exported {args.output}")


if __name__ == "__main__":
    main()
