import React from 'react';
import {View, Text, ScrollView, ImageBackground, TouchableOpacity} from 'react-native';
import type {SDUIComponentNode} from '../schema/types';
import IMAGE_MAP from './images';
import {safeText, RenderOptions} from './utils';
import {styles} from './sharedStyles';
import {useSDUIActionContext} from '../actions';

const FeaturedCardRailComponent = (props: {component: SDUIComponentNode; options?: RenderOptions}) => {
  const {component} = props;
  const {dispatchAction} = useSDUIActionContext();

  const handleCardPress = async (cardId: string) => {
    // Generate a navigate action based on the card ID
    const screenMap: Record<string, string> = {
      all_used_cars_card: 'all_used_cars',
      budget_used_cars_card: 'budget_used_cars',
      premium_used_cars_card: 'premium_used_cars',
      new_cars_card: 'new_cars',
      new_bike_card: 'new_bikes',
      sell_your_car_car: 'sell_car',
      check_car_valuation_card: 'valuation',
      scrap_your_car_card: 'scrap_car',
      exchange_your_car_card: 'exchange_car',
      carousel_1: 'carousel_detail_1',
      carousel_2: 'carousel_detail_2',
    };

    const screenId = screenMap[cardId] || 'home';
    const navigateAction = {
      type: 'navigate' as const,
      target: {screenId},
      params: {
        _fromComponentId: component.id,
        _fromComponentType: component.type,
        _fromCardId: cardId,
      },
    };

    await dispatchAction(navigateAction);
  };

  return (
    <ScrollView
      key={component.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.featuredCardRail}
      contentContainerStyle={styles.featuredCardRailContent}
    >
      {Array.isArray(component.props?.cards)
        ? component.props.cards.map((card: any) => (
            <TouchableOpacity key={card.id} onPress={() => handleCardPress(card.id)}>
              {card.image ? (
                <ImageBackground
                  source={IMAGE_MAP[card.image] ?? IMAGE_MAP.all}
                  style={styles.featuredCard}
                >
                  <Text style={styles.featuredCardTitle}>{safeText(card.title)}</Text>
                </ImageBackground>
              ) : null}
            </TouchableOpacity>
          ))
        : null}
    </ScrollView>
  );
};

export const FeaturedCardRail = {
  name: 'FeaturedCardRail',
  description: 'Horizontal rail of feature cards.',
  props: ['cards'],
  render: (component: SDUIComponentNode, options?: RenderOptions) => (
    <FeaturedCardRailComponent component={component} options={options} />
  ),
};
