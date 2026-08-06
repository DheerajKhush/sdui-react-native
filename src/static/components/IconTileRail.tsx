import React from 'react';
import {View, Text, ScrollView, Image, TouchableOpacity} from 'react-native';
import IMAGE_MAP from './images';
import {safeText} from './utils';
import {styles} from './sharedStyles';
import {useSDUIActionContext} from '../../sdui/actions';

export const StaticIconTileRail = ({title, tiles}: {title: string; tiles: any[]}) => {
  const {dispatchAction} = useSDUIActionContext();
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.iconTileRail}
        contentContainerStyle={styles.iconTileRailContent}>
        {tiles.map(tile => (
          <TouchableOpacity
            key={tile.id}
            style={styles.iconTile}
            onPress={() => dispatchAction({type: 'navigate', target: {screenId: tile.id.replace('_tile', '')}})}
            activeOpacity={0.8}>
            <Image source={IMAGE_MAP[tile.image] ?? IMAGE_MAP.all} style={styles.iconTileImage} />
            <Text style={styles.iconTileLabel}>{safeText(tile.label)}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default StaticIconTileRail;
