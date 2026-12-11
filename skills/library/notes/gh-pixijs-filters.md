# PixiJS 内置与自定义滤镜

原条目 pixijs-filters · 作者 @pixijs

根据效果范围和输出后端选择滤镜，检查滤镜边距与性能。

## 何时使用

给 2D 画面叠加模糊、调色或定制后处理时，需要兼顾渲染开销。

## 操作要点

1. 先用内置滤镜确认方向。多个对象共享效果时挂在共同容器，限制处理区域。
2. 自定义时准备与目标后端匹配的程序和输入资源，按实际边缘范围设置 filterArea 或 padding。
3. 涉及背景参与计算的滤镜，在 WebGL 端按需启用后台缓冲，复测无此能力的设备。

## 验收检查

对比调整前后的帧时间，检查裁切、半透明边缘、高 DPI 和窗口缩放。

## 来源

依据 SkillForge 收录指南整理 · gh-pixijs-filters

上游仓库 pixijs/pixijs-skills · 版本 d87a2c50b5ab022e60365827854923bd9d1de48f
文件 skills/pixijs/references/filters.md · MIT

[上游 Markdown](../original/pixijs-pixijs-skills/gh-pixijs-filters.md) · [许可](../original/pixijs-pixijs-skills/LICENSE.txt)
