# Performance Benchmark

## Device

- Device: `<fill in device model>`
- OS version: `<fill in OS version>`
- Refresh rate: `<fill in 60Hz / 90Hz / 120Hz>`
- Build commit: `<fill in git SHA>`

## What is usable in a release build

Use these tools for the actual benchmark numbers:

- **In-app timestamp instrumentation**: usable in release. This setup logs structured startup metrics with the `RNBenchmark` log tag.
- **`adb shell am start -S`**: usable in release. It gives a repeatable cold-start proxy by force-stopping and relaunching the activity.
- **`adb shell dumpsys gfxinfo <package> framestats`**: usable in release. Use this for dropped/slow/frozen frame counts during a controlled scroll pass.
- **Perfetto / system trace**: usable in release and best when you want to sanity-check where time is going across native + JS + render threads.
- **Profile GPU Rendering bars**: usable on-device in release for a quick visual jank sanity check, but not as the source of record.

Do **not** use these as the benchmark source of truth:

- **React Native Perf Monitor / FPS overlay**: useful in debug, not trustworthy for release benchmarking.
- **Most Flipper RN debugging workflows**: good for hypothesis generation, not for final release-mode numbers. Flipper is not the primary measurement path here.

## Metric definitions

These are the exact metrics this setup emits:

- **TTR**: `process start -> all above-the-fold top-level sections have completed first layout`
- **TTI**: `process start -> InteractionManager is idle and a post-idle animation frame has run`
- **Full page render time**: `process start -> every expected top-level section has completed first layout`
- **SDUI schema load**: bundled payload handoff time inside the app. Because the JSON is bundled for reproducibility, this is a **lower-bound proxy** for real network fetch time.
- **SDUI JSON parse**: `JSON.parse` time for the bundled SDUI payload.
- **SDUI view-build**: synchronous JS time spent converting the parsed SDUI tree into React elements for the initial home screen.
- **Scroll JS dropped-frame proxy**: requestAnimationFrame sampling during a full-page scroll. Treat this as **JS-thread-only proxy data**, not authoritative UI-thread dropped-frame truth.

Important honesty note: React Native does not expose a perfect "user literally tapped icon -> first painted pixel is visible" release-safe callback from JS. This setup therefore uses **process start** as the cold-start anchor for the in-app numbers. If you need literal tap-to-pixel timing, pair this with a manual Perfetto trace or high-frame-rate external video capture on the same device.

## Release build and install

```sh
cd android
gradlew assembleRelease
adb install -r app\build\outputs\apk\release\app-release.apk
```

If you are building on Windows from a very long checkout path, create a short junction first (for example `C:\rnperf`) and build from there. Otherwise CMake object paths can exceed Windows path-length limits during release builds.

Package name used below: `com.cars24_sdui`

## Repeatable benchmark procedure

### Run count

- Do **1 warm-up run per variant** after install and discard it.
- Then record **N = 10 cold-start runs per variant**.
- For scroll, do **5 full-page scroll runs per variant** after startup benchmarking is complete.

### Cold-start startup benchmark

Use the same commands for both variants; only change `benchmark_variant`.

1. Clear logs:

   ```sh
   adb logcat -c
   ```

2. Launch a cold start into the variant you want:

   ```sh
   adb shell am start -S -n com.cars24_sdui/.MainActivity --es benchmark_variant sdui
   ```

   ```sh
   adb shell am start -S -n com.cars24_sdui/.MainActivity --es benchmark_variant static
   ```

3. Read the structured result:

   ```sh
   adb logcat -d RNBenchmark:I *:S
   ```

4. Copy the `startup_complete` JSON into the raw-results table below.

Why `am start -S` instead of tapping the icon? It is more reproducible because it force-stops the app before launch. It does **not** include human tap latency or launcher animation time, so keep calling it a **cold-start proxy**, not absolute user-perceived launch time.

### Scroll benchmark

1. Launch the variant and wait until the screen is fully ready.
2. Reset frame stats so startup frames are excluded:

   ```sh
   adb shell dumpsys gfxinfo com.cars24_sdui reset
   ```

3. Perform one consistent **top-to-bottom full-page scroll**, then let momentum settle.
4. Pull the system frame stats:

   ```sh
   adb shell dumpsys gfxinfo com.cars24_sdui framestats
   ```

5. Also capture the in-app JS-thread proxy:

   ```sh
   adb logcat -d RNBenchmark:I *:S
   ```

Record these values:

- From `framestats`: slow / frozen / janky frame counts, plus any percentile summary you compute.
- From `scroll_complete`: `jsApproxDroppedFrames`, `averageJsFrameMs`, `worstJsFrameMs`, `maxOffsetYPx`.

### Optional Perfetto validation

If a skeptical reader wants thread-level validation, capture one Perfetto trace per variant during a cold start and one during the scroll pass. Use it to confirm whether time is dominated by:

- native startup before JS executes
- JS parse / execution
- layout / commit
- image upload / draw
- main-thread jank during scroll

Perfetto should be treated as the tie-breaker when the in-app timings and `gfxinfo` disagree.

## Raw startup numbers

| Run | Variant | TTR (ms) | TTI (ms) | Full render (ms) | SDUI schema load (ms) | SDUI JSON parse (ms) | SDUI view-build (ms) | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---|
| 1 | static |  |  |  | n/a | n/a | n/a |  |
| 2 | static |  |  |  | n/a | n/a | n/a |  |
| 3 | static |  |  |  | n/a | n/a | n/a |  |
| 4 | static |  |  |  | n/a | n/a | n/a |  |
| 5 | static |  |  |  | n/a | n/a | n/a |  |
| 6 | static |  |  |  | n/a | n/a | n/a |  |
| 7 | static |  |  |  | n/a | n/a | n/a |  |
| 8 | static |  |  |  | n/a | n/a | n/a |  |
| 9 | static |  |  |  | n/a | n/a | n/a |  |
| 10 | static |  |  |  | n/a | n/a | n/a |  |
| 1 | sdui |  |  |  |  |  |  |  |
| 2 | sdui |  |  |  |  |  |  |  |
| 3 | sdui |  |  |  |  |  |  |  |
| 4 | sdui |  |  |  |  |  |  |  |
| 5 | sdui |  |  |  |  |  |  |  |
| 6 | sdui |  |  |  |  |  |  |  |
| 7 | sdui |  |  |  |  |  |  |  |
| 8 | sdui |  |  |  |  |  |  |  |
| 9 | sdui |  |  |  |  |  |  |  |
| 10 | sdui |  |  |  |  |  |  |  |

## Raw scroll numbers

| Run | Variant | `gfxinfo` slow frames | `gfxinfo` frozen frames | JS approx dropped frames | Avg JS frame (ms) | Worst JS frame (ms) | Notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | static |  |  |  |  |  |  |
| 2 | static |  |  |  |  |  |  |
| 3 | static |  |  |  |  |  |  |
| 4 | static |  |  |  |  |  |  |
| 5 | static |  |  |  |  |  |  |
| 1 | sdui |  |  |  |  |  |  |
| 2 | sdui |  |  |  |  |  |  |
| 3 | sdui |  |  |  |  |  |  |
| 4 | sdui |  |  |  |  |  |  |
| 5 | sdui |  |  |  |  |  |  |

## Summary table

| Metric | Static mean | SDUI mean | SDUI overhead % |
|---|---:|---:|---:|
| TTR |  |  |  |
| TTI |  |  |  |
| Full render |  |  |  |
| Scroll slow frames |  |  |  |
| Scroll frozen frames |  |  |  |

## Overhead formula

Use this formula for every metric where **lower is better**:

```text
SDUI overhead % = ((SDUI_mean - Static_mean) / Static_mean) * 100
```

Examples:

- positive % => SDUI is slower / more expensive
- 0% => no difference
- negative % => SDUI is faster

## Optimization notes template

### What I tried after seeing the first numbers

- Hypothesis 1: `<fill in>`
- Change made: `<fill in>`
- Expected effect: `<fill in>`

### What worked

- `<fill in the optimization that measurably improved one or more metrics>`

### What did not work

- `<fill in the change that did not move the numbers or made them worse>`

### Follow-up ideas

- `<fill in next experiment>`
- `<fill in next experiment>`
