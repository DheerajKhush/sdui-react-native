package com.cars24_sdui.benchmark

import android.os.SystemClock

object BenchmarkStartup {
  @Volatile
  var processStartUptimeMs: Double = 0.0

  @Volatile
  var activityCreateUptimeMs: Double = 0.0

  fun nowUptimeMs(): Double = SystemClock.elapsedRealtimeNanos() / 1_000_000.0

  fun captureProcessStartIfNeeded() {
    if (processStartUptimeMs == 0.0) {
      processStartUptimeMs = nowUptimeMs()
    }
  }

  fun captureActivityCreate() {
    activityCreateUptimeMs = nowUptimeMs()
  }
}
