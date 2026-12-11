# Blender 到 Web 3D

原条目 blender-web-pipeline · 作者 @freshtechbro

导出前确定浏览器所需几何和材质，随后检查 glTF 文件及运行效果。

## 何时使用

把 Blender 模型、场景或动画接入 Three.js、Babylon.js 或其他网页端渲染器。

## 操作要点

1. 按目标设备约定体积、面数和贴图大小。出包前合并可共用的材质或图集。
2. 使用能映射到 glTF 的 Principled BSDF 和 PBR 通道，复杂节点效果按需烘焙成贴图。
3. 导出 glTF 或 GLB 并在查看器预览，随后到目标网页确认贴图是否齐全、动画是否播放。

## 验收检查

实测导出文件大小和网页首次加载，逐一查看材质、模型方向及动画。

## 来源

依据 SkillForge 收录指南整理 · gh-blender-web-pipeline
