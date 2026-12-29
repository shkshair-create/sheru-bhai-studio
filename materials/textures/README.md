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

## Imported 1K map inventory

| Material | Role | Shelf path | Bytes |
| --- | --- | --- | ---: |
| wood | baseColor | `materials/textures/wood/wood_floor_diff_1k.jpg` | 734493 |
| wood | normal | `materials/textures/wood/wood_floor_nor_gl_1k.jpg` | 423303 |
| wood | roughness | `materials/textures/wood/wood_floor_rough_1k.jpg` | 527754 |
| wood | arm | `materials/textures/wood/wood_floor_arm_1k.jpg` | 447855 |
| metal | baseColor | `materials/textures/metal/rusty_metal_sheet_diff_1k.jpg` | 793031 |
| metal | normal | `materials/textures/metal/rusty_metal_sheet_nor_gl_1k.jpg` | 409291 |
| metal | roughness | `materials/textures/metal/rusty_metal_sheet_rough_1k.jpg` | 626838 |
| metal | arm | `materials/textures/metal/rusty_metal_sheet_arm_1k.jpg` | 732574 |
| stone | baseColor | `materials/textures/stone/Rock030_1K-JPG_Color.jpg` | 1483352 |
| stone | normal | `materials/textures/stone/Rock030_1K-JPG_NormalGL.jpg` | 2528233 |
| stone | roughness | `materials/textures/stone/Rock030_1K-JPG_Roughness.jpg` | 669875 |
| stone | ao | `materials/textures/stone/Rock030_1K-JPG_AmbientOcclusion.jpg` | 568556 |
| marble | baseColor | `materials/textures/marble/Marble006_1K-JPG_Color.jpg` | 1239605 |
| marble | normal | `materials/textures/marble/Marble006_1K-JPG_NormalGL.jpg` | 342803 |
| marble | roughness | `materials/textures/marble/Marble006_1K-JPG_Roughness.jpg` | 517036 |
| fabric | baseColor | `materials/textures/fabric/Fabric001_1K-JPG_Color.jpg` | 1010706 |
| fabric | normal | `materials/textures/fabric/Fabric001_1K-JPG_NormalGL.jpg` | 1381923 |
| fabric | roughness | `materials/textures/fabric/Fabric001_1K-JPG_Roughness.jpg` | 632626 |
| brick | baseColor | `materials/textures/brick/Bricks001_1K-JPG_Color.jpg` | 895575 |
| brick | normal | `materials/textures/brick/Bricks001_1K-JPG_NormalGL.jpg` | 977022 |
| brick | roughness | `materials/textures/brick/Bricks001_1K-JPG_Roughness.jpg` | 400736 |


## Studio World material QA

- [PBR registry and swatches — R01](studio-world-pbr-qa-r01.md)
