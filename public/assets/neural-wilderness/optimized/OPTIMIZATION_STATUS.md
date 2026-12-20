# Optimized Asset Staging

This directory is a source-preserving staging layer, not a claim that geometry
has already been decimated or converted. Blender and a glTF optimizer were not
available in the workspace, so model and texture entries are symlinks to the
verified original files. The originals remain untouched and are the source of
truth.

The audited downloads already use 1K textures. No texture downscaling was
necessary, and no KTX2 encoder was available. Geometry LOD generation and GLB
conversion remain pending a Blender/glTF-tool pass. Do not edit a staged model
in place; create a real copied output before applying transforms or decimation.

The audit and per-model measurements are in `../documentation/ASSET_AUDIT.md`.
