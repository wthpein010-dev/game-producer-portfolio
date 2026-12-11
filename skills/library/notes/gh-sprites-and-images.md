# Phaser 4 图片与精灵

原条目 sprites-and-images · 作者 @phaserjs

按是否使用帧动画选择 Image 或 Sprite，确认纹理和帧索引。

## 何时使用

在 Phaser 4 摆放道具、变换图形或制作带动画角色。

## 操作要点

1. 按是否需要帧动画选择 Image 或 Sprite，确认纹理键、图集帧及预载状态。
2. 先设 origin 再调缩放、旋转和深度，区分更换帧和更换纹理。
3. 关卡退出时销毁不再使用的对象，核实共享图集仍可被其他场景使用。

## 验收检查

切换帧、重叠、翻转和重进关卡后，贴图及定位保持符合配置。

## 来源

依据 SkillForge 收录指南整理 · gh-sprites-and-images

上游仓库 phaserjs/phaser · 版本 f23171b8caf432b53c2600fe4bfdb40a608ea08e
文件 skills/sprites-and-images/SKILL.md · MIT

[上游 Markdown](../original/phaserjs-phaser/gh-sprites-and-images.md) · [许可](../original/phaserjs-phaser/LICENSE.txt)
