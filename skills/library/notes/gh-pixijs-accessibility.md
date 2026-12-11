# 画布交互的无障碍

原条目 pixijs-accessibility · 作者 @pixijs

把画布里的按钮和状态带进键盘焦点与读屏路径。

## 何时使用

PixiJS 画布里有主菜单、启动或设置等关键入口，需要键盘与读屏能操作。

## 操作要点

1. 启用 AccessibilitySystem，使重要的画布控件具有可访问的对应元素。
2. 为关键按钮指定有意义的可读名称、提示和角色，并设置可交互状态。
3. 按实际操作顺序排列 Tab 焦点，检查类型不同的控件能否按预期激活。

## 验收检查

仅用键盘找到菜单、启动和设置按钮，再用读屏确认可识别用途与激活入口。

## 来源

依据 SkillForge 收录指南整理 · gh-pixijs-accessibility

上游仓库 pixijs/pixijs-skills · 版本 d87a2c50b5ab022e60365827854923bd9d1de48f
文件 skills/pixijs/references/accessibility.md · MIT

[上游 Markdown](../original/pixijs-pixijs-skills/gh-pixijs-accessibility.md) · [许可](../original/pixijs-pixijs-skills/LICENSE.txt)
