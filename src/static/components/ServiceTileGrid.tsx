import React from 'react';
import { View, Text, ScrollView, ImageBackground } from 'react-native';
import IMAGE_MAP from './images';
import { safeText } from './utils';
import { styles } from './sharedStyles';

export const StaticServiceTileGrid = ({ title, tiles }: { title: string; tiles: any[] }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <View style={styles.gridRow}>
      {tiles.map((tile) => (
        <View key={tile.id} style={styles.serviceTile}>
          {tile.image ? (
            <ImageBackground
              source={IMAGE_MAP[tile.image] ?? IMAGE_MAP.all}
              style={styles.serviceTileBackground}
            >
              <Text style={styles.serviceLabel} numberOfLines={1} ellipsizeMode="tail">
                {safeText(tile.label)}
              </Text>
            </ImageBackground>
          ) : null}
        </View>
      ))}
    </View>
  </View>
);

export default StaticServiceTileGrid;
