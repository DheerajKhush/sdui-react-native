import React from 'react';
import {SafeAreaView, StyleSheet, Text, View} from 'react-native';

export default function ComparisonScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Hardcoded Comparison Screen</Text>
        <Text style={styles.copy}>This placeholder will later be benchmarked against the SDUI renderer.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
  copy: {
    fontSize: 14,
    color: '#666',
  },
});
