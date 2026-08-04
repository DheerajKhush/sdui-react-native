import React from 'react';
import {View, Text} from 'react-native';
import type {SDUIComponentNode} from '../schema/types';
import {safeText} from './utils';
import {styles} from './sharedStyles';

export const SectionHeader = {
  name: 'SectionHeader',
  description: 'Section heading with optional badge.',
  props: ['title', 'badge'],
  render: (component: SDUIComponentNode) => (
    <View key={component.id} style={styles.sectionHeaderRow}>
      <Text style={styles.sectionHeaderTitle}>{safeText(component.props?.title)}</Text>
      {component.props?.badge ? (
        <View style={styles.sectionHeaderBadge}>
          <Text style={styles.sectionHeaderBadgeText}>{safeText(component.props?.badge)}</Text>
        </View>
      ) : null}
    </View>
  ),
};
