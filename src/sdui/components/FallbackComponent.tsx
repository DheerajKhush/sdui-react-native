import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import type {SDUIComponentNode} from '../schema/types';

const styles = StyleSheet.create({
  fallbackContainer: {
    backgroundColor: '#fff3cd',
    borderRadius: 8,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#ffc107',
  },
  fallbackTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#856404',
    marginBottom: 8,
  },
  fallbackMessage: {
    fontSize: 12,
    color: '#856404',
    marginBottom: 6,
    lineHeight: 18,
  },
  fallbackTypeLabel: {
    fontSize: 11,
    color: '#856404',
    fontStyle: 'italic',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(133, 100, 4, 0.2)',
  },
});

export const FallbackComponent = {
  name: 'FallbackComponent',
  description: 'Fallback component for unknown types.',
  props: ['originalType', 'componentId'],
  render: (component: SDUIComponentNode) => {
    const originalType = component.props?.originalType || 'Unknown';
    const componentId = component.props?.componentId || 'unknown-id';

    return (
      <View key={component.id} style={styles.fallbackContainer}>
        <Text style={styles.fallbackTitle}>⚠️ Component Not Recognized</Text>
        <Text style={styles.fallbackMessage}>
          This component type is not yet supported in the UI rendering system.
        </Text>
        <Text style={styles.fallbackTypeLabel}>
          Type: {String(originalType)} (ID: {String(componentId)})
        </Text>
      </View>
    );
  },
};

export default FallbackComponent;
