# NEURAL WILDERNESS — Blender Tree Optimization Phase 2.2

Date: 2026-11-15

## Status

This phase stopped before destructive mesh operations, as required. Blender is
not currently installed or discoverable on `PATH`, so no Blender import,
modifier application, GLB export, or tree LOD is claimed as complete.

Existing source downloads, Phase 2.1 pilot GLBs, and optimized symlinks were not
modified or deleted.

## Environment inspection

| Check | Result |
| --- | --- |
| Blender executable | Not found |
| Blender version | Not available |
| Blender Python API | Cannot execute until Blender is installed |
| Node.js | `v26.13.1` |
| npm | `11.20.0` |
| Disk free | Approximately 265 GiB |
| Machine memory | 16 GiB, per project environment; current macOS VM statistics show low free-page headroom, so only one conifer should be processed per Blender process |

The four Blender scripts are in
[`tools/blender/`](../../../tools/blender/):

- `inspect_asset.py` — non-destructive import and JSON audit
- `analyze_tree.py` — object/material classification for foliage-aware planning
- `optimize_tree.py` — dry-run-first selective LOD generation; mesh edits require
  `--apply`
- `export_glb.py` — standalone GLB export with overwrite protection

The scripts compile successfully with Python syntax checking. Their Blender
operator checks run when Blender is available.

## Fir source inspection

Source:
`models/trees/fir_tree_01/fir_tree_01_1k.gltf`

Dependencies:

- `fir_tree_01.bin`: approximately 456.3 MiB
- 18 linked 1K JPG texture files
- No animations
- Three scene nodes:
  - `fir_tree_01_a_LOD0` → `NurbsPath.001`
  - `fir_tree_01_b_LOD0` → `NurbsPath.004`
  - `fir_tree_01_c_LOD0` → `NurbsPath.006`
- Three mesh datablocks and twelve primitives
- Six materials
- Approximately 9,010,699 vertices and 6,982,937 triangles

### Mesh and material structure

| Mesh | Primitive count | Materials | UV state |
| --- | ---: | --- | --- |
| `NurbsPath.001` | 4 | bark, trunk_a, twig, dead_branches | All primitives include `TEXCOORD_0` |
| `NurbsPath.004` | 4 | bark, trunk_b, twig, dead_branches | All primitives include `TEXCOORD_0` |
| `NurbsPath.006` | 4 | bark, twig, dead_branches, trunk_c | The `trunk_c` primitive lacks `TEXCOORD_0` |

Materials `fir_tree_01_bark`, `trunk_a`, `trunk_b`, `trunk_c`, and
`dead_branches` are opaque. `fir_tree_01_twig` uses `BLEND` alpha and its
`fir_tree_01_twig_diff_1k.jpg` texture is the alpha-bearing base-color map.
All materials have linked normal and roughness/ARM maps. Several materials use
`KHR_texture_transform`, which must be preserved during export.

The missing-UV condition on `NurbsPath.006` primitive 3 with material
`fir_tree_01_trunk_c` is present in the original source. It must be inspected
in Blender before any repair; this report does not silently assign a UV map or
replace a material.

## Proposed safe Blender strategy

1. Verify the installed Blender executable and operator availability:
   `blender --version`, `bpy.ops.import_scene.gltf`, and
   `bpy.ops.export_scene.gltf`.
2. Process `fir_tree_01` alone in a background Blender process. Do not open the
   pine tree in the same process.
3. Run `inspect_asset.py` and `analyze_tree.py` first. Save their JSON reports
   under `optimized/generated/reports/`.
4. Export LOD0 as a GLB without mesh edits. Compare its hierarchy, materials,
   UVs, alpha mode, and silhouette against the source viewer.
5. For LOD1, duplicate the imported scene and apply conservative Decimate
   modifiers only to trunk and branch objects. Preserve foliage geometry until
   a visual comparison approves a separate foliage reduction.
6. For LOD2, test a more conservative branch/trunk reduction and evaluate a
   separate foliage representation or billboard impostor if alpha-card
   simplification damages leaf silhouettes.
7. Never apply one modifier to the complete tree. Do not use arbitrary triangle
   targets if they damage the silhouette.
8. Export each accepted level to a new path only when the target does not
   already exist. Validate the output with Blender and the existing Three.js
   comparison viewer.
9. Record actual triangle counts, file sizes, material counts, texture
   dependencies, and visual status before considering a level production-ready.

The current `optimize_tree.py` defaults to a dry-run refusal for LOD1/LOD2.
`--apply` is intentionally required, and `--allow-foliage` is separately
required before foliage modifiers can be applied.

## Deferred commands

After Blender is installed, run these commands from the repository root:

```sh
blender -b --python tools/blender/inspect_asset.py -- \
  --source public/assets/neural-wilderness/models/trees/fir_tree_01/fir_tree_01_1k.gltf \
  --report public/assets/neural-wilderness/optimized/generated/reports/fir_tree_01_blender_inspect.json

blender -b --python tools/blender/analyze_tree.py -- \
  --source public/assets/neural-wilderness/models/trees/fir_tree_01/fir_tree_01_1k.gltf \
  --report public/assets/neural-wilderness/optimized/generated/reports/fir_tree_01_tree_analysis.json
```

No `optimize_tree.py --apply` command was run in this phase. Pine processing is
also intentionally deferred until the fir pilot is reviewed.
