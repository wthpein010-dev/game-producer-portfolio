# PlayCanvas Web 3D

原条目 playcanvas-engine · 作者 @freshtechbro

用实体和组件组织场景，在更新循环内管理输入和交互。

## 何时使用

在 PlayCanvas 搭建有模型和输入控制的 Web 3D 场景。

## 操作要点

1. 初始化 Application 和 Canvas，设置相机、灯光和更新循环，再加载资源。
2. 用实体区分相机、角色及道具，把渲染、脚本或碰撞挂到对应组件。
3. 让输入和移动共享稳定的帧耗时口径，逐步接入物理与动画。

## 验收检查

核对移动、模型加载失败和窗口变化，比较连续进入场景后的帧循环数量。

## 来源

依据 SkillForge 收录指南整理 · gh-playcanvas-engine
