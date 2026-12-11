# Unity DOTS 与 ECS

原条目 unity-ecs-patterns · 作者 @wshobson

按数据组件、实体和系统拆分高频逻辑，选择合适的 Job 调度方式。

## 何时使用

适合 Unity 项目需要批量更新弹幕、群体单位或其他高频实体时。

## 操作要点

1. 把实体状态写成组件数据，按实际访问需求定义查询。
2. 按帧调度 ISystem 和 Jobs，把结构变更放入命令缓冲。
3. 对并行安全的热点任务启用 Burst 和 ScheduleParallel。

## 验收检查

在相同实体数量与场景下对比耗时，验证更新结果和实体生命周期一致。

## 来源

依据 SkillForge 收录指南整理 · sm-unity-ecs-patterns
