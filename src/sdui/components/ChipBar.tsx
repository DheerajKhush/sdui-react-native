import React from 'react';
import {View, Text, Image, ScrollView} from 'react-native';
import type {SDUIComponentNode} from '../schema/types';
import IMAGE_MAP from './images';
import {safeText, isSelected, RenderOptions} from './utils';
import {styles} from './sharedStyles';

export const ChipBar = {
  name: 'ChipBar',
  description: 'Scrollable chip rail for category selection.',
  props: ['selected', 'chips', 'collapseOnScroll', 'collapsedText'],
  render: (component: SDUIComponentNode, options?: RenderOptions) => {
    const chips = Array.isArray(component.props?.chips) ? component.props.chips : [];

    return (
      <ScrollView
        key={component.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipBar}
        contentContainerStyle={styles.chipBarContent}
      >
        {chips.map((chip: any) => {
          const selected = isSelected(chip, component.props?.selected);
          return (
            <View key={chip.id} style={styles.chip}>
                {!options?.collapsed  && 
              <View style={[styles.chipIcon, selected && styles.chipIconSelected]}>
                {/* {chip.icon ? (
                  <Image
                    source={IMAGE_MAP[chip.icon] ?? IMAGE_MAP.all}
                    style={[styles.chipImage, selected && styles.chipImageSelected]}
                  />
                ) : null} */}
              </View>
        }
              <Text style={[styles.chipLabel, selected && styles.chipLabelSelected]}>{safeText(chip.label)}</Text>
            </View>
          );
        })}
      </ScrollView>
    );
  },
};
