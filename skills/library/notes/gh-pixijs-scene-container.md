# PixiJS 容器与变换

原条目 pixijs-scene-container · 作者 @pixijs

用容器管理父子变换、显示顺序与可见性，准确区分容器和叶子对象。

## 何时使用

多个显示对象组成一组，需要统一移动、排序或支持舞台与局部坐标转换。

## 操作要点

1. 建立 Container 接收子项，Sprite 等显示对象保留为叶节点。多个子项共用变换时改父容器坐标。
2. 默认按子项顺序绘制。有深度变化时开 sortableChildren 配合 zIndex，避免对稳定列表逐帧排序。
3. 用 toLocal 和 toGlobal 转换坐标，区分局部与世界边界，移除父容器时决定是否回收子项。

## 验收检查

测试多层缩放下的输入坐标、排序后的绘制顺序和单独删除子项的行为。

## 来源

依据 SkillForge 收录指南整理 · gh-pixijs-scene-container

上游仓库 pixijs/pixijs-skills · 版本 d87a2c50b5ab022e60365827854923bd9d1de48f
文件 skills/pixijs/references/scene-container.md · MIT

[上游 Markdown](../original/pixijs-pixijs-skills/gh-pixijs-scene-container.md) · [许可](../original/pixijs-pixijs-skills/LICENSE.txt)
