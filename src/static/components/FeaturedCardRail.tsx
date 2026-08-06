import React from 'react';
import {ScrollView, ImageBackground, TouchableOpacity, Text} from 'react-native';
import IMAGE_MAP from './images';
import {safeText} from './utils';
import {styles} from './sharedStyles';
import {useSDUIActionContext} from '../../sdui/actions';

export const StaticFeaturedCardRail = ({cards}: {cards: any[]}) => {
  const {dispatchAction} = useSDUIActionContext();
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.featuredCardRail}
      contentContainerStyle={styles.featuredCardRailContent}>
      {cards.map(card => (
        <TouchableOpacity
          key={card.id}
          onPress={() => dispatchAction({type: 'navigate', target: {screenId: card.id.replace('_card', '')}})}
          activeOpacity={0.85}>
          {card.image ? (
            <ImageBackground
              source={IMAGE_MAP[card.image] ?? IMAGE_MAP.all}
              style={styles.featuredCard}>
              <Text style={styles.featuredCardTitle}>{safeText(card.title)}</Text>
            </ImageBackground>
          ) : null}
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

export default StaticFeaturedCardRail;
