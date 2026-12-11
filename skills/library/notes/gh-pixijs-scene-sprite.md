# PixiJS 精灵与帧动画

原条目 pixijs-scene-sprite · 作者 @pixijs

根据静态贴图、帧序列或九宫格需求选择显示对象，检查锚点。

## 何时使用

设计普通精灵、帧序列或可伸缩边框，需要选对 PixiJS v8 对象类型。

## 操作要点

1. 加载纹理后绑定 Sprite，逐帧图集用 AnimatedSprite，可拉伸边框用 NineSliceSprite。
2. 图像上的归一化定位用 anchor，节点坐标偏移依赖 pivot。操作旋转或缩放前标记预期中心。
3. 需要对子对象整体变换时以 Container 为父，精灵作为叶节点。

## 验收检查

测试不同宽高、角色旋转、动画末帧与缺失纹理，确认样式、对齐和回退画面。

## 来源

依据 SkillForge 收录指南整理 · gh-pixijs-scene-sprite

上游仓库 pixijs/pixijs-skills · 版本 d87a2c50b5ab022e60365827854923bd9d1de48f
文件 skills/pixijs/references/scene-sprite.md · MIT

[上游 Markdown](../original/pixijs-pixijs-skills/gh-pixijs-scene-sprite.md) · [许可](../original/pixijs-pixijs-skills/LICENSE.txt)
