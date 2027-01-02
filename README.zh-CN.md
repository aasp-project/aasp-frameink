# FrameInk

[English](README.md) · [动手写第一稿](FIRST-NOTE.zh-CN.md) · [六步图解](https://github.com/aasp-project/aasp/blob/main/docs/screens/SCREENS.zh-CN.md#frameink) · [素材与署名](DISTRIBUTION.md)

**用 12 秒静音短片和一句引文，写一份有出处的编者按。** 你在页面上选镜头，在对话里请助手组稿，再回到同一份稿件，核对进度、审阅文字，决定是否保存到本机。

<picture>
  <source media="(max-width: 640px)" srcset="docs/harbor-small-zh.png">
  <img src="docs/harbor-zh.png" alt="十二秒静音样片的三个片段，0–4 秒是码头的灯，4–8 秒是穿过倒影的帆船，8–12 秒是山坡上空的海鸥。">
</picture>

*三段画面各有一句预写的英文提示，图中给出中文译意。底部的英文原句可以在应用里选取。*

FrameInk 是 [AASP](https://github.com/aasp-project/aasp/blob/main/README.zh-CN.md) 0.2.0 实验协作预览的旗舰参考应用。演示只用本机合成材料和明确命令。助手按片段整理预写提示，无需模型或付费 API，也不做语音转写或视频识别。

## 对话说 0/3，页面为什么已经是 1/3？

先保留 **片段次序** 中默认的三段。在 **编辑原文 → 选择确切引文** 中，连同句号选中第一句 `The lantern turns above the harbor.`，点击 **采用所选**。

此时选区只在你的窗口里。发送 `select` 后，助手才能看到你选的片段和引文。再发 `outline`，请它整理成稿。

![FrameInk 的助手区保留 0/3 的旧回复。当前工作区显示已整理三段中的第一段。](https://raw.githubusercontent.com/aasp-project/aasp/52a4a76653ea4e03423dbafa40aac602666d3fd3/docs/screens/media/09b-running-zh.png)

*对话记录的是委托时的进度。工作区显示当前进度。另一位获准查看这份稿件的人，打开新窗口也能核对已整理的片段。*

需要提醒时，所有者可在发送 `outline` 前选 **开启值守 → 一位观察者**。三段都整理好后，本机规则会尝试提醒。错过提醒仍可查看已存草稿。关闭提醒不会批准写回。

## 3/3 以后还要做什么？

1. **送审。** 阅读已存草稿，发送 `submit`。在 **审核并批准** 中核对标题、镜头顺序、引文和执行者。来源变了就先停下，重新选取、整理和审阅。
2. **批准一次。** 允许这一稿写回本机，最长有效 10 分钟。修改、暂停或转交控制都可能让批准提前失效。
3. **写回并核实。** 批准有效时发送一次 `write`。看到本机文稿和对应回执才能确认结果。若失去响应，先查原操作，勿重发。这里只能确认本机保存。

<details>
<summary>展开看批准窗口里的原文、三个时间段与一次写回额度</summary>

![批准窗口展示三个时间范围、按片段整理的提示和一段引文，操作范围是一次本机写回。](https://raw.githubusercontent.com/aasp-project/aasp/52a4a76653ea4e03423dbafa40aac602666d3fd3/docs/screens/media/11-scope-zh.png)

</details>

### 再用这批素材写一稿

选择 **新建后继**，换个写作目的。像[图解中的第二稿](https://github.com/aasp-project/aasp/blob/main/docs/screens/SCREENS.zh-CN.md#frameink)那样一起保留片段和引文，把标题改为 *Last light on the pier*，进度就从 0/3 开始。也可以只保留标题，另选材料。前稿的本机结果仍在，旧批准不会延续。

## 在本机试写第一稿

[短练习只选前两段](FIRST-NOTE.zh-CN.md)，所以完成时看到的是 **2/2**。单独克隆本仓可阅读源码，运行需要配套宿主和发行时生成的配对记录。

1. 从 [0.2.0 版本页](https://github.com/aasp-project/aasp/releases/tag/preview-0.2.0)取得 `AASP-Public-Preview-0.2.0.zip`、`AASP-FrameInk-Source-0.2.0.zip` 和 `SHA256SUMS`。解压前逐包核对可信摘要，缺件或不符就停下。
2. 保留两包和摘要文件，只解压主包。明确同意安装样本后，按[跟做步骤](FIRST-NOTE.zh-CN.md)启动和登录。另见[随包说明](https://github.com/aasp-project/aasp-frameink/blob/1af482db6aac29d194c9cda6df37a5b3f87bc6ad/START.zh-CN.md)。
3. 独立宿主和 DSH Web 分别使用全新的私有目录。重启后重新登录并核对已存工作。切回指定公共版 0.1.0 前先停服，再用旧套件及其原配数据。旧版录音练习使用另一套素材。

## 顺着画面读代码

- [页面](source/site/frameink.js)怎样把当前窗口的选区交给应用。
- [应用](source/apps/frameink.mjs)怎样核对片段、记录进度、使用一次批准。
- [港湾绘制程序](source/kit/harbor.js)怎样绘制场景。运行时请保留[原始视频](source/apps/harbor.webm)的字节。

[贡献与问题反馈](CONTRIBUTING.md#参与-frameink) · [安装与配对问题](https://github.com/aasp-project/aasp-host/issues) · [配对输入](SOURCES.sha256) · [窄屏界面](https://github.com/aasp-project/aasp/blob/main/docs/screens/SCREENS.zh-CN.md#窄屏界面)

导图取自 FrameInk 样片，另排时间码、引文与中文译注。应用截图来自 DSH Web，双语分别在 `exp020-r03` 实拍，已对照 `exp020-r04` 核实。[截图与图标说明](https://github.com/aasp-project/aasp/blob/preview-0.2.0/docs/screens/CREDITS.zh-CN.md) · [AASP Project，FrameInk 0.2.0，2026。代码 MIT，原创素材与文档 CC BY 4.0](DISTRIBUTION.md)
