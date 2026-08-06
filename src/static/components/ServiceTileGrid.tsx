import React from 'react';
import {View, Text, ImageBackground, Dimensions, TouchableOpacity} from 'react-native';
import IMAGE_MAP from './images';
import {safeText} from './utils';
import {styles} from './sharedStyles';
import {useSDUIActionContext} from '../../sdui/actions';

const SCREEN_WIDTH = Dimensions.get('window').width;
const HORIZONTAL_PADDING = Math.max(16, Math.round(SCREEN_WIDTH * 0.04));

export const StaticServiceTileGrid = ({title, tiles}: {title: string; tiles: any[]}) => {
  const {dispatchAction} = useSDUIActionContext();
  const columns = 3;
  const tileWidth = Math.round((SCREEN_WIDTH - HORIZONTAL_PADDING * 2 - 14 * (columns - 1)) / columns);
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.gridRow}>
        {tiles.map(tile => (
          <TouchableOpacity
            key={tile.id}
            style={[styles.serviceTile, {width: tileWidth}]}
            onPress={() => dispatchAction({type: 'navigate', target: {screenId: tile.id.replace('service_', '')}})}
            activeOpacity={0.8}>
            {tile.image ? (
              <ImageBackground
                source={IMAGE_MAP[tile.image] ?? IMAGE_MAP.all}
                style={styles.serviceTileBackground}>
                <Text style={styles.serviceLabel} numberOfLines={1} ellipsizeMode="tail">
                  {safeText(tile.label)}
                </Text>
              </ImageBackground>
            ) : null}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default StaticServiceTileGrid;
