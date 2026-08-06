import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './sharedStyles';

export const StaticSearchHeader = () => (
  <View style={styles.searchHeader}>
    <TouchableOpacity style={styles.searchCard} activeOpacity={0.8}>
      <View style={styles.searchIconBubble}>
        <Text style={styles.searchIconText}>⌕</Text>
      </View>
      <Text style={styles.searchText} numberOfLines={1} ellipsizeMode="tail">
        Search Baleno
      </Text>
    </TouchableOpacity>
  </View>
);

export default StaticSearchHeader;
