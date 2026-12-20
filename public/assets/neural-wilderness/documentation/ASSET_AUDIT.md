# NEURAL WILDERNESS Asset Audit

Audit date: 2026-11-15

Blender and a glTF CLI validator were not installed in the workspace. This audit uses the glTF JSON schema, local buffer references, accessor counts, and `sips` image dimensions. Original files were not modified.

| Model | glTF size | Package size | Vertices | Triangles* | Meshes | Materials | Animations | Missing dependencies |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| `models/plants/anthurium_botany_01/anthurium_botany_01_1k.gltf` | 10.42 KiB | 1.67 MiB | 41,917 | 67,152 | 6 | 1 | 0 | None |
| `models/plants/calathea_orbifolia_01/calathea_orbifolia_01_1k.gltf` | 9.09 KiB | 407.50 KiB | 9,620 | 16,688 | 5 | 1 | 0 | None |
| `models/plants/dandelion_01/dandelion_01_1k.gltf` | 8.71 KiB | 1.61 MiB | 42,127 | 54,764 | 5 | 1 | 0 | None |
| `models/plants/fern_02/fern_02_1k.gltf` | 6.74 KiB | 178.78 KiB | 4,337 | 6,232 | 4 | 1 | 0 | None |
| `models/plants/flower_gazania/flower_gazania_1k.gltf` | 19.22 KiB | 847.48 KiB | 15,877 | 14,340 | 8 | 1 | 0 | None |
| `models/plants/nettle_plant/nettle_plant_1k.gltf` | 10.21 KiB | 944.35 KiB | 24,023 | 31,304 | 6 | 1 | 0 | None |
| `models/plants/periwinkle_plant/periwinkle_plant_1k.gltf` | 14.83 KiB | 1.79 MiB | 31,801 | 34,350 | 6 | 1 | 0 | None |
| `models/plants/potted_plant_01/potted_plant_01_1k.gltf` | 7.78 KiB | 5.11 MiB | 113,951 | 176,226 | 4 | 2 | 0 | None |
| `models/rocks/boulder_01/boulder_01_1k.gltf` | 2.71 KiB | 2.81 MiB | 67,042 | 66,122 | 1 | 1 | 0 | None |
| `models/rocks/coast_rocks_01/coast_rocks_01_1k.gltf` | 2.74 KiB | 18.43 MiB | 348,785 | 679,936 | 1 | 1 | 0 | None |
| `models/rocks/moon_rock_01/moon_rock_01_1k.gltf` | 6.92 KiB | 444.59 KiB | 10,505 | 18,668 | 4 | 1 | 0 | None |
| `models/rocks/rock_moss_set_01/rock_moss_set_01_1k.gltf` | 9.75 KiB | 1.41 MiB | 33,988 | 63,127 | 6 | 1 | 0 | None |
| `models/rocks/sand_rocks_small_01/sand_rocks_small_01_1k.gltf` | 2.82 KiB | 20.27 MiB | 386,857 | 739,469 | 1 | 1 | 0 | None |
| `models/trees/fir_sapling/fir_sapling_1k.gltf` | 10.72 KiB | 20.68 MiB | 515,299 | 433,021 | 3 | 2 | 0 | None |
| `models/trees/fir_sapling_medium/fir_sapling_medium_1k.gltf` | 16.66 KiB | 70.74 MiB | 1,747,107 | 1,533,513 | 3 | 3 | 0 | None |
| `models/trees/fir_tree_01/fir_tree_01_1k.gltf` | 29.57 KiB | 456.33 MiB | 9,010,699 | 6,982,937 | 3 | 6 | 0 | None |
| `models/trees/pine_tree_01/pine_tree_01_1k.gltf` | 29.88 KiB | 904.92 MiB | 16,918,358 | 17,182,252 | 3 | 6 | 0 | None |
| `models/trees/tree_small_02/tree_small_02_1k.gltf` | 8.86 KiB | 90.71 MiB | 1,777,278 | 2,062,487 | 1 | 3 | 0 | None |

\* Triangle estimate from indexed triangle primitives. Non-triangle primitive modes are not counted as triangles.

## Texture dependencies

### `models/plants/anthurium_botany_01/anthurium_botany_01_1k.gltf`

- models/plants/anthurium_botany_01/anthurium_botany_01.bin (1.66 MiB)
- models/plants/anthurium_botany_01/textures/anthurium_botany_01_nor_gl_1k.jpg (1024x1024)
- models/plants/anthurium_botany_01/textures/anthurium_botany_01_diff_1k.jpg (1024x1024)
- models/plants/anthurium_botany_01/textures/anthurium_botany_01_arm_1k.jpg (1024x1024).

### `models/plants/calathea_orbifolia_01/calathea_orbifolia_01_1k.gltf`

- models/plants/calathea_orbifolia_01/calathea_orbifolia_01.bin (398.41 KiB)
- models/plants/calathea_orbifolia_01/textures/calathea_orbifolia_01_nor_gl_1k.jpg (1024x1024)
- models/plants/calathea_orbifolia_01/textures/calathea_orbifolia_01_diff_1k.jpg (1024x1024)
- models/plants/calathea_orbifolia_01/textures/calathea_orbifolia_01_arm_1k.jpg (1024x1024).

### `models/plants/dandelion_01/dandelion_01_1k.gltf`

- models/plants/dandelion_01/dandelion_01.bin (1.60 MiB)
- models/plants/dandelion_01/textures/dandelion_01_nor_gl_1k.jpg (1024x1024)
- models/plants/dandelion_01/textures/dandelion_01_diff_1k.jpg (1024x1024)
- models/plants/dandelion_01/textures/dandelion_01_arm_1k.jpg (1024x1024).

### `models/plants/fern_02/fern_02_1k.gltf`

- models/plants/fern_02/fern_02.bin (172.05 KiB)
- models/plants/fern_02/textures/fern_02_nor_gl_1k.jpg (1024x1024)
- models/plants/fern_02/textures/fern_02_diff_1k.jpg (1024x1024)
- models/plants/fern_02/textures/fern_02_arm_1k.jpg (1024x1024).

### `models/plants/flower_gazania/flower_gazania_1k.gltf`

- models/plants/flower_gazania/flower_gazania.bin (828.26 KiB)
- models/plants/flower_gazania/textures/flower_gazania_nor_gl_1k.jpg (1024x1024)
- models/plants/flower_gazania/textures/flower_gazania_diff_1k.jpg (1024x1024)
- models/plants/flower_gazania/textures/flower_gazania_arm_1k.jpg (1024x1024).

### `models/plants/nettle_plant/nettle_plant_1k.gltf`

- models/plants/nettle_plant/nettle_plant.bin (934.14 KiB)
- models/plants/nettle_plant/textures/nettle_plant_nor_gl_1k.jpg (1024x1024)
- models/plants/nettle_plant/textures/nettle_plant_diff_1k.jpg (1024x1024)
- models/plants/nettle_plant/textures/nettle_plant_arm_1k.jpg (1024x1024).

### `models/plants/periwinkle_plant/periwinkle_plant_1k.gltf`

- models/plants/periwinkle_plant/periwinkle_plant.bin (1.77 MiB)
- models/plants/periwinkle_plant/textures/periwinkle_plant_nor_gl_1k.jpg (1024x1024)
- models/plants/periwinkle_plant/textures/periwinkle_plant_diff_1k.jpg (1024x1024)
- models/plants/periwinkle_plant/textures/periwinkle_plant_arm_1k.jpg (1024x1024).

### `models/plants/potted_plant_01/potted_plant_01_1k.gltf`

- models/plants/potted_plant_01/potted_plant_01.bin (5.10 MiB)
- models/plants/potted_plant_01/textures/potted_plant_01_pot_nor_gl_1k.jpg (1024x1024)
- models/plants/potted_plant_01/textures/potted_plant_01_pot_diff_1k.jpg (1024x1024)
- models/plants/potted_plant_01/textures/potted_plant_01_pot_rough_1k.jpg (1024x1024)
- models/plants/potted_plant_01/textures/potted_plant_01_leaves_nor_gl_1k.jpg (1024x1024)
- models/plants/potted_plant_01/textures/potted_plant_01_leaves_diff_1k.jpg (1024x1024)
- models/plants/potted_plant_01/textures/potted_plant_01_leaves_rough_1k.jpg (1024x1024).

### `models/rocks/boulder_01/boulder_01_1k.gltf`

- models/rocks/boulder_01/boulder_01.bin (2.80 MiB)
- models/rocks/boulder_01/textures/boulder_01_nor_gl_1k.jpg (1024x1024)
- models/rocks/boulder_01/textures/boulder_01_diff_1k.jpg (1024x1024)
- models/rocks/boulder_01/textures/boulder_01_arm_1k.jpg (1024x1024).

### `models/rocks/coast_rocks_01/coast_rocks_01_1k.gltf`

- models/rocks/coast_rocks_01/coast_rocks_01.bin (18.43 MiB)
- models/rocks/coast_rocks_01/textures/coast_rocks_01_nor_gl_1k.jpg (1024x1024)
- models/rocks/coast_rocks_01/textures/coast_rocks_01_diff_1k.jpg (1024x1024)
- models/rocks/coast_rocks_01/textures/coast_rocks_01_arm_1k.jpg (1024x1024).

### `models/rocks/moon_rock_01/moon_rock_01_1k.gltf`

- models/rocks/moon_rock_01/moon_rock_01.bin (437.66 KiB)
- models/rocks/moon_rock_01/textures/moon_rock_01_nor_gl_1k.jpg (1024x1024)
- models/rocks/moon_rock_01/textures/moon_rock_01_diff_1k.jpg (1024x1024)
- models/rocks/moon_rock_01/textures/moon_rock_01_arm_1k.jpg (1024x1024).

### `models/rocks/rock_moss_set_01/rock_moss_set_01_1k.gltf`

- models/rocks/rock_moss_set_01/rock_moss_set_01.bin (1.40 MiB)
- models/rocks/rock_moss_set_01/textures/rock_moss_set_01_nor_gl_1k.jpg (1024x1024)
- models/rocks/rock_moss_set_01/textures/rock_moss_set_01_diff_1k.jpg (1024x1024)
- models/rocks/rock_moss_set_01/textures/rock_moss_set_01_rough_1k.jpg (1024x1024).

### `models/rocks/sand_rocks_small_01/sand_rocks_small_01_1k.gltf`

- models/rocks/sand_rocks_small_01/sand_rocks_small_01.bin (20.27 MiB)
- models/rocks/sand_rocks_small_01/textures/sand_rocks_small_01_nor_gl_1k.jpg (1024x1024)
- models/rocks/sand_rocks_small_01/textures/sand_rocks_small_01_diff_1k.jpg (1024x1024)
- models/rocks/sand_rocks_small_01/textures/sand_rocks_small_01_arm_1k.jpg (1024x1024).

### `models/trees/fir_sapling/fir_sapling_1k.gltf`

- models/trees/fir_sapling/fir_sapling.bin (20.67 MiB)
- models/trees/fir_sapling/textures/fir_sapling_branches_nor_gl_1k.jpg (1024x1024)
- models/trees/fir_sapling/textures/fir_sapling_branches_diff_1k.jpg (1024x1024)
- models/trees/fir_sapling/textures/fir_sapling_branches_arm_1k.jpg (1024x1024)
- models/trees/fir_sapling/textures/fir_sapling_twigs_nor_gl_1k.jpg (1024x1024)
- models/trees/fir_sapling/textures/fir_sapling_twigs_diff_1k.jpg (1024x1024)
- models/trees/fir_sapling/textures/fir_sapling_twigs_arm_1k.jpg (1024x1024).

### `models/trees/fir_sapling_medium/fir_sapling_medium_1k.gltf`

- models/trees/fir_sapling_medium/fir_sapling_medium.bin (70.72 MiB)
- models/trees/fir_sapling_medium/textures/fir_sapling_medium_branches_nor_gl_1k.jpg (1024x1024)
- models/trees/fir_sapling_medium/textures/fir_sapling_medium_branches_diff_1k.jpg (1024x1024)
- models/trees/fir_sapling_medium/textures/fir_sapling_medium_branches_arm_1k.jpg (1024x1024)
- models/trees/fir_sapling_medium/textures/fir_sapling_medium_twigs_nor_gl_1k.jpg (1024x1024)
- models/trees/fir_sapling_medium/textures/fir_sapling_medium_twigs_diff_1k.jpg (1024x1024)
- models/trees/fir_sapling_medium/textures/fir_sapling_medium_twigs_arm_1k.jpg (1024x1024).

### `models/trees/fir_tree_01/fir_tree_01_1k.gltf`

- models/trees/fir_tree_01/fir_tree_01.bin (456.30 MiB)
- models/trees/fir_tree_01/textures/fir_tree_01_bark_nor_gl_1k.jpg (1024x1024)
- models/trees/fir_tree_01/textures/fir_tree_01_bark_diff_1k.jpg (1024x1024)
- models/trees/fir_tree_01/textures/fir_tree_01_bark_arm_1k.jpg (1024x1024)
- models/trees/fir_tree_01/textures/fir_tree_01_trunk_a_nor_gl_1k.jpg (1024x1024)
- models/trees/fir_tree_01/textures/fir_tree_01_trunk_a_diff_1k.jpg (1024x1024)
- models/trees/fir_tree_01/textures/fir_tree_01_trunk_a_arm_1k.jpg (1024x1024)
- models/trees/fir_tree_01/textures/fir_tree_01_twig_nor_gl_1k.jpg (1024x1024)
- models/trees/fir_tree_01/textures/fir_tree_01_twig_diff_1k.jpg (1024x1024)
- models/trees/fir_tree_01/textures/fir_tree_01_twig_arm_1k.jpg (1024x1024)
- models/trees/fir_tree_01/textures/fir_tree_01_trunk_b_nor_gl_1k.jpg (1024x1024)
- models/trees/fir_tree_01/textures/fir_tree_01_trunk_b_diff_1k.jpg (1024x1024)
- models/trees/fir_tree_01/textures/fir_tree_01_trunk_b_arm_1k.jpg (1024x1024).

### `models/trees/pine_tree_01/pine_tree_01_1k.gltf`

- models/trees/pine_tree_01/pine_tree_01.bin (904.89 MiB)
- models/trees/pine_tree_01/textures/pine_tree_01_bark_nor_gl_1k.jpg (1024x1024)
- models/trees/pine_tree_01/textures/pine_tree_01_bark_diff_1k.jpg (1024x1024)
- models/trees/pine_tree_01/textures/pine_tree_01_bark_arm_1k.jpg (1024x1024)
- models/trees/pine_tree_01/textures/pine_tree_01_trunk_a_nor_gl_1k.jpg (1024x1024)
- models/trees/pine_tree_01/textures/pine_tree_01_trunk_a_diff_1k.jpg (1024x1024)
- models/trees/pine_tree_01/textures/pine_tree_01_trunk_a_arm_1k.jpg (1024x1024)
- models/trees/pine_tree_01/textures/pine_tree_01_twig_nor_gl_1k.jpg (1024x1024)
- models/trees/pine_tree_01/textures/pine_tree_01_twig_diff_1k.jpg (1024x1024)
- models/trees/pine_tree_01/textures/pine_tree_01_twig_arm_1k.jpg (1024x1024)
- models/trees/pine_tree_01/textures/pine_tree_01_trunk_b_nor_gl_1k.jpg (1024x1024)
- models/trees/pine_tree_01/textures/pine_tree_01_trunk_b_diff_1k.jpg (1024x1024)
- models/trees/pine_tree_01/textures/pine_tree_01_trunk_b_arm_1k.jpg (1024x1024).

### `models/trees/tree_small_02/tree_small_02_1k.gltf`

- models/trees/tree_small_02/tree_small_02.bin (90.70 MiB)
- models/trees/tree_small_02/textures/tree_small_02_branch_nor_gl_1k.jpg (1024x1024)
- models/trees/tree_small_02/textures/tree_small_02_branch_diff_1k.jpg (1024x1024)
- models/trees/tree_small_02/textures/tree_small_02_branch_arm_1k.jpg (1024x1024)
- models/trees/tree_small_02/textures/tree_small_02_leaves_nor_gl_1k.jpg (1024x1024)
- models/trees/tree_small_02/textures/tree_small_02_leaves_diff_1k.jpg (1024x1024)
- models/trees/tree_small_02/textures/tree_small_02_leaves_arm_1k.jpg (1024x1024)
- models/trees/tree_small_02/textures/tree_small_02_nor_gl_1k.jpg (1024x1024)
- models/trees/tree_small_02/textures/tree_small_02_diff_1k.jpg (1024x1024)
- models/trees/tree_small_02/textures/tree_small_02_arm_1k.jpg (1024x1024).

## Findings

- All 18 glTF files parsed successfully.
- All local buffer and image dependencies resolve. No missing dependencies were found.
- No model contains animations.
- All model texture files are 1K JPGs. The model packages use diffuse, normal, and either ARM (AO/roughness/metallic) or roughness maps.
- The large conifer files are `models/trees/fir_tree_01/fir_tree_01.bin` and `models/trees/pine_tree_01/pine_tree_01.bin`; their size is caused by geometry buffer payloads, not texture resolution. The audit keeps file size separate from vertex/triangle counts.
- `fir_sapling_medium.bin` and `tree_small_02.bin` are also comparatively large and should be profiled before dense instancing.
- The source tree packages are already 1K textured glTF downloads. They need geometry LOD generation and GLB packaging for production, but no safe geometry rewrite was performed without Blender or a validated glTF optimizer.

## Material audit

- `textures/ground/Ground074_1K-JPG.zip` — 9.31 MiB archive; extracted maps: .
- `textures/bark/Bark015_1K-JPG.zip` — 9.28 MiB archive; extracted maps: .
- `textures/rocks/Rock035_1K-JPG.zip` — 9.11 MiB archive; extracted maps: .
- `textures/foliage/Moss001_1K-JPG.zip` — 10.51 MiB archive; extracted maps: .

## HDRI audit

- `hdri/dikhololo_sunset_1k.hdr` — 1.38 MiB Radiance HDR; preserved as the original 1K environment file.
- `hdri/sunset_forest_1k.hdr` — 1.76 MiB Radiance HDR; preserved as the original 1K environment file.

## Optimization status

- Geometry optimization: pending external Blender or glTF optimizer validation.
- Texture optimization: originals are preserved at 1K; no lossy recompression or KTX2 conversion was performed without a KTX2 encoder.
- GLB conversion: pending. The source glTF packages remain the validated fallback.
- LOD0/LOD1/LOD2: not generated because decimation without visual inspection could damage foliage silhouettes and alpha-card geometry.
- Recommended next step: install/use Blender in a separate environment, generate GLB plus LOD copies, then validate each output before replacing any loader references.
