# Contributing to FrameInk

[简体中文](#参与-frameink) · [First note](FIRST-NOTE.md) · [Credit](DISTRIBUTION.md)

## Start with a small observation

Can another authorized window tell which clip was prepared? Can a reader distinguish a reminder, an approval and a saved note? Use the supplied synthetic scene. Report the edition, host, step, expected result and what the shared work actually showed. A short transcription such as “0/3 in the earlier reply, 1/3 now” is often enough. If the result is unclear, do not send the action again.

## Choose the right place

- [FrameInk](https://github.com/aasp-project/aasp-frameink/issues) for footage, selection, progress, reminders, linked pieces or write-back in 0.2.0.
- [Host](https://github.com/aasp-project/aasp-host/issues) for installation, pair checks or the earlier recording sample. [DSH](https://github.com/aasp-project/aasp-dsh/issues) for the Web gateway. [AASP](https://github.com/aasp-project/aasp/issues) for contract questions.
- [Report a vulnerability privately](https://github.com/aasp-project/.github/blob/main/SECURITY.md). If unavailable, ask only how to make private contact. Use the separate [conduct and appeals route](https://github.com/aasp-project/.github/blob/main/REPORTING.md).

Omit codes, private links, profiles, footage, stores, personal details, raw logs and sign-in screenshots.

## Check the smallest change

Trace the page in [frameink.js](source/site/frameink.js) and the decision in [frameink.mjs](source/apps/frameink.mjs). Explain what happens if the source changes before a write. For documentation, check both languages against the same scene. Preserve attribution, provenance and the exact ranges affected. A change to any of the ten [listed inputs](SOURCES.sha256) needs a newly built pair. Do not replace the video or refresh the list just to pass a check. Checks alone cannot authorize a release.

## 参与 FrameInk

[第一份编者按](FIRST-NOTE.zh-CN.md) · [来源与署名](DISTRIBUTION.md)

### 先描述一个可观察的现象

换一个获权窗口，能看出哪段已经整理了吗？读者能分清提醒、批准和已保存的稿件吗？请用随附合成场景，写明版本、宿主、步骤、预期和工作区实况。往往一句“先前回复为 0/3，当前进度为 1/3”就够了。结果不明时不要重发动作。

### 把问题交给对应维护者

- 0.2.0 的样片、选区、进度、提醒、后继稿和写回问题报 [FrameInk](https://github.com/aasp-project/aasp-frameink/issues)。
- 安装、配对或旧版录音样本报[宿主](https://github.com/aasp-project/aasp-host/issues)，Web 网关报 [DSH](https://github.com/aasp-project/aasp-dsh/issues)，契约问题报 [AASP](https://github.com/aasp-project/aasp/issues)。
- 漏洞走[私密安全渠道](https://github.com/aasp-project/.github/blob/main/SECURITY.md)，入口不可用时只询问如何私下联系。行为问题与申诉走[单独渠道](https://github.com/aasp-project/.github/blob/main/REPORTING.md)。

请勿附上口令、私链、配置、视频、工作库、个人资料、原始日志或登录截图。

### 核对一次小改动

先从 [frameink.js](source/site/frameink.js) 看页面，再从 [frameink.mjs](source/apps/frameink.mjs) 查决定。说明写回前若来源变了会怎样。文档改动请用同一场景核对两种语言。保留署名、素材来历和确切改动范围。[清单](SOURCES.sha256)中十项输入任一项变化都须另行构建配对制品。不要替换视频或为通过检查而刷新清单。检查通过本身不授予发布权。
