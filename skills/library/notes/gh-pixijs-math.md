# PixiJS 坐标与几何

原条目 pixijs-math · 作者 @pixijs

用点、矩阵和基础几何形状处理局部坐标转换与命中判定。

## 何时使用

需要将指针位置映射到嵌套场景，或按几何形状处理命中和布局。

## 操作要点

1. 点坐标用 Point 或 ObservablePoint，观测型属性通过可触发回调的接口更新。
2. 对嵌套变换用 Container 的 toLocal 和 toGlobal，先明确输入点属于哪一层。
3. 按形状需求选择矩形、圆或多边形。需要额外几何扩展时加载 math-extras。

## 验收检查

在同一点执行局部到全局再返回局部，容许浮点误差，同时核对边界命中样本。

## 来源

依据 SkillForge 收录指南整理 · gh-pixijs-math

上游仓库 pixijs/pixijs-skills · 版本 d87a2c50b5ab022e60365827854923bd9d1de48f
文件 skills/pixijs/references/math.md · MIT

[上游 Markdown](../original/pixijs-pixijs-skills/gh-pixijs-math.md) · [许可](../original/pixijs-pixijs-skills/LICENSE.txt)
