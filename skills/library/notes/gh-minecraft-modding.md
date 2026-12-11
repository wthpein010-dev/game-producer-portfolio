# Minecraft 模组工程

原条目 minecraft-modding · 作者 @jahrome907

确认 NeoForge、Fabric 或 Forge 的目标版本，再选择构建与测试流程。

## 何时使用

面对 Minecraft 的 NeoForge、Fabric、Forge 或 Architectury 工程，先明确版本再选择兼容做法。

## 操作要点

1. 从项目的 Gradle 配置确认游戏版本、加载器和 Java 工具链，沿用对应加载器的工程结构与映射体系。
2. 区分客户端显示代码和共享玩法，逐项核对注册标识、事件接口、生成数据与依赖清单。
3. 在开发客户端验证新功能，再在目标服务器配置复查共享逻辑，确认独立服务器不调用客户端类。

## 验收检查

目标项目完成构建，客户端与支持的服务端均可启动，并在相同版本复现核心功能。

## 来源

依据 SkillForge 收录指南整理 · gh-minecraft-modding
