# 网页游戏指针与拖拽

原条目 pixijs-events · 作者 @pixijs

设置交互模式与命中区域，统一鼠标和触屏拖拽的结束状态。

## 何时使用

棋盘、背包或编辑器需要支持点击与拖动，指针可能移出元素后再松手。

## 操作要点

1. 给固定按钮设交互模式。对不规则对象或热点，明确定义命中区域。
2. 拖拽期间跟踪全局指针位置，保证指针离开对象时拖动过程仍连续。
3. 为对象内和对象外松手都接结束处理，清掉选中与拖动状态。

## 验收检查

用鼠标和触屏分别把元素拖出原区域后松手，确认新一轮点击和拖拽可以正常开始。

## 项目对照

[《拼拼不烧心》](../../../projects/taptap-jigmeme/#gameplay)

两块碎片拼合后，玩家拖动的是整个小组。把这个手势放到网页端做练习时，可以分别在原格、相邻格和棋盘外松手，检查是否只移动一次、有没有残留的选中状态。

*项目复盘 · 以作品中的设计说明方法，不代表开发时使用了这条 Skill。*

## 来源

依据 SkillForge 收录指南整理 · gh-pixijs-events

上游仓库 pixijs/pixijs-skills · 版本 d87a2c50b5ab022e60365827854923bd9d1de48f
文件 skills/pixijs/references/events.md · MIT

[上游 Markdown](../original/pixijs-pixijs-skills/gh-pixijs-events.md) · [许可](../original/pixijs-pixijs-skills/LICENSE.txt)
