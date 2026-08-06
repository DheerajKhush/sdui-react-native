import React from 'react';
import {View, Text, ScrollView, Image, TouchableOpacity} from 'react-native';
import type {SDUIComponentNode} from '../schema/types';
import IMAGE_MAP from './images';
import {safeText, RenderOptions} from './utils';
import {styles} from './sharedStyles';
import {useSDUIActionContext} from '../actions';

const IconTileRailComponent = (props: {component: SDUIComponentNode; options?: RenderOptions}) => {
  const {component} = props;
  const {dispatchAction} = useSDUIActionContext();

  const handleTilePress = async (tileId: string) => {
    // Generate a navigate action based on the tile ID
    const screenMap: Record<string, string> = {
      used_car_loan_tile: 'used_car_loan',
      loan_against_car_tile: 'loan_against_car',
      personal_loan_tile: 'personal_loan',
      credit_score_tile: 'credit_score',
    };

    const screenId = screenMap[tileId] || 'home';
    const navigateAction = {
      type: 'navigate' as const,
      target: {screenId},
      params: {
        _fromComponentId: component.id,
        _fromComponentType: component.type,
        _fromTileId: tileId,
      },
    };

    await dispatchAction(navigateAction);
  };

  return (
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
              <TouchableOpacity 
                key={tile.id} 
                style={styles.iconTile}
                onPress={() => handleTilePress(tile.id)}
              >
                {tile.image ? (
                  <Image source={IMAGE_MAP[tile.image] ?? IMAGE_MAP.all} style={styles.iconTileImage} />
                ) : null}
                <Text style={styles.iconTileLabel}>{safeText(tile.label)}</Text>
              </TouchableOpacity>
            ))
          : null}
      </ScrollView>
    </View>
  );
};

export const IconTileRail = {
  name: 'IconTileRail',
  description: 'Horizontal rail of large loan icons.',
  props: ['title', 'tiles'],
  render: (component: SDUIComponentNode, options?: RenderOptions) => (
    <IconTileRailComponent component={component} options={options} />
  ),
};
