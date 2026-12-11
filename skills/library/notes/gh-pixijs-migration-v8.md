# PixiJS v7 迁移 v8

原条目 pixijs-migration-v8 · 作者 @pixijs

按初始化、导入、图形绘制和文本变更重查升级代码。

## 何时使用

已有 PixiJS v7 项目，需要分阶段更换 v8 API 和渲染组件。

## 操作要点

1. 先升级入口和依赖，异步初始化结束再挂载画布，梳理使用的旧 @pixi 子包。
2. 按场景类型替换图形、文字、网格和事件实现，同时更新着色器、纹理及环境适配。
3. 用一个涵盖加载、绘制和点击的小场景验证，再扩展到更多界面及发布构建。

## 验收检查

重跑升级前的主要流程，比较图层顺序、文字、响应区和资源生命周期。

## 来源

依据 SkillForge 收录指南整理 · gh-pixijs-migration-v8

上游仓库 pixijs/pixijs-skills · 版本 d87a2c50b5ab022e60365827854923bd9d1de48f
文件 skills/pixijs/references/migration-v8.md · MIT

[上游 Markdown](../original/pixijs-pixijs-skills/gh-pixijs-migration-v8.md) · [许可](../original/pixijs-pixijs-skills/LICENSE.txt)
