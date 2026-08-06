import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './sharedStyles';

export const StaticSectionHeader = ({ title, badge }: { title: string; badge?: string }) => (
  <View style={styles.sectionHeaderRow}>
    <Text style={styles.sectionHeaderTitle}>{title}</Text>
    {badge ? (
      <View style={styles.sectionHeaderBadge}>
        <Text style={styles.sectionHeaderBadgeText}>{badge}</Text>
      </View>
    ) : null}
  </View>
);

export default StaticSectionHeader;
