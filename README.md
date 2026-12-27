# 借影班　/　Paper Troupe
浏览器原生 Canvas 游戏开发题一套。ClawHunt #8237，B2-06/06。每出八拍，每一扇窗只能透出一个影子。玩家调纸带、换演出方向，把几拍中观众能看见的剪影一一对齐。无声，适合离线使用。

## 两分钟复核

1. 直接双击 [独立版](reference/PaperTroupe.html)，或在此目录运行下方命令。用本机 Chrome 或 Edge 打开第一个地址。第二个地址是起始工程，只有纸偶和纸带检查。未引入游戏引擎、框架、外链、第三方库或在线素材。
2. 第一出点兔轮右箭头。第二拍兔影进第四窗，第七拍空台，已齐 2/2。
3. 选第八出，点“重排”。依次让兔后退三格、兔换向、鲤前进两格、鲤换向。第一拍见鹤、空、鲤、空、空，台本合计 2/8。再让鹤换向。第一拍没变，台本变成 8/8。点第二拍，背灯下第四窗只见兔，鹤在它后面。按 U 对照。用“走戏”观看所有拍。
4. 在仓库根目录执行行为检查。程序不联网，不需要启动服务。另有 [Agent 试玩方案与评分](check/PLAY.md) 和 [示范片](proof/demo.mp4)。

```text
node serve.cjs 18519
http://127.0.0.1:18519/reference/
http://127.0.0.1:18519/starter/
```

另开一个终端，在同一目录执行

```text
node check/rehearse.cjs
```

已试环境为 Windows x64、Edge、Node.js 24.18.0。仅使用 Node 内置模块，无安装或编译步骤。服务只监听回环地址，Ctrl+C 结束。若端口已占用，可以改成其他空闲端口，同时更改上面两个地址。按来源保存进度，切换端口或浏览器可能读不到原记录。禁用本地存储仍可玩，但退出后不保留进度。离线单文件的存储方式随浏览器实现而异，复核续玩建议使用本地服务。

## 发题方式

给开发者 [原始需求](brief/BUYER.md)、[数据与行为接口](brief/FORMAT.md)、starter、shared 和 serve.cjs 即可。单独运行起始工程无需加载参考答案。验收方保留 reference、check 和 proof。参考实现的规则在 reference/score.js，绘制在 paint.js，输入、浏览器存档及播放在 play.js。单文件与拆分版使用同一套逻辑。两种验收相互独立，程序合格仍需实机试玩确认可玩性。

- [需求](brief/BUYER.md) · [输入格式](brief/FORMAT.md) · [验收表](check/PLAY.md)
- [八组预设行为](check/rehearse.cjs) · [每出的一种最短解](check/routes.json) · [实际运行记录](proof/run.txt)
- 第八出可单独运行 `node check/contrast.cjs`，对照[逐步输出](proof/contrast.txt)及第二拍[换向前](proof/before.png)和[换向后](proof/after.png)。同一套规则可逐步还原这两帧。
- [版本与 AI 制作轨迹](proof/BUILD.md) · [Edge 试玩观察](proof/PLAYBACK.md) · [素材与授权](SOURCES.md)

目标是让开发者同时处理时间、遮挡、牵线和可撤回输入。并未测试不同规模模型的成功率，难度以客户复评为准。
