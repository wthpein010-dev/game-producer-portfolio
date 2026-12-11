# Phaser 4 启动与配置

原条目 game-setup-and-config · 作者 @phaserjs

核对渲染后端、Canvas 挂载、缩放和场景启动顺序。

## 何时使用

Phaser 4 项目新建，或者窗口变化后画布出现拉伸、裁切和锯齿问题。

## 操作要点

1. 先确定画布的页面容器和设计分辨率，确认是否需要透明背景或指定渲染器。
2. 按玩法选择铺满窗口或保持长宽比，并确认是否居中。
3. 像素项目按需要启用 pixelArt 和位置取整，再用目标设备验证缩放效果。

## 验收检查

在宽屏、竖屏和调整窗口后检查画布比例、显示边缘以及触点位置。

## 来源

依据 SkillForge 收录指南整理 · gh-game-setup-and-config

上游仓库 phaserjs/phaser · 版本 f23171b8caf432b53c2600fe4bfdb40a608ea08e
文件 skills/game-setup-and-config/SKILL.md · MIT

[上游 Markdown](../original/phaserjs-phaser/gh-game-setup-and-config.md) · [许可](../original/phaserjs-phaser/LICENSE.txt)
