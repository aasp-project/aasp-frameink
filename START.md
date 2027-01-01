# FrameInk · Carry a story across edits

**Experimental · Local only · Synthetic data** · exp020-r04

The owner must enable observation. A displayed reminder and its acknowledgement cannot approve a write. Check the current source before writing.

[简体中文](START.zh-CN.md) · `PAIR.json` · [Source and credit](DISTRIBUTION.md)

FrameInk is an optional application for AASP Collaboration Preview 0.2.0. It works with a silent, original twelve-second harbor scene, a short editorial text and prepared English cues. It reads ranges of the supplied file. It does not recognize speech, infer video content, open personal footage or send anything to an external service. No additional media tools are required.

## Check the pair before use

Use the main archive's START.md first. Obtain trusted checksums separately. Keep `AASP-Public-Preview-0.2.0.zip`, `AASP-FrameInk-Source-0.2.0.zip` and `SHA256SUMS` together. In their folder run `shasum -a 256 -c SHA256SUMS`. Stop unless both files match. PAIR.json binds this sample to the entire main ZIP. The main archive also pins the four sample sources. Do not combine different builds.

From the extracted main directory choose one command only after consenting to the local sample. Use a fresh home for each combination. The second command also needs the DSH Web setup in the main guide. To decline, leave out both sample flags and start the main applications in a separate home. No extraction of the sample is required for launch.

```sh
python3 -IBS launch.py --home ../my-frameink --frameink ../AASP-FrameInk-Source-0.2.0.zip --allow-sample
```

```sh
python3 -IBS launch.py --home ../my-dsh-frameink --host dsh --dsh "$(command -v dsh)" --frameink ../AASP-FrameInk-Source-0.2.0.zip --allow-sample
```

## Prepare and write a note

1. Open FrameInk. Choose whole-second video ranges and an exact excerpt. In **Assistant**, send `select`. Check what was shared. An unsaved edit stays in the current window.
2. If you want local background updates, choose **Watch → One observer**. The observer has separate permission to check this work without waiting for a chat request. Two observers can check the same work and share one alert attempt. Use **Do not disturb** to suppress alerts or **Stop watching** to end monitoring.
3. Send `outline` to authorize local preparation. Watch the per-clip evidence. A new reader can check the same progress. Closing a view can leave a reminder unseen. Watchers stop on service exit or loss of their authority. There is no guarantee of display.
4. Check the saved draft. Send `submit`. Review the selection, scope and executor on the page. Approve only if correct, then send `write`. Check the local output and the receipt. Approval alone does not save the final note. No external delivery is confirmed.
5. Use **Linked piece** to set a new purpose. Choose what to keep from the immediate predecessor. Keep both clips and excerpt together or leave both out. A retained title can be used with new material. Previous approvals never transfer. Earlier unresolved work can remain open. Inspect the offered materials again for a third piece.
6. To try a source correction use a new test installation. Change the editor notes before writing. Recheck the new version, select current text and revise. Earlier preparation based on superseded material cannot justify a write. Transfer and prepare again if needed. After restart use a new sign-in and check the same saved work before taking another step.

See the main guide for stopping, backups and isolation. Do not mix this installation with a previous media profile. The runnable source files are under `source/`. They require the matching host, current binding and access checks.
