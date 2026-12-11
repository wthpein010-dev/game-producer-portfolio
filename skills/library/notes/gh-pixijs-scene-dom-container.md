# 画布中的原生 HTML

原条目 pixijs-scene-dom-container · 作者 @pixijs

将表单等 DOM 元素跟随 PixiJS 场景位移，同时检查交互和浏览器支持。

## 何时使用

网页游戏或互动视频需要输入、视频控件等原生网页能力，同时保留画布内的场景定位。

## 操作要点

1. 在需要的位置挂入 DOMContainer，设置锚点、缩放和透明度。
2. 通过 DOM 和 CSS 设置输入框或视频样式，使用外层容器管理额外图形。
3. 切换页面或场景时同步隐藏或销毁元素，保持原生控件与画布生命周期一致。

## 验收检查

缩放或移动场景后复核输入框位置，切场后检查原元素是否仍可聚焦。

## 来源

依据 SkillForge 收录指南整理 · gh-pixijs-scene-dom-container

上游仓库 pixijs/pixijs-skills · 版本 d87a2c50b5ab022e60365827854923bd9d1de48f
文件 skills/pixijs/references/scene-dom-container.md · MIT

[上游 Markdown](../original/pixijs-pixijs-skills/gh-pixijs-scene-dom-container.md) · [许可](../original/pixijs-pixijs-skills/LICENSE.txt)
