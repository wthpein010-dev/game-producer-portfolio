# UE UMG 与 Slate 界面

原条目 ue-ui-umg-slate · 作者 @quodsoler

理清 Widget 的创建、显示、绑定和输入焦点，再处理跨端控件。

## 何时使用

适合 Unreal 项目的游戏内界面，尤其涉及鼠标、键盘或手柄切换时。

## 操作要点

1. 按 UUserWidget 生命周期安排数据初始化和事件绑定。
2. 用 BindWidget 对齐 C++ 成员和蓝图控件名，检查可选控件。
3. 打开和关闭菜单时交接焦点，按项目输入框架配置返回动作。

## 验收检查

菜单反复打开和关闭后，点击、焦点移动和返回游戏操作都正常。

## 来源

依据 SkillForge 收录指南整理 · gh-ue-ui-umg-slate
