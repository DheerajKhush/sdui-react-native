import React from 'react';
import { View, Text, ScrollView, ImageBackground } from 'react-native';
import IMAGE_MAP from './images';
import { safeText } from './utils';
import { styles } from './sharedStyles';

export const StaticFeaturedCardRail = ({ cards }: { cards: any[] }) => (
  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    style={styles.featuredCardRail}
    contentContainerStyle={styles.featuredCardRailContent}
  >
    {cards.map((card) => (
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
    ))}
  </ScrollView>
);

export default StaticFeaturedCardRail;
