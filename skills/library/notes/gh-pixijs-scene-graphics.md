# PixiJS 矢量绘制

原条目 pixijs-scene-graphics · 作者 @pixijs

将形状定义与填充、描边组合，处理路径、孔洞与重复样式。

## 何时使用

需要程序化绘制 HUD 图形、动态图标、有洞遮罩或可复用矢量轮廓。

## 操作要点

1. 先积累闭合路径，再给路径施加填充或描边。将洞画成独立形状，应用 cut 后检查画面。
2. 多处使用相同几何时可以共享 GraphicsContext，区分实例特有的变形与共享路径。
3. 只变化透明度或颜色时优先调整已有对象。频繁重建复杂路径前先测帧耗时。

## 验收检查

用放大与缩小两种比例观察路径边缘、孔洞和点击区域，删除实例后检查共享图形。

## 来源

依据 SkillForge 收录指南整理 · gh-pixijs-scene-graphics

上游仓库 pixijs/pixijs-skills · 版本 d87a2c50b5ab022e60365827854923bd9d1de48f
文件 skills/pixijs/references/scene-graphics.md · MIT

[上游 Markdown](../original/pixijs-pixijs-skills/gh-pixijs-scene-graphics.md) · [许可](../original/pixijs-pixijs-skills/LICENSE.txt)
