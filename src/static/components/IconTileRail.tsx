import React from 'react';
import { View, Text, ScrollView, Image } from 'react-native';
import IMAGE_MAP from './images';
import { safeText } from './utils';
import { styles } from './sharedStyles';

export const StaticIconTileRail = ({ title, tiles }: { title: string; tiles: any[] }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.iconTileRail}
      contentContainerStyle={styles.iconTileRailContent}
    >
      {tiles.map((tile) => (
        <View key={tile.id} style={styles.iconTile}>
          <Image source={IMAGE_MAP[tile.image] ?? IMAGE_MAP.all} style={styles.iconTileImage} />
          <Text style={styles.iconTileLabel}>{safeText(tile.label)}</Text>
        </View>
      ))}
    </ScrollView>
  </View>
);

export default StaticIconTileRail;
