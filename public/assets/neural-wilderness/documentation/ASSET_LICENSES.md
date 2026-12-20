# NEURAL WILDERNESS Asset Collection

Collection date: 2026-11-15

This collection contains only files downloaded from publicly accessible official
asset pages or their documented download endpoints. Original archives are kept
alongside extracted texture maps. No React, Vite, TypeScript, CSS, or
application files were changed.

The technical audit, geometry counts, texture dimensions, dependency checks,
and optimization status are recorded in
[`ASSET_AUDIT.md`](./ASSET_AUDIT.md). The source-preserving staging layout is
under [`../optimized/`](../optimized/).

The Phase 2.1 pilot results and generated GLB manifest are recorded in
[`OPTIMIZATION_REPORT_PHASE_2_1.md`](./OPTIMIZATION_REPORT_PHASE_2_1.md) and
[`ASSET_MANIFEST_PHASE_2_1.json`](./ASSET_MANIFEST_PHASE_2_1.json).

## Downloaded assets

### Models — Poly Haven

Poly Haven model pages identify these assets as CC0. The downloads are the
official 1K glTF packages, including the linked `.bin` geometry and texture
files. Poly Haven's API does not expose a creator field for these model records;
the source page is the authoritative attribution page.

| Category | Asset | Downloaded path | Source |
| --- | --- | --- | --- |
| Trees | Fir Sapling | `models/trees/fir_sapling/` | https://polyhaven.com/a/fir_sapling |
| Trees | Fir Sapling Medium | `models/trees/fir_sapling_medium/` | https://polyhaven.com/a/fir_sapling_medium |
| Trees | Fir Tree 01 | `models/trees/fir_tree_01/` | https://polyhaven.com/a/fir_tree_01 |
| Trees | Pine Tree 01 | `models/trees/pine_tree_01/` | https://polyhaven.com/a/pine_tree_01 |
| Trees | Tree Small 02 | `models/trees/tree_small_02/` | https://polyhaven.com/a/tree_small_02 |
| Plants | Fern 02 | `models/plants/fern_02/` | https://polyhaven.com/a/fern_02 |
| Plants | Nettle Plant | `models/plants/nettle_plant/` | https://polyhaven.com/a/nettle_plant |
| Plants | Dandelion 01 | `models/plants/dandelion_01/` | https://polyhaven.com/a/dandelion_01 |
| Plants | Periwinkle Plant | `models/plants/periwinkle_plant/` | https://polyhaven.com/a/periwinkle_plant |
| Plants | Flower Gazania | `models/plants/flower_gazania/` | https://polyhaven.com/a/flower_gazania |
| Plants | Calathea Orbifolia 01 | `models/plants/calathea_orbifolia_01/` | https://polyhaven.com/a/calathea_orbifolia_01 |
| Plants | Anthurium Botany 01 | `models/plants/anthurium_botany_01/` | https://polyhaven.com/a/anthurium_botany_01 |
| Plants | Potted Plant 01 | `models/plants/potted_plant_01/` | https://polyhaven.com/a/potted_plant_01 |
| Rocks | Boulder 01 | `models/rocks/boulder_01/` | https://polyhaven.com/a/boulder_01 |
| Rocks | Moon Rock 01 | `models/rocks/moon_rock_01/` | https://polyhaven.com/a/moon_rock_01 |
| Rocks | Coast Rocks 01 | `models/rocks/coast_rocks_01/` | https://polyhaven.com/a/coast_rocks_01 |
| Rocks | Rock Moss Set 01 | `models/rocks/rock_moss_set_01/` | https://polyhaven.com/a/rock_moss_set_01 |
| Rocks | Sand Rocks Small 01 | `models/rocks/sand_rocks_small_01/` | https://polyhaven.com/a/sand_rocks_small_01 |

**License:** CC0 1.0 Universal. No attribution is required, although crediting
Poly Haven is recommended.

### PBR materials — ambientCG

ambientCG publishes these materials under its Public Domain license. Each
download is a 1K JPG PBR archive; the archive and extracted maps are both
preserved.

| Category | Asset | Downloaded files | Source |
| --- | --- | --- | --- |
| Ground | Ground 074 | `textures/ground/Ground074_1K-JPG.zip` and `textures/ground/Ground074/` | https://ambientcg.com/view?id=Ground074 |
| Bark | Bark 015 | `textures/bark/Bark015_1K-JPG.zip` and `textures/bark/Bark015/` | https://ambientcg.com/view?id=Bark015 |
| Rocks | Rock 035 | `textures/rocks/Rock035_1K-JPG.zip` and `textures/rocks/Rock035/` | https://ambientcg.com/view?id=Rock035 |
| Foliage | Moss 001 | `textures/foliage/Moss001_1K-JPG.zip` and `textures/foliage/Moss001/` | https://ambientcg.com/view?id=Moss001 |

**License:** Public Domain (ambientCG). No attribution is required.

### HDRI environments — Poly Haven

| Asset | Downloaded path | Source | License |
| --- | --- | --- | --- |
| Sunset Forest, 1K HDR | `hdri/sunset_forest_1k.hdr` | https://polyhaven.com/a/sunset_forest | CC0 1.0 |
| Dikhololo Sunset, 1K HDR | `hdri/dikhololo_sunset_1k.hdr` | https://polyhaven.com/a/dikhololo_sunset | CC0 1.0 |

Creator names shown on the Poly Haven pages should be retained if a future
credits page is added. CC0 does not require attribution.

## Verification report

- 18 glTF model entry points were downloaded and verified as readable JSON.
- Model categories: 5 trees, 8 plants, and 5 rocks.
- Every inspected glTF contains linked geometry and image references.
- Animation count is zero for every inspected model.
- Mesh counts range from 1 to 8. The trees are the heaviest assets and should
  be tested before using many instances.
- The model packages contain their linked texture files; no missing texture
  references were found during the download pass.
- The four material archives contain color, ambient occlusion, displacement,
  normal, and roughness maps. The extracted maps are 1K JPG assets.
- HDRI files are present and non-empty. They are 1K `.hdr` files suitable for
  initial environment lighting.
- No downloaded asset was converted or overwritten. No Blender executable was
  found or used.

## Not downloaded automatically

These categories are still missing from the collection:

- Ancient ruins: 0/2–3
- Mushrooms: 0/3–5
- Glowing crystals: 0/2–4
- Fantasy props: 0/3–5
- Additional ground materials: 1/3–5 target slots are filled by Ground 074
- Additional HDRIs: 2/2–3 target slots are filled

The following official sources require a manual download or asset-by-asset
license review, so no files were guessed or bypassed:

- **Quaternius:** the [Stylized Nature MegaKit](https://quaternius.com/packs/stylizednaturemegakit.html)
  is CC0 and exposes a free Standard download through its official
  [Itch.io page](https://quaternius.itch.io/stylized-nature-megakit). Open the
  page, choose **Download Now**, and save the Standard ZIP into a temporary
  location. Extract only the glTF assets needed for this project into
  `models/`; the Pro and Source versions require payment.
- **Kenney:** the [Nature Kit](https://kenney.nl/assets/nature-kit) is CC0.
  Use the page's **Download** button and place selected model files under
  `models/`. The page's inline download flow did not expose a stable public
  archive URL for a non-browser request.
- **Sketchfab:** use the [free 3D models page](https://sketchfab.com/features/free-3d-models),
  open an individual model, confirm its exact Creative Commons license and
  attribution requirements, then use that model's official Download button.
  “Free” alone is not sufficient license evidence.
- **OpenGameArt:** use [OpenGameArt](https://opengameart.org/), confirm the
  asset's individual license and attribution terms, then use its official
  download control. No asset was selected without a category-specific license
  review.

## Recommended first-pass scene set

Use `fir_tree_01`, `pine_tree_01`, `tree_small_02`, `fern_02`,
`periwinkle_plant`, `rock_moss_set_01`, and `boulder_01` as the first forest
composition. Combine the Ground 074 and Moss 001 material maps with
`sunset_forest_1k.hdr`; use `Bark015` only on close-up trunks because the
current model textures already provide bark materials.

## Optimization notes

The original model downloads are intentionally untouched. The two large
conifer geometry binaries should be optimized into separate copies before
shipping a production build, ideally by reducing geometry and converting
textures to a web-friendly format while preserving UVs and alpha maps. Keep
the original directories as the source-of-truth files.
