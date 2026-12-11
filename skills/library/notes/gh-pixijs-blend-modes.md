# PixiJS 混合模式

原条目 pixijs-blend-modes · 作者 @pixijs

区分常见叠加模式和高级混合，检查绘制顺序及批次影响。

## 何时使用

给贴图、光效或半透明界面选择合成规则时，需要关注批次数和高分屏表现。

## 操作要点

1. 从标准透明或加色模式开始，需其他叠色效果时再加载高级混合扩展。
2. 同层相邻对象尽量共用混合模式，重排前确认遮挡。需读取已绘画面时检查 useBackBuffer。
3. 从 v7 迁移用 v8 对应的模式名称及插件选项，并核对设备像素比与画布裁切。

## 验收检查

保存两种模式的同屏对照，测绘制批次并检查不同分辨率下叠色效果。

## 来源

依据 SkillForge 收录指南整理 · gh-pixijs-blend-modes

上游仓库 pixijs/pixijs-skills · 版本 d87a2c50b5ab022e60365827854923bd9d1de48f
文件 skills/pixijs/references/blend-modes.md · MIT

[上游 Markdown](../original/pixijs-pixijs-skills/gh-pixijs-blend-modes.md) · [许可](../original/pixijs-pixijs-skills/LICENSE.txt)
