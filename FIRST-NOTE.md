# FrameInk · Your first editor’s note

[简体中文](FIRST-NOTE.zh-CN.md) · [FrameInk overview](README.md) · [Sample credits](DISTRIBUTION.md) · [Six steps in pictures](https://github.com/aasp-project/aasp/blob/main/docs/screens/SCREENS.md#frameink)

**Pair the lighthouse and sailboat clips with one quotation.** Skip the final clip of gulls for this exercise. Expect **2/2** when your draft is ready. The six-step screenshot tour uses all three clips, so it finishes at **3/3**.

The assistant looks up prepared cues for the ranges you choose. You only need the supplied sample, with no model or paid API. Skip to step 4 to see the finished text first.

## 1 · Put three files in one empty folder

Get the matching assets from the [experimental 0.2.0 release](https://github.com/aasp-project/aasp/releases/tag/preview-0.2.0). Verify their digests through a trusted source. Use only the supplied synthetic material on your local machine.

- `AASP-Public-Preview-0.2.0.zip` supplies the host and launcher.
- `AASP-FrameInk-Source-0.2.0.zip` supplies the app, sample and pairing record.
- `SHA256SUMS` lists the two SHA-256 digests.

In a macOS terminal, open the folder and check both archives.

```sh
shasum -a 256 -c SHA256SUMS
```

Look for `OK` beside both file names. Stop if a file is missing, untrusted or fails verification. Keep all three files. Extract only the main ZIP. If it is already extracted, enter its root and run only the last line.

```sh
unzip AASP-Public-Preview-0.2.0.zip
cd AASP-Public-Preview-0.2.0
python3 -IBS launch.py --check
```

Expect `Verified AASP 0.2.0 exp020-r04 independent without media`. The words `without media` are correct here. You’ve checked only the main kit. The sample hasn’t loaded and the service hasn’t started. Read `START.md` in the main kit before continuing.

## 2 · Start one local workspace

The reference setup uses macOS arm64, Python 3.9.6 and Node 24.22.3. The independent host also accepts Node 26.15.0. **Choose one launch method.** Give every host and sample combination its own new private directory.

`--allow-sample` means you agree to install the synthetic video and text. If you decline, omit both sample flags, use a different new directory as described in the main guide and skip this exercise.

**For your first run, use the independent host.** Stay in the main directory. This path needs no DSH installation, extra media tools or paid API.

```sh
python3 -IBS launch.py --home ../my-frameink --frameink ../AASP-FrameInk-Source-0.2.0.zip --allow-sample
```

<details>
<summary>Already using DSH Web? Show the alternative launch command</summary>

Use Node 24.22.3 and a trusted `@deepseek-ai/dsh@0.3.0-rc.2`. Read the gateway and isolation requirements in `docs/DSH.md` in the main kit. Use the gateway to open the Web sidebar, then sign in to AASP separately.

```sh
python3 -IBS launch.py --home ../my-dsh-frameink --host dsh --dsh "$(command -v dsh)" --frameink ../AASP-FrameInk-Source-0.2.0.zip --allow-sample
```

</details>

**Sign in.** Leave the terminal open and follow the local address printed for this run. Within five minutes, enter only the single-use `code` from the specified private `owner.json`. Keep the file, links and sign-in screen private. Open FrameInk and look for the silent harbor and **Editor notes**.

Stop if pairing fails. The sample’s `PAIR.json` binds it to the entire main ZIP. The main kit also checks the four sample source files. A source checkout cannot replace the release assets.

## 3 · Share two clips with the assistant

1. Under **Clip order**, choose **Remove range** on the third clip. Keep **0–4 seconds** and **4–8 seconds** in that order. Use whole seconds. The end is excluded.
2. Open **Choose exact excerpt**. Highlight `The lantern turns above the harbor.` including the period, then choose **Use selection**.
3. Send `select` in **Assistant**. Check both ranges and the shared quotation. Unsaved edits stay in this window.
4. For a reminder, the owner can now choose **Watch → One observer**.
5. Send `outline` and watch the clip count. At **2/2**, check the draft and its sources. A new reader with the right access can verify the same progress.

<details>
<summary>How can I check progress if I missed a reminder?</summary>

Read the saved work or send `status`. The observer checks progress using a local rule. Two observers can share a single alert attempt for a change. **Do not disturb** suppresses alerts and **Stop watching** ends observation. You can miss an alert when the window is closed. Observation stops when permission ends or the service exits. A reminder gives no permission to write.

</details>

## 4 · Check the draft and decide whether to save it

```text
0–4s  A lantern above the pier
4–8s  A sail moves through the reflection

The lantern turns above the harbor.
```

The first two lines are prepared cues for your time ranges. The last line is the sentence you selected. The words stay in English in both interfaces. The app does not transcribe audio, interpret video or read personal footage. If the words differ, check the selection first.

- **Submit.** Read the saved draft and send `submit`. Under **Review & approve**, check the source, scope and who will write it.
- **Approve.** If correct, allow one local write for up to ten minutes. The final note has yet to be written.
- **Write.** Send `write` once while approval is current. Look for the saved local note and its receipt. External delivery remains unconfirmed. If a reply is lost, check the original action without resending it.

## 5 · What else can you make with the same footage?

Choose **Linked piece** and set a new purpose. Keep the clips and quotation together or drop both. You can keep just the title and choose new material. Check what the immediately preceding piece offers each time. Approval and control do not carry over. Unresolved earlier work can remain open.

**Try a correction separately.** In a fresh installation, change the editor notes before writing. Choose the current quotation and save a revision. Hand off control if necessary, then delegate again and seek fresh approval. Preparation based on the old source cannot authorize this write.

Press Ctrl+C once and wait for exit. For a restart, keep both archives and the checksum file, use the original command and directory, sign in again and verify the saved work. See the main guide for backup and recovery. Keep the earlier recording setup separate. The files under `source/` require the matching host, current binding and permission checks.
