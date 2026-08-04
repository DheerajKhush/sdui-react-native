import React from 'react';
import {View, Text, ScrollView, ImageBackground} from 'react-native';
import type {SDUIComponentNode} from '../schema/types';
import IMAGE_MAP from './images';
import {safeText, RenderOptions} from './utils';
import {styles} from './sharedStyles';

export const FeaturedCardRail = {
  name: 'FeaturedCardRail',
  description: 'Horizontal rail of feature cards.',
  props: ['cards'],
  render: (component: SDUIComponentNode) => (
    <ScrollView
      key={component.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.featuredCardRail}
      contentContainerStyle={styles.featuredCardRailContent}
    >
      {Array.isArray(component.props?.cards)
        ? component.props.cards.map((card: any) => (
            <View key={card.id}>
              {card.image ? (
                <ImageBackground
                  source={IMAGE_MAP[card.image] ?? IMAGE_MAP.all}
                  style={styles.featuredCard}
                >
                  <Text style={styles.featuredCardTitle}>{safeText(card.title)}</Text>
                </ImageBackground>
              ) : null}
            </View>
          ))
        : null}
    </ScrollView>
  ),
};
