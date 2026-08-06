import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

export function DestinationPlaceholder({screenId}: {screenId: string}) {
  const title = screenId.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  return (
    <View style={styles.placeholder}>
      <Text style={styles.icon}>🚗</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>This section is coming soon</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 32,
  },
  icon: {
    fontSize: 56,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    color: '#6b7280',
    textAlign: 'center',
  },
});
