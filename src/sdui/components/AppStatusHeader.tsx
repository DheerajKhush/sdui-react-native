import React from 'react';
import {View, Text} from 'react-native';
import type {SDUIComponentNode} from '../schema/types';
import {safeText} from './utils';
import {styles} from './sharedStyles';

export const AppStatusHeader = {
  name: 'AppStatusHeader',
  description: 'Top status header with location and profile.',
  props: ['location', 'profileIcon'],
  render: (component: SDUIComponentNode) => (
    <View key={component.id} style={styles.statusHeader}>
      <View style={styles.headerLeft}>
        <View style={styles.headerLocationIcon}>
          <Text style={styles.headerLocationPin}>•</Text>
        </View>
        <View style={styles.headerLeft}>
          <Text style={styles.headerLocationText}>{safeText(component.props?.location)}</Text>
          <Text style={styles.headerChevron}>⌄</Text>
        </View>
      </View>
      <View style={styles.headerProfile}>
        <Text style={styles.profileInitial}>♡</Text>
      </View>
    </View>
  ),
};
