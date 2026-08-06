import React from 'react';
import {View, Text, ScrollView, ImageBackground, Dimensions, TouchableOpacity} from 'react-native';
import type {SDUIComponentNode} from '../schema/types';
import IMAGE_MAP from './images';
import {safeText, RenderOptions} from './utils';
import {styles} from './sharedStyles';
import {useSDUIActionContext} from '../actions';

const SCREEN_WIDTH = Dimensions.get('window').width;
const HORIZONTAL_PADDING = Math.max(16, Math.round(SCREEN_WIDTH * 0.04));

const ServiceTileGridComponent = (props: {component: SDUIComponentNode; options?: RenderOptions}) => {
  const {component} = props;
  const tiles = Array.isArray(component.props?.tiles) ? component.props.tiles : [];
  const isGrid = component.props?.layout === 'grid' || component.props?.scrollable === false;
  const columns = Math.max(1, Number(component.props?.columns ?? 2));
  const tileWidth = Math.round((SCREEN_WIDTH - HORIZONTAL_PADDING * 2 - 14 * (columns - 1)) / columns);
  const {dispatchAction} = useSDUIActionContext();

  const handleTilePress = async (tileId: string) => {
    // Generate a navigate action based on the service tile ID
    const screenMap: Record<string, string> = {
      service_pdi: 'pdi_service',
      service_used_check: 'used_car_check',
      service_history: 'vehicle_history',
      service_challan: 'challan_check',
      service_insurance: 'insurance_check',
      service_odometer: 'odometer_check',
    };

    const screenId = screenMap[tileId] || 'home';
    const navigateAction = {
      type: 'navigate' as const,
      target: {screenId},
      params: {
        _fromComponentId: component.id,
        _fromComponentType: component.type,
        _fromServiceId: tileId,
      },
    };

    await dispatchAction(navigateAction);
  };

  return (
    <View key={component.id} style={styles.section}>
      <Text style={styles.sectionTitle}>{safeText(component.props?.title)}</Text>
      {isGrid ? (
        <View style={styles.gridRow}>
          {tiles.map((tile: any) => (
            <TouchableOpacity 
              key={tile.id} 
              style={[styles.serviceTile, {width: tileWidth}]}
              onPress={() => handleTilePress(tile.id)}
            > 
              {tile.image ? (
                <ImageBackground source={IMAGE_MAP[tile.image] ?? IMAGE_MAP.all} style={styles.serviceTileBackground}>
                  <Text style={styles.serviceLabel} numberOfLines={1} ellipsizeMode="tail">
                    {safeText(tile.label)}
                  </Text>
                </ImageBackground>
              ) : null}
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.gridRow}
          contentContainerStyle={styles.gridRowContent}
        >
          {tiles.map((tile: any) => (
            <TouchableOpacity 
              key={tile.id}
              onPress={() => handleTilePress(tile.id)}
            >
              {tile.image ? (
                <ImageBackground source={IMAGE_MAP[tile.image] ?? IMAGE_MAP.all} style={styles.serviceTile}>
                  <Text style={styles.serviceLabel}>{safeText(tile.label)}</Text>
                </ImageBackground>
              ) : null}
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </View>
  );
};

export const ServiceTileGrid = {
  name: 'ServiceTileGrid',
  description: 'Grid of car check service tiles.',
  props: ['title', 'tiles', 'layout', 'columns', 'scrollable'],
  render: (component: SDUIComponentNode, options?: RenderOptions) => (
    <ServiceTileGridComponent component={component} options={options} />
  ),
};
