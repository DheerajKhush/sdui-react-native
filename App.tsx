import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SDUIActionProvider } from './src/sdui/actions';
import { NavigationShell } from './src/sdui/NavigationShell';
import StaticScreenHost from './src/static/StaticScreenHost';

// Toggle to 'static' for benchmarking the hardcoded render path
const RENDER_MODE: 'sdui' | 'static' = 'sdui';

export default function App() {
  return (
    <View style={styles.root}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="#402cd3"
      />
      <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
        <SDUIActionProvider>
          <NavigationShell
            ScreenHostComponent={RENDER_MODE === 'static' ? StaticScreenHost : undefined}
          />
        </SDUIActionProvider>
      </SafeAreaView>
    </View>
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
