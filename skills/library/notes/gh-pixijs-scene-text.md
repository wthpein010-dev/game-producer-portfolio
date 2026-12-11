# PixiJS 文本渲染

原条目 pixijs-scene-text · 作者 @pixijs

在普通文字、位图字体和 HTML 文本之间按样式及更新频率选择。

## 何时使用

菜单标题、计分、倒计时和富文本对渲染方式的要求不同。

## 操作要点

1. 普通标题和说明用 Text，计分或计时等频繁更新的文字优先评估 BitmapText。
2. 需要较复杂的 HTML 排版时选 HTMLText，需要逐字动画时用 SplitText。
3. 预先确认字体资源和字形覆盖，用容器编排多个文字对象。

## 验收检查

启动计时与计分，在目标分辨率下核对字形、排版和更新代价。

## 来源

依据 SkillForge 收录指南整理 · gh-pixijs-scene-text

上游仓库 pixijs/pixijs-skills · 版本 d87a2c50b5ab022e60365827854923bd9d1de48f
文件 skills/pixijs/references/scene-text.md · MIT

[上游 Markdown](../original/pixijs-pixijs-skills/gh-pixijs-scene-text.md) · [许可](../original/pixijs-pixijs-skills/LICENSE.txt)
