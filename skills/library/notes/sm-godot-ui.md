# Godot Control 界面

原条目 godot-ui · 作者 @zate

用容器和锚点安排控件，核对主题、焦点和分辨率适配。

## 何时使用

用 Godot Control 搭建设置页、HUD、背包或对话框，需要适配不同设备。

## 操作要点

1. 先用 MarginContainer、BoxContainer 或 GridContainer 组织子控件，再设尺寸标志和锚点。
2. 用 Theme 集中管理字号、间距、图标及状态样式，明确弹窗初始和恢复焦点。
3. 把界面展示与游戏数据拆开，向 HUD 传递状态变化，节点移除时清监听。

## 验收检查

在窄屏和宽屏验证面板、滚动及文字，抽查手柄焦点恢复和按键动作。

## 来源

依据 SkillForge 收录指南整理 · sm-godot-ui
