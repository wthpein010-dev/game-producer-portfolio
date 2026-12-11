# 网页游戏资源分包

原条目 pixijs-assets · 作者 @pixijs

按场景分组加载，用进度事件、下一关预载和离场清理控节奏。

## 何时使用

用 PixiJS 做多关卡或多场景项目，需要把首屏素材与后续资源分开加载。

## 操作要点

1. 用资源清单给各场景定义独立的 bundle，并把共用资源单独归组。
2. 前台加载当前关卡并反馈进度，在空闲时后台预载下一关。
3. 离开关卡后，确认其他界面已无引用，再卸载对应资源。

## 验收检查

走一遍首次进关、下一关、返回已离开的关卡，核对进度完成与贴图是否正常。

## 来源

依据 SkillForge 收录指南整理 · gh-pixijs-assets

上游仓库 pixijs/pixijs-skills · 版本 d87a2c50b5ab022e60365827854923bd9d1de48f
文件 skills/pixijs/references/assets.md · MIT

[上游 Markdown](../original/pixijs-pixijs-skills/gh-pixijs-assets.md) · [许可](../original/pixijs-pixijs-skills/LICENSE.txt)
