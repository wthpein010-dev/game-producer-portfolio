# Unity 包体优化

原条目 unity-build-size · 作者 @gamedev-skills

用构建报告定位大资源，按同一平台口径复测。

## 何时使用

Unity 构建需要满足平台体积上限，或减少玩家的实际下载量。

## 操作要点

1. 先弄清平台限制的是下载包、安装目录还是单个构建文件，再记录对应的基线。
2. 从构建报告找出体积占比最高的资源，按影响逐项处理纹理、音频和内嵌资源。
3. 用干净目录重打同一目标构建，测同一个文件，并启动到实际玩法验证。

## 验收检查

分别记录渠道下载包和构建报告的未压缩大小。比较前后包体时始终用同一口径。

## 项目对照

[《环环小憩》](../../../projects/ring-haven/)

精简运行时资源后，Android 0.5.1 的 ARM64 本地测试包从 112.05 MB 降到 69.39 MB。复测时还要分别打开普通关、每日挑战和换装，确认减掉的资源没有影响这些入口。

*项目复盘 · 以作品中的设计说明方法，不代表开发时使用了这条 Skill。*

## 来源

依据 SkillForge 收录指南整理 · gh-unity-build-size

上游仓库 gamedev-skills/awesome-gamedev-agent-skills · 版本 38c4a0267b7fc7e454a53186992ba30d209f04ac
文件 skills/unity/unity-build-size/SKILL.md · Apache-2.0

[上游 Markdown](../original/gamedev-skills-awesome-gamedev-agent-skills/gh-unity-build-size.md) · [许可](../original/gamedev-skills-awesome-gamedev-agent-skills/LICENSE.txt)
