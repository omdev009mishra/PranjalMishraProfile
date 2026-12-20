#!/usr/bin/env python3
"""Import one glTF asset in Blender and emit a non-destructive JSON audit."""

import argparse
import json
import sys
from pathlib import Path

import bpy


def blender_args():
    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", required=True, type=Path)
    parser.add_argument("--report", type=Path)
    return parser.parse_args(argv)


def texture_info(material):
    result = []
    if not material.use_nodes or material.node_tree is None:
        return result
    for node in material.node_tree.nodes:
        image = getattr(node, "image", None)
        if image is None:
            continue
        result.append(
            {
                "node": node.name,
                "image": image.name,
                "filepath": image.filepath,
                "packed": image.packed_file is not None,
                "size": list(image.size),
            }
        )
    return result


def material_info(material):
    alpha = None
    if material.use_nodes and material.node_tree:
        principled = next(
            (
                node
                for node in material.node_tree.nodes
                if node.type == "BSDF_PRINCIPLED"
            ),
            None,
        )
        if principled and "Alpha" in principled.inputs:
            alpha = principled.inputs["Alpha"].default_value
    return {
        "name": material.name,
        "blend_method": getattr(material, "surface_render_method", None),
        "alpha_value": alpha,
        "textures": texture_info(material),
    }


def object_info(obj):
    mesh = obj.data if obj.type == "MESH" else None
    materials = [
        material_info(slot.material)
        for slot in obj.material_slots
        if slot.material is not None
    ]
    return {
        "name": obj.name,
        "type": obj.type,
        "parent": obj.parent.name if obj.parent else None,
        "hidden": obj.hide_get() or obj.hide_viewport,
        "vertices": len(mesh.vertices) if mesh else 0,
        "polygons": len(mesh.polygons) if mesh else 0,
        "materials": materials,
        "uv_maps": [layer.name for layer in mesh.uv_layers] if mesh else [],
        "modifiers": [modifier.type for modifier in obj.modifiers],
    }


def main():
    args = blender_args()
    if not args.source.is_file():
        raise FileNotFoundError(args.source)
    if not hasattr(bpy.ops.import_scene, "gltf"):
        raise RuntimeError("This Blender build does not provide import_scene.gltf")

    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(args.source))
    meshes = [obj for obj in bpy.context.scene.objects if obj.type == "MESH"]
    report = {
        "blender_version": list(bpy.app.version),
        "source": str(args.source),
        "objects": [object_info(obj) for obj in bpy.context.scene.objects],
        "mesh_count": len(meshes),
        "vertex_count": sum(len(obj.data.vertices) for obj in meshes),
        "polygon_count": sum(len(obj.data.polygons) for obj in meshes),
        "materials": [
            material_info(material)
            for material in bpy.data.materials
            if material.users > 0
        ],
    }
    encoded = json.dumps(report, indent=2)
    print(encoded)
    if args.report:
        args.report.parent.mkdir(parents=True, exist_ok=True)
        args.report.write_text(encoded + "\n")


if __name__ == "__main__":
    main()
