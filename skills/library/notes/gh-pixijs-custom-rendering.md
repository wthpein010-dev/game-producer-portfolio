# PixiJS 自定义着色器

原条目 pixijs-custom-rendering · 作者 @pixijs

明确 Shader 的纹理和参数资源，为目标渲染后端准备对应实现。

## 何时使用

已有显示节点及内置效果无法表达画面，需要接入自定义着色器、纹理和参数。

## 操作要点

1. 确定支持 WebGL、WebGPU 或两种后端，按目标准备程序及最小可绘制几何体。
2. 把颜色等数值放在有类型的 UniformGroup，把纹理及采样器设为独立资源。
3. 运行时只改发生变化的参数。多个相似对象合批前先用性能基线衡量收益。

## 验收检查

用实际后端分别跑纹理切换和连续参数更新，检查错误日志与画面一致性。

## 来源

依据 SkillForge 收录指南整理 · gh-pixijs-custom-rendering

上游仓库 pixijs/pixijs-skills · 版本 d87a2c50b5ab022e60365827854923bd9d1de48f
文件 skills/pixijs/references/custom-rendering.md · MIT

[上游 Markdown](../original/pixijs-pixijs-skills/gh-pixijs-custom-rendering.md) · [许可](../original/pixijs-pixijs-skills/LICENSE.txt)
