# Substance PBR 材质

原条目 substance-3d-texturing · 作者 @freshtechbro

按目标渲染器配置贴图打包方式和分辨率，再检查引擎内材质。

## 何时使用

把 Substance 3D Painter 的资产交付给网页渲染或实时游戏引擎。

## 操作要点

1. 先约定目标引擎和导出预设，分别确认基础色、法线、金属度和粗糙度。
2. 在引擎确认基础色按 sRGB 读取，法线的绿色通道与目标引擎约定一致。
3. 按目标设备控制贴图尺寸并检查打包顺序。glTF 合并图的蓝通道为金属度、绿通道为粗糙度。

## 验收检查

把样品导入目标引擎，转动光照核对凹凸方向、金属质感与 UV 接缝。

## 来源

依据 SkillForge 收录指南整理 · gh-substance-3d-texturing
