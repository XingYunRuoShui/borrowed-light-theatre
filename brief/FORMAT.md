# 数据字典和规则接口

shared/bills.js 中的 LanternBills 按第一至第八出排列。shared/paper.js 提供自绘纸偶、识别图案和常用绘图工具。在浏览器先引入两个脚本即可使用。starter/start.js 演示绘制。

|字段|含义|
|---|---|
|id / name / tip|戏号从 1 起，剧名，提示文字|
|paths|兔、鲤、鹤依次编号 0、1、2。当场可用的角色数量等于数组长度。每条八格，值为 -1 隐藏，0–4 窗号。|
|start|每个角色一个 0–15 的整数。低三位是起点，第四位 8 表示逆向。|
|back|使用背灯的拍，从 0 起。其它拍为正灯。|
|flip|是否允许换向|
|links|每条是主动轮、被动轮、权重。权重仅 +1 或 -1。|
|targets|每项目标含 t 和 v。t 为拍，v 是从左至右五个可见角色编号，空窗为 -1。|
|par|本场从开场到任意正确解的最少步数，用作展示，禁止用作胜利条件。|

给定角色值 u、拍 t。起点为 u 对 8 的余数，逆演时方向为 −1，否则 +1。查表下标等于起点加方向乘 t 后对 8 做非负取模。先跳过 -1，再做灯光变换和可见性裁决。正灯同窗取角色编号最大者。背灯把窗号 x 变成 4−x，同窗取编号最小者。UI 的拍号、窗号、格号一律加 1。

操作码为角色编号的三倍加操作号，退、进、换向的操作号依次为 0、1、2。没有换向权限的出目不接受相应操作。输入错误要拒绝并保留原状态。

### 接口约定
为便于自动试玩，另交一个可用 CommonJS require 的纯规则文件，模块只接收数据，不访问 DOM。数据索引从 0 起。外部评测会用自己的小数据替换纸带。

- turn(level, settings, action) 返回新的设置数组，不能改原数组。
- pose(level, settings, beat) 至少返回 visible 和 actors。前者五窗。后者按角色编号排列，含读到的格 at 和变换后窗号 x。
- read(level, settings) 返回 beats、score、solved。依次为每个指定拍的记录、完全正确拍数、全对布尔值。记录含 t、wanted、actual、ok。
- shortest(level, settings) 返回 steps、first 和 route。已解时 0、null、空数组。不可达返回 null。
- session(level) 返回 act、jump、undo、reset、hint、view、save、load。前四个操作和 load 返回最新 view。view 含 state、history、steps、cues、cursor 和 read 中三项。history 是主动操作码数组。hint 返回当前最短路线数据，仅在非空提示时 cues 加 1。
- save 返回与当前实例脱离的普通对象，字段 id、revision、moves、cues、cursor。版本 revision 固定为 1。load 在临时状态完整重放后才接受，遇到错误抛异常并保持原局。reset 清动作、提示和起点，拍号回到首个目标。
