# PixiJS 帧循环与计时

原条目 pixijs-ticker · 作者 @pixijs

用正确的时间单位推进逻辑，检查回调优先级和停止条件。

## 何时使用

移动、倒计时或动画挂在渲染循环里，需要处理慢帧、暂停和恢复。

## 操作要点

1. 按逻辑需要明确使用毫秒或归一化步长，用同一种单位定义速度和计时。
2. 让输入和玩法更新按优先级在绘制前执行，暂停时停止对应 Ticker。
3. 按目标设备设定帧率上限，场景结束时移除对应的更新回调。

## 验收检查

在不同刷新率和恢复场景时对照移动距离、时间和状态推进。

## 来源

依据 SkillForge 收录指南整理 · gh-pixijs-ticker

上游仓库 pixijs/pixijs-skills · 版本 d87a2c50b5ab022e60365827854923bd9d1de48f
文件 skills/pixijs/references/ticker.md · MIT

[上游 Markdown](../original/pixijs-pixijs-skills/gh-pixijs-ticker.md) · [许可](../original/pixijs-pixijs-skills/LICENSE.txt)
