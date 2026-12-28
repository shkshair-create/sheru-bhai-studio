# Rangrez texture sourcing manifest

These six CC0 source sets are selected for import. This page is not a claim that their binary maps are vendored or render-tested yet.

| Shelf ID | Asset and credit | License |
| --- | --- | --- |
| wood | [Wood Floor](https://polyhaven.com/a/wood_floor) — Dimitrios Savva / Poly Haven | [CC0](https://polyhaven.com/license) |
| stone | [Rock030](https://ambientcg.com/view?id=Rock030) — ambientCG | [CC0](https://docs.ambientcg.com/license/) |
| metal | [Rusty Metal Sheet](https://polyhaven.com/a/rusty_metal_sheet) — Poly Haven | [CC0](https://polyhaven.com/license) |
| marble | [Marble006](https://ambientcg.com/view?id=Marble006) — ambientCG | [CC0](https://docs.ambientcg.com/license/) |
| fabric | [Fabric001](https://ambientcg.com/view?id=Fabric001) — ambientCG | [CC0](https://docs.ambientcg.com/license/) |
| brick | [Bricks001](https://ambientcg.com/view?id=Bricks001) — ambientCG | [CC0](https://docs.ambientcg.com/license/) |

Use provider-supplied 1K maps for the first mobile QA batch, without recompressing them. Stage the original files on the approved shelf before committing. Record exact filenames, resolution and map semantics per asset after unpacking. Select OpenGL normals, use sRGB only for base color, and use linear data for roughness, metalness and AO. If using Poly Haven ARM, map R to AO, G to roughness, B to metalness. Keep dielectric presets nonmetallic; check that rust and paint are not treated as bare metal.
