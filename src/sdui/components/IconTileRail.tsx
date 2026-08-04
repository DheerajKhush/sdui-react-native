import React from 'react';
import {View, Text, ScrollView, Image} from 'react-native';
import type {SDUIComponentNode} from '../schema/types';
import IMAGE_MAP from './images';
import {safeText} from './utils';
import {styles} from './sharedStyles';

export const IconTileRail = {
  name: 'IconTileRail',
  description: 'Horizontal rail of large loan icons.',
  props: ['title', 'tiles'],
  render: (component: SDUIComponentNode) => (
    <View key={component.id} style={styles.section}>
      {component.props?.title ? <Text style={styles.sectionTitle}>{safeText(component.props?.title)}</Text> : null}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.iconTileRail}
        contentContainerStyle={styles.iconTileRailContent}
      >
        {Array.isArray(component.props?.tiles)
          ? component.props.tiles.map((tile: any) => (
              <View key={tile.id} style={styles.iconTile}>
                {tile.image ? (
                  <Image source={IMAGE_MAP[tile.image] ?? IMAGE_MAP.all} style={styles.iconTileImage} />
                ) : null}
                <Text style={styles.iconTileLabel}>{safeText(tile.label)}</Text>
              </View>
            ))
          : null}
      </ScrollView>
    </View>
  ),
};
