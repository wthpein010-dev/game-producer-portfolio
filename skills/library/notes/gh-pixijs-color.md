# PixiJS 颜色转换

原条目 pixijs-color · 作者 @pixijs

统一输入颜色的处理方式，按材质或 UI 需要转换数字、数组和字符串。

## 何时使用

统一编辑器、CSS 与渲染着色系统使用的颜色格式。

## 操作要点

1. 确定传入格式，转换前用 Color 的解析和验证接口检查无效输入。
2. 区分 0 到 1 分量数组与 0 到 255 字节格式，跨纹理、材质和 UI 时显式转换。
3. 频繁调用的路径可复用缓冲区。用共享 Color 临时运算时，复制需要长期保存的数据。

## 验收检查

用纯色、半透明色和异常输入跑往返转换，核对 alpha 及 GPU 读取值。

## 来源

依据 SkillForge 收录指南整理 · gh-pixijs-color

上游仓库 pixijs/pixijs-skills · 版本 d87a2c50b5ab022e60365827854923bd9d1de48f
文件 skills/pixijs/references/color.md · MIT

[上游 Markdown](../original/pixijs-pixijs-skills/gh-pixijs-color.md) · [许可](../original/pixijs-pixijs-skills/LICENSE.txt)
