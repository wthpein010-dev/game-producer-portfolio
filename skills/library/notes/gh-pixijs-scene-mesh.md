# PixiJS 网格对象

原条目 pixijs-scene-mesh · 作者 @pixijs

在平面、绳索、透视和自定义几何体之间选择，安排顶点数据。

## 何时使用

要表现扭曲旗帜、绳索、透视图片或需要自定义顶点的特殊精灵。

## 操作要点

1. 按变形需要选择 MeshPlane、MeshRope、MeshPerspective 或自定义 MeshGeometry。
2. 在几何体上组织顶点、UV、索引和拓扑，便于控制纹理方向及变形范围。
3. 多个对象整体变换时由 Container 包住叶网格。性能受影响时检查网格尺寸和合批条件。

## 验收检查

实现一个可调控制点的测试构件，缩放或反转后检查三角面、纹理边缘和定位。

## 来源

依据 SkillForge 收录指南整理 · gh-pixijs-scene-mesh

上游仓库 pixijs/pixijs-skills · 版本 d87a2c50b5ab022e60365827854923bd9d1de48f
文件 skills/pixijs/references/scene-mesh.md · MIT

[上游 Markdown](../original/pixijs-pixijs-skills/gh-pixijs-scene-mesh.md) · [许可](../original/pixijs-pixijs-skills/LICENSE.txt)
