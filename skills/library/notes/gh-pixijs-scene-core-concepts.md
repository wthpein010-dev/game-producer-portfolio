# PixiJS 场景图

原条目 pixijs-scene-core-concepts · 作者 @pixijs

按容器和叶子节点组织显示层级，明确渲染顺序和局部坐标。

## 何时使用

定位游戏对象在错误层级显示、变换不对、遮罩失效或生命周期异常。

## 操作要点

1. 按场景图检查 Container 中的子对象顺序，分开看本地坐标和继承后的世界坐标。
2. 确认子项排列和排序开关。大组重复变换可评估 render group，同时比较绘制次数。
3. 分别测试 visibility、alpha、culling 和 mask 的效果，销毁根对象前明确子资源的归属。

## 验收检查

准备嵌套容器、两项重叠内容和一个遮罩样例，确认绘制顺序、点击坐标和销毁行为。

## 来源

依据 SkillForge 收录指南整理 · gh-pixijs-scene-core-concepts

上游仓库 pixijs/pixijs-skills · 版本 d87a2c50b5ab022e60365827854923bd9d1de48f
文件 skills/pixijs/references/scene-core-concepts.md · MIT

[上游 Markdown](../original/pixijs-pixijs-skills/gh-pixijs-scene-core-concepts.md) · [许可](../original/pixijs-pixijs-skills/LICENSE.txt)
