# PixiJS GIF 播放

原条目 pixijs-scene-gif · 作者 @pixijs

配置 GIF 资源加载和播放控制，管理循环及退出后的资源状态。

## 何时使用

在网页游戏的教程、界面或角色预览中播放短 GIF。

## 操作要点

1. 加载 GIF 扩展后再用资源系统解码，按实际返回类型创建 GifSprite。
2. 按场景设置自动播放、速度、循环与回调。需要外部同步时使用手动更新。
3. 多个对象共用解码数据时区分精灵实例和源数据的所有权。

## 验收检查

测试暂停继续、播放结束和场景重进，检查退出后停止更新且无内存堆积。

## 来源

依据 SkillForge 收录指南整理 · gh-pixijs-scene-gif

上游仓库 pixijs/pixijs-skills · 版本 d87a2c50b5ab022e60365827854923bd9d1de48f
文件 skills/pixijs/references/scene-gif.md · MIT

[上游 Markdown](../original/pixijs-pixijs-skills/gh-pixijs-scene-gif.md) · [许可](../original/pixijs-pixijs-skills/LICENSE.txt)
