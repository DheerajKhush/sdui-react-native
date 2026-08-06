import React, {useEffect, useMemo, useRef, useState} from 'react';
import {View, Animated, ImageBackground, Dimensions, NativeSyntheticEvent, NativeScrollEvent} from 'react-native';
import type {SDUIComponentNode} from '../schema/types';
import IMAGE_MAP from './images';
import {styles} from './sharedStyles';

const SCREEN_WIDTH = Dimensions.get('window').width;
const ITEM_WIDTH = Math.round(SCREEN_WIDTH * 0.75);
const ITEM_MARGIN = 10;
const SNAP_INTERVAL = ITEM_WIDTH + ITEM_MARGIN * 2;

export function BannerCarouselView({cards}: {cards: any[]}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;
  const listRef = useRef<Animated.FlatList<any>>(null);

  const contentPadding = Math.round((SCREEN_WIDTH - ITEM_WIDTH) / 2);
  const data = useMemo(() => {
    if (!cards || cards.length === 0) {
      return [];
    }
    if (cards.length === 1) {
      return cards;
    }
    return [cards[cards.length - 1], ...cards, cards[0]];
  }, [cards]);

  useEffect(() => {
    let rafId: number | null = null;

    if (listRef.current && data.length > 1) {
      rafId = requestAnimationFrame(() => {
        listRef.current?.scrollToOffset({offset: SNAP_INTERVAL, animated: false});
      });
    }

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [data]);

  const handleMomentumScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offset = event.nativeEvent.contentOffset.x;
    const index = Math.round(offset / SNAP_INTERVAL);

    if (data.length > 1) {
      if (index === 0) {
        listRef.current?.scrollToOffset({offset: SNAP_INTERVAL * (data.length - 2), animated: false});
        setActiveIndex(data.length - 2 - 1);
        return;
      }
      if (index === data.length - 1) {
        listRef.current?.scrollToOffset({offset: SNAP_INTERVAL, animated: false});
        setActiveIndex(0);
        return;
      }
      setActiveIndex(index - 1);
    } else {
      setActiveIndex(index);
    }
  };

  if (data.length === 0) {
    return null;
  }

  return (
    <View style={styles.carouselContainer}>
      <Animated.FlatList
        ref={listRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={SNAP_INTERVAL}
        snapToAlignment="start"
        decelerationRate="fast"
        contentContainerStyle={[styles.carouselContent, {paddingHorizontal: contentPadding}]}
        data={data}
        keyExtractor={(item, index) => item.id ? String(item.id) + index : String(index)}
        onScroll={Animated.event(
          [{nativeEvent: {contentOffset: {x: scrollX}}}],
          {useNativeDriver: true},
        )}
        scrollEventThrottle={16}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        renderItem={({item, index}) => {
          const interpolatedScale = scrollX.interpolate({
            inputRange: [
              (index - 1) * SNAP_INTERVAL,
              index * SNAP_INTERVAL,
              (index + 1) * SNAP_INTERVAL,
            ],
            outputRange: [0.88, 1, 0.88],
            extrapolate: 'clamp',
          });
          const interpolatedOpacity = scrollX.interpolate({
            inputRange: [
              (index - 1) * SNAP_INTERVAL,
              index * SNAP_INTERVAL,
              (index + 1) * SNAP_INTERVAL,
            ],
            outputRange: [0.75, 1, 0.75],
            extrapolate: 'clamp',
          });

          return (
            <Animated.View
              style={[
                styles.carouselItemWrapper,
                {
                  width: ITEM_WIDTH,
                  transform: [{scale: interpolatedScale}],
                  opacity: interpolatedOpacity,
                },
              ]}
            >
              <ImageBackground
                source={IMAGE_MAP[item.image] ?? IMAGE_MAP.all}
                style={styles.carouselItem}
                imageStyle={styles.carouselImage}
              />
            </Animated.View>
          );
        }}
      />
      <View style={styles.carouselDots}>
        {cards.map((_, index) => (
          <View
            key={String(index)}
            style={[
              styles.carouselDot,
              index === activeIndex && styles.carouselDotActive,
            ]}
          />
        ))}
      </View>
    </View>
  );
}

export const BannerCarousel = {
  name: 'BannerCarousel',
  description: 'Infinite center-focused banner slider.',
  props: ['cards'],
  render: (component: SDUIComponentNode) => {
    const cards = Array.isArray(component.props?.cards) ? component.props.cards : [];
    return <BannerCarouselView key={component.id} cards={cards} />;
  },
};
