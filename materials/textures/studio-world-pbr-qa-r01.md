# Studio World — PBR registry and swatch QA R01

Source previews, not shader renders. Existing texture assets and runtime wiring are unchanged.

**Import contract for every set:** Base Color = sRGB; Roughness, AO and Normal = Linear / Non-Color. Default tangent normals: OpenGL +Y. Use DirectX −Y only where required; do not invert twice. Use neutral white AO if none is supplied. Seeds are targets, not measured values; preserve spatial variation.

| CC0 source ID | Coverage (m) | Roughness seed | Source swatch |
|---|---|---|---|
| [Asphalt002](https://ambientcg.com/view?id=Asphalt002) | 2 × 2 provisional | 0.75–0.95 | ![Asphalt002 preview](https://acg-media.struffelproductions.com/file/ambientCG-Web/media/thumbnail/256-PNG/Asphalt002.png) |
| [Rock030](https://ambientcg.com/view?id=Rock030) | 2 × 2 provisional | 0.65–0.90 | ![Rock030 preview](https://acg-media.struffelproductions.com/file/ambientCG-Web/media/thumbnail/256-PNG/Rock030.png) |
| [Wood049](https://ambientcg.com/view?id=Wood049) | 0.80 × 0.80 published | 0.35–0.55 sealed | ![Wood049 preview](https://acg-media.struffelproductions.com/file/ambientCG-Web/media/thumbnail/256-PNG/Wood049.png) |
| [LeafSet017](https://ambientcg.com/view?id=LeafSet017) | 0.25 × 0.25 atlas, not tile | 0.45–0.70 | ![LeafSet017 preview](https://acg-media.struffelproductions.com/file/ambientCG-Web/media/thumbnail/256-PNG/LeafSet017.png) |
| [Metal032](https://ambientcg.com/view?id=Metal032) | 1 × 1 provisional | 0.25–0.45 | ![Metal032 preview](https://acg-media.struffelproductions.com/file/ambientCG-Web/media/thumbnail/256-PNG/Metal032.png) |

## Exact pathway identity — held, not substituted

[Stone Pathway 02](https://polyhaven.com/a/stone_pathway_02) is Poly Haven asset `stone_pathway_02` by Amal Kumar, CC0, listed 2 m wide. No matching ambientCG ID was verified. [ambientCG Pathway002](https://ambientcg.com/view?id=Pathway002) is a different dirt/mud material, about 3 × 1.5 m. No pathway texture is added.

## Next round — in-engine QA

Use meter-grid coverage, neutral and grazing light, correct tangent normal orientation and leaf alpha. Check metal reflectance and keep grip independent of roughness. Concrete 0.65–0.85 remains reserved for a concrete asset.
