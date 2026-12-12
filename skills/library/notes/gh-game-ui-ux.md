# 多端 UI 与焦点导航

原条目 game-ui-ux · 作者 @gamedev-skills

通过锚点、安全区和焦点导航处理多设备 HUD 与菜单。

## 何时使用

制作 HUD、菜单或弹窗，需要覆盖不同比例、触屏与手柄操作。

## 操作要点

1. 盘点项目已有的缩放、主题与输入设备。用锚点和容器组织部件，统一缩放规则。
2. 把血量、计时和提示放进安全区。弹层打开时指定首个焦点，关闭后把焦点还给原界面。
3. 用屏幕栈管理弹层与返回。订阅事件更新 HUD 时，在开始监听时先填一次当前值。

## 验收检查

用目标设备上最窄和最宽的屏幕分别走一遍菜单，核对弹窗能否退出、焦点能否回到原按钮。

## 项目对照

[《危机曙光》](../../../projects/crisis-dawn/#hero-numbers)

背包只留了一个小格，详情面板却需要精确数量。我把中英文单位、紧凑格缩写和完整数字拆开规定，验收时对照同一件物品，看切换语言和面板后数量是否还读得准。

*项目复盘 · 以作品中的设计说明方法，不代表开发时使用了这条 Skill。*

## 来源

依据 SkillForge 收录指南整理 · gh-game-ui-ux

上游仓库 gamedev-skills/awesome-gamedev-agent-skills · 版本 38c4a0267b7fc7e454a53186992ba30d209f04ac
文件 skills/disciplines/game-ui-ux/SKILL.md · Apache-2.0

[上游 Markdown](../original/gamedev-skills-awesome-gamedev-agent-skills/gh-game-ui-ux.md) · [许可](../original/gamedev-skills-awesome-gamedev-agent-skills/LICENSE.txt)
