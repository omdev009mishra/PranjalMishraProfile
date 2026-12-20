# NEURAL WILDERNESS — Optimization Report Phase 2.1

Audit date: 2026-11-15

## Toolchain

- Node.js `v26.13.1`
- npm `11.20.0`
- glTF Transform CLI `4.5.1`, run with isolated `npm exec`
- Blender: unavailable
- glTF validator: unavailable as a standalone binary; glTF Transform validation
  was used
- Available disk during processing: approximately 269 GiB

No dependency was added to `package.json`, and no application code was changed.
The original glTF files, buffers, textures, and existing optimized symlinks were
not modified or deleted.

## Pilot outputs

The generated files are under
[`optimized/generated/`](../optimized/generated/). The interactive local
preview is [`pilot-viewer.html`](../optimized/generated/reports/pilot-viewer.html).
It loads the original and generated pilot assets with Three.js `GLTFLoader`,
Meshopt decoding, orbit controls, lighting, and a status/error display.

### Fern 02

Source package: `models/plants/fern_02/` — 1.09 MiB, 6,232 triangles.

| Output | Size | Triangles | Triangle reduction | Texture/compression | Result |
| --- | ---: | ---: | ---: | --- | --- |
| `optimized/generated/plants/fern_02/lod0.glb` | 1.09 MiB | 6,232 | 0.00% | Original JPGs embedded in GLB | Validated and visually loaded |
| `optimized/generated/plants/fern_02/lod1.glb` | 1.09 MiB | 6,174 | 0.93% | Original JPGs embedded in GLB | Validated and visually loaded; negligible reduction |
| `optimized/generated/plants/fern_02/lod2.glb` | 162.65 KiB | 2,854 | 54.20% | Meshopt + WebP, 1K textures retained | Validated and visually loaded; acceptable for distant use |

The fern's alpha-card topology limits simplification at conservative error
settings. The LOD2 preview retained the recognizable leaf clusters without
black or missing materials.

### Boulder 01

Source package: `models/rocks/boulder_01/` — 5.50 MiB, 66,122 triangles.

| Output | Size | Triangles | Triangle reduction | Texture/compression | Result |
| --- | ---: | ---: | ---: | --- | --- |
| `optimized/generated/rocks/boulder_01/lod0.glb` | 5.50 MiB | 66,122 | 0.00% | Original JPGs embedded in GLB | Validated |
| `optimized/generated/rocks/boulder_01/lod1.glb` | 5.03 MiB | 62,254 | 5.85% | Original JPGs embedded in GLB | Validated; small geometric change |
| `optimized/generated/rocks/boulder_01/lod0-meshopt-webp.glb` | 1.28 MiB | 66,122 | 0.00% | Meshopt + WebP, 1K textures retained | Validated and visually loaded; recommended pilot output |

The Meshopt/WebP version preserved the rock silhouette and material response
while reducing transfer size by 76.70%.

### Fir Tree 01

Source package: `models/trees/fir_tree_01/` — 464.78 MiB, 6,982,937
triangles, 9,010,699 vertices.

| Output | Size | Triangles | Triangle reduction | Texture/compression | Result |
| --- | ---: | ---: | ---: | --- | --- |
| `optimized/generated/trees/fir_tree_01/lod0.glb` | 106.79 MiB | 6,982,937 | 0.00% | Meshopt + WebP, 1K textures retained | Loaded and visually inspected; inherited source validation error |
| `optimized/generated/trees/fir_tree_01/lod1.glb` | 95.17 MiB | 5,392,439 | 22.78% | Meshopt + WebP, 1K textures retained | Experimental only; far above target |
| `optimized/generated/trees/fir_tree_01/lod2.glb` | 95.15 MiB | 5,389,695 | 22.82% | Meshopt + WebP, 1K textures retained | Experimental only; not a usable far LOD |

The source and generated tree files report an inherited
`MESH_PRIMITIVE_TOO_FEW_TEXCOORDS` error on one foliage primitive/material
binding. This existed in the original source and was not silently repaired.
The source also produces tangent-space warnings for several materials.

The simplifier could not approach the 150k/40k/20k triangle experiments
without violating the foliage topology. The apparently large source-size
reduction is compression and WebP texture encoding, not aggressive geometry
reduction.

### Pine Tree 01

Source package: `models/trees/pine_tree_01/` — 913.73 MiB, 17,182,252
triangles, 16,918,358 vertices.

| Output | Size | Triangles | Triangle reduction | Texture/compression | Result |
| --- | ---: | ---: | ---: | --- | --- |
| `optimized/generated/trees/pine_tree_01/lod0.glb` | 159.35 MiB | 17,182,252 | 0.00% | Meshopt + WebP, 1K textures retained | Loaded and visually inspected; very dark foliage under neutral viewer light |
| `optimized/generated/trees/pine_tree_01/lod1.glb` | 133.44 MiB | 12,358,054 | 28.08% | Meshopt + WebP, 1K textures retained | Experimental only; far above target |
| `optimized/generated/trees/pine_tree_01/lod2.glb` | 133.43 MiB | 12,357,414 | 28.08% | Meshopt + WebP, 1K textures retained | Experimental only; not a usable far LOD |

As with fir, alpha-card and split-border topology prevented the simplifier
from reaching the target budgets while preserving the silhouette. This tree
needs manual Blender work or a foliage-aware rebuild for production LODs.

## Validation and visual comparison

- All generated pilot files load through the local Three.js viewer.
- Fern LOD2, boulder Meshopt/WebP, fir LOD0/LOD1, and pine LOD0 were visually
  inspected in the viewer.
- Fern LOD2 preserved visible leaf clusters.
- Boulder Meshopt/WebP preserved the silhouette and material appearance.
- Fir LOD0 and LOD1 preserved the three-tree source scene silhouette.
- Pine LOD0 loaded, but its source-like dark foliage needs art-direction review
  before production use.
- Generated Meshopt outputs require `GLTFLoader.setMeshoptDecoder(...)`; the
  viewer includes this configuration.
- glTF Transform validation reports no missing buffers or textures. It reports
  unsupported-extension information for Meshopt and inherited source UV/tangent
  warnings/errors where applicable.

## Conclusions

1. **Meshopt + WebP is the best pilot compression combination** for this
   Three.js target. It reduced boulder from 5.50 MiB to 1.28 MiB, fir from
   464.78 MiB to 106.79 MiB, and pine from 913.73 MiB to 159.35 MiB.
2. Geometry simplification is effective for the fern and only modestly
   effective for the boulder at conservative settings.
3. The conifer LOD1/LOD2 experiments do not meet the intended budgets and
   should not be used as final LODs.
4. The two conifers need Blender/manual foliage treatment: separate or
   billboarded leaf clusters, silhouette-aware decimation, and repair of the
   inherited UV/material binding issue.
5. Do not process the remaining asset library until these pilot results are
   reviewed.
