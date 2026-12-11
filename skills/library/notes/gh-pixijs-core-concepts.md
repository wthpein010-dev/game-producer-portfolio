# PixiJS 渲染器原理

原条目 pixijs-core-concepts · 作者 @pixijs

理解后端、渲染系统和管线的分工，按设备能力选择后端。

## 何时使用

遇到 WebGL 和 WebGPU 差异、Worker 渲染环境或底层渲染输出问题。

## 操作要点

1. 将首选后端作为请求，初始化完成后再读取实际后端与能力。
2. 移植到 Worker 或非默认 DOM 环境时，先设置相应 DOMAdapter，再启动应用。
3. 用独立容器复现，把问题缩到后端初始化、资源创建、绘制管线或渲染循环之一。

## 验收检查

在两种目标环境运行同一场景，返回可识别的后端、帧输出与失败信息。

## 来源

依据 SkillForge 收录指南整理 · gh-pixijs-core-concepts

上游仓库 pixijs/pixijs-skills · 版本 d87a2c50b5ab022e60365827854923bd9d1de48f
文件 skills/pixijs/references/core-concepts.md · MIT

[上游 Markdown](../original/pixijs-pixijs-skills/gh-pixijs-core-concepts.md) · [许可](../original/pixijs-pixijs-skills/LICENSE.txt)
