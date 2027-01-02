# FrameInk

[简体中文](README.zh-CN.md) · [Write your first note](FIRST-NOTE.md) · [Six steps in pictures](https://github.com/aasp-project/aasp/blob/main/docs/screens/SCREENS.md#frameink) · [Credits](DISTRIBUTION.md)

**Turn twelve seconds of silent footage and one quotation into an editor’s note.** Pick the shots on the page, ask the assistant to assemble them in chat, then return to the same note to check progress, review the text and decide whether to save it locally.

<picture>
  <source media="(max-width: 640px)" srcset="docs/harbor-small-en.png">
  <img src="docs/harbor-en.png" alt="The silent sample has three cues. A lantern above the pier at 0–4 s, a sail crossing the reflection at 4–8 s and gulls over the hillside at 8–12 s.">
</picture>

*Each four-second range has a prepared cue. You can select the sentence at the bottom from the editor’s notes.*

FrameInk is the flagship reference app for the [AASP](https://github.com/aasp-project/aasp) 0.2.0 Experimental Collaboration Preview. The exercise runs locally on synthetic material. Explicit commands assemble the supplied cues. No model, paid API, transcription or video recognition is involved.

## Why does chat say 0/3 when the page shows 1/3?

Keep the three ranges under **Clip order**. In **Editor notes → Choose exact excerpt**, highlight `The lantern turns above the harbor.` including the period. Choose **Use selection**.

So far, only your window has the selection. Send `select` to share the clips and quotation with the assistant. Send `outline` to start the draft.

![The earlier Assistant message shows 0/3. The current FrameInk workspace shows the first of three clip notes ready.](https://raw.githubusercontent.com/aasp-project/aasp/52a4a76653ea4e03423dbafa40aac602666d3fd3/docs/screens/media/09b-running-en.png)

*The reply records progress when you asked. The workspace shows the current count. A reader with their own access to the note can open a fresh window and check the prepared clips.*

For a reminder, the owner can choose **Watch → One observer** before sending `outline`. When the last clip is ready, a local rule tries to show a reminder. You can still check the draft if you miss it. Dismissing the reminder grants no permission to write.

## What’s left at 3/3?

1. **Submit for review.** Read the saved draft and send `submit`. Under **Review & approve**, check the title, clip order, quotation and who will write the note. If the source changes, stop, select the current text and repeat preparation and review.
2. **Approve one write.** Approval covers this note for up to ten minutes. Editing, pausing or handing off control can end it sooner.
3. **Write and check.** Send `write` once while approval is current. Look for the local note and its receipt. If the reply is lost, check the original action before proceeding. Only the local save is confirmed.

<details>
<summary>See the three ranges, quotation and one-write limit in the approval dialog</summary>

![The owner reviews three ranges, the corresponding cues and the selected quotation before permitting one local write.](https://raw.githubusercontent.com/aasp-project/aasp/52a4a76653ea4e03423dbafa40aac602666d3fd3/docs/screens/media/11-scope-en.png)

</details>

### Make a second cut

Choose **Linked piece** and set a new purpose. As in the [illustrated example](https://github.com/aasp-project/aasp/blob/main/docs/screens/SCREENS.md#frameink), keep the clips and quotation together, then give the note a new title, *Last light on the pier*. Progress starts at 0/3. You can also keep just the title and choose new material. The original note stays saved. Its approval does not carry over.

## Try the two-clip exercise

[Your first note](FIRST-NOTE.md) uses the first two shots, so **2/2** means preparation is complete. Cloning this repository gives you the source. To run it, you also need the host and a pairing record generated for the release.

1. Get `AASP-Public-Preview-0.2.0.zip`, `AASP-FrameInk-Source-0.2.0.zip` and `SHA256SUMS` from the [0.2.0 release](https://github.com/aasp-project/aasp/releases/tag/preview-0.2.0). Check both archives against trusted digests before extracting. Stop if anything is missing or fails to match.
2. Keep both ZIPs and the checksum file together. Extract only the main ZIP. If you agree to install the sample, follow the [walkthrough](FIRST-NOTE.md) to start and sign in. See also the [original kit instructions](https://github.com/aasp-project/aasp-frameink/blob/1af482db6aac29d194c9cda6df37a5b3f87bc6ad/START.md).
3. Use separate, fresh private directories for the independent host and DSH Web. Sign in again after a restart and check the saved work. Stop the service before switching back to 0.1.0, the designated public edition. Use its own kit and data for the earlier recording exercise.

## Read the code behind the scene

- [The page](source/site/frameink.js) shares the selection from one window with the application.
- [The application](source/apps/frameink.mjs) checks clip bytes, records progress and consumes a single approval.
- [The drawing code](source/kit/harbor.js) builds the harbor scene. Keep the bytes of the [original video](source/apps/harbor.webm) intact.

[Contribute or report a problem](CONTRIBUTING.md) · [Installation and pairing](https://github.com/aasp-project/aasp-host/issues) · [Paired inputs](SOURCES.sha256) · [Narrow screens](https://github.com/aasp-project/aasp/blob/main/docs/screens/SCREENS.md#narrow-screens)

The opening illustration pairs a FrameInk still with timecodes, cues and an excerpt. The DSH Web screenshots were captured separately in both languages on `exp020-r03` and checked against `exp020-r04`. [Screenshot and icon credits](https://github.com/aasp-project/aasp/blob/preview-0.2.0/docs/screens/CREDITS.md) · [AASP Project, FrameInk 0.2.0, 2026. MIT code, CC BY 4.0 original media and documentation](DISTRIBUTION.md)
