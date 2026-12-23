import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SDUIActionProvider } from './src/sdui/actions';
import { NavigationShell } from './src/sdui/NavigationShell';
import { BenchmarkProvider, resolveBenchmarkVariant } from './src/benchmark';
import type { BenchmarkVariant } from './src/benchmark';
import StaticHomeScreen from './src/static/StaticHomeScreen';
import StaticScreenHost from './src/static/StaticScreenHost';

export interface AppProps {
  benchmarkVariant?: BenchmarkVariant;
}

export default function App({ benchmarkVariant }: AppProps) {
  const variant = resolveBenchmarkVariant(benchmarkVariant);

  return (
    <BenchmarkProvider variant={variant}>
      <View style={styles.root}>
        <StatusBar
          barStyle="light-content"
          translucent
          backgroundColor="#402cd3"
        />
        <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
          {variant === 'static' ? (
            // Choose between StaticHomeScreen or StaticScreenHost
            <SDUIActionProvider>
              <StaticHomeScreen />
            </SDUIActionProvider>
          ) : (
            <SDUIActionProvider>
              <NavigationShell
                ScreenHostComponent={variant === 'static' ? StaticScreenHost : undefined}
              />
            </SDUIActionProvider>
          )}
        </SafeAreaView>
      </View>
    </BenchmarkProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#fff',
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
