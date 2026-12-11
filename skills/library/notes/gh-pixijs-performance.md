# PixiJS 渲染性能

原条目 pixijs-performance · 作者 @pixijs

检查批处理、纹理释放、剔除与销毁时机，对照调整前后的渲染数据。

## 何时使用

网页游戏出现大场景掉帧、弹幕卡顿，或者多次重进关卡后内存持续增长。

## 操作要点

1. 在问题场景录制浏览器性能，先区分主线程耗时、绘制批次和资源上传。
2. 按瓶颈重排批次、合并精灵表，或复用频繁创建的对象。
3. 检查销毁顺序和共享纹理引用，在批量清理前后复测帧耗时。

## 验收检查

用同一场景和输入复测，比较卡顿峰值，并反复进出关卡确认贴图正常。

## 来源

依据 SkillForge 收录指南整理 · gh-pixijs-performance

上游仓库 pixijs/pixijs-skills · 版本 d87a2c50b5ab022e60365827854923bd9d1de48f
文件 skills/pixijs/references/performance.md · MIT

[上游 Markdown](../original/pixijs-pixijs-skills/gh-pixijs-performance.md) · [许可](../original/pixijs-pixijs-skills/LICENSE.txt)
