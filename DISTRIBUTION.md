# FrameInk sources · 0.2.0

Copyright © 2026 AASP Project. [MIT](LICENSES/MIT.txt) covers the original application, client and drawing code. [CC BY 4.0](LICENSES/CC-BY-4.0.txt) covers the original silent sample, accompanying editorial material and documentation. Credit AASP Project, FrameInk, Collaboration Preview 0.2.0, 2026. Keep applicable notices and indicate changes.

- [harbor.js](source/kit/harbor.js) draws the synthetic scene using the Canvas API. [harbor.webm](source/apps/harbor.webm) is a pre-encoded silent VP8 video at 960 × 540, 24 frames per second, 288 frames. Production used a browser encoder and local remuxing. Neither the encoder nor FFmpeg is distributed here.
- [frameink.mjs](source/apps/frameink.mjs) pins the exact video, maps whole seconds to byte boundaries for that file, supplies the cues and implements local work. Regenerating an equivalent-looking movie can change its digest and boundaries. Use the supplied bytes with this version.
- [frameink.js](source/site/frameink.js) presents the shared records. The main release supplies the runtime and its own notices. See [the guide](START.md).

## 来源与署名

原创应用、客户端和绘制代码采用 MIT。原创无声样本、配套编辑材料与文档采用 CC BY 4.0。按以上名称、版本与年份署名，保留适用声明并注明修改。示例为 Canvas 绘制、浏览器编码后本地重封装的 VP8 视频，960 × 540、每秒 24 帧、共 288 帧。不附带编码器和 FFmpeg。应用固定了样本字节及区间，重新编码可能改变摘要与边界。请与配套主归档一起使用。见[指南](START.zh-CN.md)。
