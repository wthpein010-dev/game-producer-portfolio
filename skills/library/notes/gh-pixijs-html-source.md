# HTML 内容用作纹理

原条目 pixijs-html-source · 作者 @pixijs

区分实时 HTML 画面与静态快照，先检测目标浏览器支持。

## 何时使用

把浏览器 DOM 的视觉作为纹理使用，同时适配实验性平台能力。

## 操作要点

1. 探测 HTMLSource 依赖的浏览器 API 和 Pixi 扩展，准备普通 DOM 或静态资源回退。
2. 持续更新的元素使用实时来源并安排 requestPaint，单帧展示可使用一次快照。
3. 遵守画布与元素的层级要求，关闭快照前确认其纹理没有其他使用者。

## 验收检查

在支持和缺失 API 的浏览器中测试移动及内容更新，检查回退路径。

## 来源

依据 SkillForge 收录指南整理 · gh-pixijs-html-source

上游仓库 pixijs/pixijs-skills · 版本 d87a2c50b5ab022e60365827854923bd9d1de48f
文件 skills/pixijs/references/html-source.md · MIT

[上游 Markdown](../original/pixijs-pixijs-skills/gh-pixijs-html-source.md) · [许可](../original/pixijs-pixijs-skills/LICENSE.txt)
