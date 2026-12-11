# PixiJS 大量轻量精灵

原条目 pixijs-scene-particle-container · 作者 @pixijs

为大量批量对象选择粒子容器，明确哪些属性需要逐帧更新。

## 何时使用

粒子、弹幕或地图装饰需要同时显示大量表现相近的轻量图元。

## 操作要点

1. 容器使用 Particle，通过 particleChildren 批量操作，预设可覆盖运动范围的 boundsArea。
2. 仅把逐帧改变的属性标为动态。静态属性更新后主动通知容器同步。
3. 比较纹理共享与分批绘制的开销，需独立交互的对象留在普通场景节点。

## 验收检查

用目标量级测试生成和回收，切换纹理、颜色及活动范围后验证帧率和边缘显示。

## 来源

依据 SkillForge 收录指南整理 · gh-pixijs-scene-particle-container

上游仓库 pixijs/pixijs-skills · 版本 d87a2c50b5ab022e60365827854923bd9d1de48f
文件 skills/pixijs/references/scene-particle-container.md · MIT

[上游 Markdown](../original/pixijs-pixijs-skills/gh-pixijs-scene-particle-container.md) · [许可](../original/pixijs-pixijs-skills/LICENSE.txt)
