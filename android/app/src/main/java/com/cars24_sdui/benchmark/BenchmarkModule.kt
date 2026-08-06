package com.cars24_sdui.benchmark

import android.util.Log
import com.cars24_sdui.MainActivity
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class BenchmarkModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {
  private val moduleLoadUptimeMs = BenchmarkStartup.nowUptimeMs()

  override fun getName(): String = "RNBenchmark"

  override fun getConstants(): MutableMap<String, Any> =
      mutableMapOf(
          "processStartUptimeMs" to BenchmarkStartup.processStartUptimeMs,
          "activityCreateUptimeMs" to BenchmarkStartup.activityCreateUptimeMs,
          "moduleLoadUptimeMs" to moduleLoadUptimeMs,
          "initialBenchmarkVariant" to MainActivity.initialBenchmarkVariant,
          "platformSupportsUptime" to true,
      )

  @ReactMethod
  fun logBenchmarkEvent(name: String, payload: String) {
    Log.i(LOG_TAG, "$name $payload")
  }

  companion object {
    private const val LOG_TAG = "RNBenchmark"
  }
}
