package com.cars24_sdui

import android.content.Intent
import android.os.Bundle
import com.cars24_sdui.benchmark.BenchmarkStartup
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate

class MainActivity : ReactActivity() {
  override fun onCreate(savedInstanceState: Bundle?) {
   initialBenchmarkVariant = resolveBenchmarkVariant(intent)
   BenchmarkStartup.captureActivityCreate()
   super.onCreate(savedInstanceState)
  }

  override fun onNewIntent(intent: Intent) {
   super.onNewIntent(intent)
   setIntent(intent)
   initialBenchmarkVariant = resolveBenchmarkVariant(intent)
  }

  /**
   * Returns the name of the main component registered from JavaScript. This is used to schedule
   * rendering of the component.
   */
  override fun getMainComponentName(): String = "Cars24_sdui"

  /**
   * Returns the instance of the [ReactActivityDelegate]. We use [DefaultReactActivityDelegate]
   * which allows you to enable New Architecture with a single boolean flags [fabricEnabled]
   */
  override fun createReactActivityDelegate(): ReactActivityDelegate =
      object : DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled) {
        override fun getLaunchOptions(): Bundle =
            Bundle().apply {
              putString(BENCHMARK_VARIANT_EXTRA, resolveBenchmarkVariant(intent))
            }
      }

  companion object {
    const val BENCHMARK_VARIANT_EXTRA = "benchmark_variant"
    var initialBenchmarkVariant: String = "sdui"

    private fun resolveBenchmarkVariant(intent: Intent?): String {
      return if (intent?.getStringExtra(BENCHMARK_VARIANT_EXTRA) == "static") {
        "static"
      } else {
        "sdui"
      }
    }
  }
}
