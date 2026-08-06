package com.cars24_sdui

import com.cars24_sdui.benchmark.BenchmarkPackage
import com.cars24_sdui.benchmark.BenchmarkStartup
import android.app.Application
import com.facebook.react.PackageList
import com.facebook.react.ReactApplication
import com.facebook.react.ReactHost
import com.facebook.react.ReactNativeApplicationEntryPoint.loadReactNative
import com.facebook.react.defaults.DefaultReactHost.getDefaultReactHost

class MainApplication : Application(), ReactApplication {

  override val reactHost: ReactHost by lazy {
    getDefaultReactHost(
      context = applicationContext,
      packageList =
        PackageList(this).packages.apply {
          add(BenchmarkPackage())
        },
    )
  }

  override fun onCreate() {
    BenchmarkStartup.captureProcessStartIfNeeded()
    super.onCreate()
    loadReactNative(this)
  }
}
