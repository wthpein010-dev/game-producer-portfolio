# PixiJS 应用生命周期

原条目 pixijs-application · 作者 @pixijs

检视异步初始化、画布尺寸、渲染控制和页面退出时的资源回收。

## 何时使用

新建或迁移 PixiJS v8 应用，需要接管画布的创建、尺寸和销毁。

## 操作要点

1. 先构造 Application，再异步等待 init(options)，随后使用 app.canvas 将画布加入文档。
2. 决定用 resizeTo 随页面调整大小，或由宿主代码显式调整。自主帧循环应关闭自动运行以免重复绘制。
3. 退出页面时移除监听并销毁应用，按纹理所有权选择是否同时销毁纹理。

## 验收检查

重复装载退出，确认每次只有一个画布及一份更新循环，尺寸会变化且无多余监听。

## 来源

依据 SkillForge 收录指南整理 · gh-pixijs-application

上游仓库 pixijs/pixijs-skills · 版本 d87a2c50b5ab022e60365827854923bd9d1de48f
文件 skills/pixijs/references/application.md · MIT

[上游 Markdown](../original/pixijs-pixijs-skills/gh-pixijs-application.md) · [许可](../original/pixijs-pixijs-skills/LICENSE.txt)
