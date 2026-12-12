# 游戏数值平衡检查

原条目 balance-check · 作者 @donchitos

对照实际配置、公式和设计目标找突变、异常值和失效选择。

## 何时使用

调整伤害、掉落或经济后，需要检查新数值会怎样影响策略和节奏。

## 操作要点

1. 确认本轮要查的系统，找到配置、公式及策划文档中的目标区间。
2. 对照实际值与目标，按系统检查击杀时间、产出与消耗比例或升级所需成本。
3. 记录超出区间的条目和缺少目标的条目，修正后按相同口径再测。

## 验收检查

每项异常都能回溯原始配置、期望范围和改动后的结果。

## 项目对照

[《作妖计》](../../../projects/zuoyaoji-x/#zuoyao-shield)

魔罩进阶面板并排列出当前与下一级的吸收伤害值。检查这条成长线时，可以把相邻两级的增量和材料成本放在一起看，再分别核对材料不足、可进阶、已满级时的提示。

*项目复盘 · 以作品中的设计说明方法，不代表开发时使用了这条 Skill。*

## 来源

依据 SkillForge 收录指南整理 · gh-balance-check

上游仓库 donchitos/claude-code-game-studios · 版本 abc0de79d6ceb0b5d7aa693945849b3937afbe6a
文件 .claude/skills/balance-check/SKILL.md · MIT

[上游 Markdown](../original/donchitos-claude-code-game-studios/gh-balance-check.md) · [许可](../original/donchitos-claude-code-game-studios/LICENSE.txt)
