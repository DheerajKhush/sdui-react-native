import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './sharedStyles';

export const StaticAppStatusHeader = () => (
  <View style={styles.statusHeader}>
    <View style={styles.headerLeft}>
      <View style={styles.headerLocationIcon}>
        <Text style={styles.headerLocationPin}>•</Text>
      </View>
      <View style={styles.headerLeft}>
        <Text style={styles.headerLocationText}>Agra</Text>
        <Text style={styles.headerChevron}>⌄</Text>
      </View>
    </View>
    <View style={styles.headerProfile}>
      <Text style={styles.profileInitial}>♡</Text>
    </View>
  </View>
);

export default StaticAppStatusHeader;
