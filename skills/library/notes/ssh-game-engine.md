# Web 游戏引擎入门

原条目 game-engine · 作者 @github

从浏览器帧循环起步，将输入、更新和 Canvas 或 WebGL 绘制分开。

## 何时使用

适合快速验证能直接在桌面或移动浏览器运行的 2D、3D 玩法。

## 操作要点

1. 先确定 Canvas 画布与键盘、触控等输入动作。
2. 用 requestAnimationFrame 串起状态更新和绘制。
3. 把碰撞、渲染和音频反馈接入最小核心循环。

## 验收检查

用键盘和触控各跑一轮，查看缩放、边界碰撞和操作响应。

## 来源

依据 SkillForge 收录指南整理 · ssh-game-engine
