# FrameInk · 第一份编者按

[English](FIRST-NOTE.md) · [FrameInk 首页](README.zh-CN.md) · [样本署名](DISTRIBUTION.md) · [六步图解](https://github.com/aasp-project/aasp/blob/main/docs/screens/SCREENS.zh-CN.md#frameink)

**选灯塔和帆船两段，配上一句引文。** 这次练习跳过最后的海鸥片段。看到 **2/2**，两段就都整理好了。六步图解用的是全部三段，所以显示 **3/3**。

练习只用随附的合成素材。助手按你选的时间段取出预写提示，全程无需模型或付费 API。想先看成稿，可以直接读第 4 步。

## 1　把三个文件放进同一空目录

从 [0.2.0 实验预览页](https://github.com/aasp-project/aasp/releases/tag/preview-0.2.0)取得配套附件，向可信来源核实摘要。

- `AASP-Public-Preview-0.2.0.zip` 提供宿主和启动器。
- `AASP-FrameInk-Source-0.2.0.zip` 提供样本、应用和配对记录。
- `SHA256SUMS` 列出两包的 SHA-256。

在 macOS 终端进入这个目录，先核对两份 ZIP。

```sh
shasum -a 256 -c SHA256SUMS
```

两个文件名都要显示 `OK`。缺件、来源不明或校验不符就停下。保留这三个文件，只解压主包。若已解压，直接进入主目录，执行最后一行。

```sh
unzip AASP-Public-Preview-0.2.0.zip
cd AASP-Public-Preview-0.2.0
python3 -IBS launch.py --check
```

看到 `Verified AASP 0.2.0 exp020-r04 independent without media` 就可以继续。这里的 `without media` 正常，刚才只检查了主包，还没加载样本或启动服务。请先读主包中的 `START.zh-CN.md`。

## 2　启动一个本机工作区

参考环境为 macOS arm64、Python 3.9.6 和 Node 24.22.3。独立宿主也接受 Node 26.15.0。**只选择一种启动方式**，给每种宿主和样本组合准备新的私有目录。

`--allow-sample` 表示你同意安装随附的合成视频与文字。若不同意，按主指南另用新目录启动，省去两个样本参数，跳过此练习。

**第一次推荐用独立宿主。** 留在刚才的主目录运行，无需 DSH、额外媒体工具或付费 API。

```sh
python3 -IBS launch.py --home ../my-frameink --frameink ../AASP-FrameInk-Source-0.2.0.zip --allow-sample
```

<details>
<summary>已使用 DSH Web？展开查看另一种启动方式</summary>

使用 Node 24.22.3 和可信的 `@deepseek-ai/dsh@0.3.0-rc.2`。先读主包 `docs/DSH.zh-CN.md` 里的网关与隔离要求。用网关入口进入 Web 侧栏，随后仍须单独登录 AASP。

```sh
python3 -IBS launch.py --home ../my-dsh-frameink --host dsh --dsh "$(command -v dsh)" --frameink ../AASP-FrameInk-Source-0.2.0.zip --allow-sample
```

</details>

**登录。** 保持终端开启，打开本次打印的本机入口。在五分钟内只填写指定私有 `owner.json` 中的一次性 `code`。请勿分享文件、链接或登录画面。打开 FrameInk，确认看到了静音港湾和 **编辑原文**。

如果配对失败，请停止。样本里的 `PAIR.json` 绑定整个主 ZIP，主包也会核对四个样本源文件。克隆的仓库不能代替发行附件。

## 3　把两段画面交给助手

1. 在 **片段次序** 中，对第三段点 **移除片段**，依次保留 **0–4 秒** 和 **4–8 秒**。边界用整数秒，结束点不计入。
2. 展开 **选择确切引文**。选中 `The lantern turns above the harbor.`，包括句号，点 **采用所选**。
3. 在 **助手** 发送 `select`。核对已共享的两段时间和引文。尚未保存的改动只在这个窗口里。
4. 如需提醒，所有者现在可以选择 **开启值守 → 一位观察者**。
5. 发送 `outline`。观察已整理片段的数量。达到 **2/2** 后，核对草稿和每段的出处。另一位获准查看的读者也能核对进度。

<details>
<summary>没有看到提醒时，怎样判断是否整理好了？</summary>

重新查看已存工作或发送 `status`。观察者按本机规则核对进度。两位观察者可以把同一变化合并成一次提醒尝试。**免打扰** 会抑制提醒，**停止观察** 会结束值守。关掉窗口可能错过提醒，权限终止或服务退出后观察停止。提醒不授予任何写回权限。

</details>

## 4　核对草稿，再决定是否写回

```text
0–4s  A lantern above the pier
4–8s  A sail moves through the reflection

The lantern turns above the harbor.
```

前两行是按时间段取出的预写提示，末句是你选择的原文。中文界面也保留这些英文。应用没有转写声音、推断视频内容或读取私人影像。内容不符时先核对选区。

- **送审**　阅读已存草稿，发送 `submit`。打开 **审核并批准**，核对来源、范围和执行者。
- **批准**　确认无误后允许本机写回一次，最长有效 10 分钟。此时仍未写回。
- **写回**　在批准有效时发送一次 `write`。检查本机保存的文稿和对应回执。外部送达仍未证实。失去响应时先查询原操作，勿重发。

## 5　同样的素材还能怎么用？

点 **新建后继**，填写新目的。片段和引文须一起保留或一起舍弃。也可以只留标题，另选材料。只可从紧邻的上一稿选取它实际提供的材料，每次新建都要再核对。批准和控制权不会延续，早先未决的工作可能仍然开放。

**另试一次来源更正。** 在全新安装中，写回前更正编辑原文。重新选取当前引文并保存修订，按需转交控制权。再次委托整理并申请新批准。旧来源的整理结果不能用于本次写回。

按一次 Ctrl+C，等待服务退出。重启时保留两包与摘要文件，使用原命令、原目录，重新登录并核实已存工作。备份和恢复见主指南。旧版录音练习的配置要单独保留。`source/` 下的文件需要配套宿主、当前绑定和权限检查。
