# 建立 PixiJS 工程

原条目 pixijs-create · 作者 @pixijs

按包管理器和工程类型选脚手架参数，区分新建与接入已有项目。

## 何时使用

建立新的 PixiJS 浏览器游戏工程，或向已有前端项目加入画布。

## 操作要点

1. 核实 Node 和包管理器版本，按新建工程类型选择模板，已有工程只装所需依赖。
2. 首次启动确认画布挂载和基本场景，把异步初始化集中在入口函数中，生产构建后再试。
3. 在已有目录运行脚手架前确认文件冲突，维护当前资源命名和输出目录。

## 验收检查

同时运行开发和生产构建，验证新环境能按同一锁文件装依赖并显示首场景。

## 来源

依据 SkillForge 收录指南整理 · gh-pixijs-create

上游仓库 pixijs/pixijs-skills · 版本 d87a2c50b5ab022e60365827854923bd9d1de48f
文件 skills/pixijs/references/create.md · MIT

[上游 Markdown](../original/pixijs-pixijs-skills/gh-pixijs-create.md) · [许可](../original/pixijs-pixijs-skills/LICENSE.txt)
