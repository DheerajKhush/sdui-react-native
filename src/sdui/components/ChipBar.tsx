import React from 'react';
import {View, Text, Image, ScrollView, TouchableOpacity} from 'react-native';
import type {SDUIComponentNode} from '../schema/types';
import IMAGE_MAP from './images';
import {safeText, isSelected, RenderOptions} from './utils';
import {styles} from './sharedStyles';
import {useSDUIActionContext} from '../actions';

const ChipBarComponent = (props: {component: SDUIComponentNode; options?: RenderOptions}) => {
  const {component, options} = props;
  const chips = Array.isArray(component.props?.chips) ? component.props.chips : [];
  const {dispatchAction} = useSDUIActionContext();

  const handleChipPress = async (chipId: string) => {
    // Generate a navigate action based on the chip ID
    const screenMap: Record<string, string> = {
      chip_all: 'all_cars',
      chip_buy: 'buy_cars',
      chip_sell: 'sell_cars',
      chip_loans: 'loans',
      chip_challan: 'challan',
    };

    const screenId = screenMap[chipId] || 'home';
    const navigateAction = {
      type: 'navigate' as const,
      target: {screenId},
      params: {
        _fromComponentId: component.id,
        _fromComponentType: component.type,
        _fromChipId: chipId,
      },
    };

    await dispatchAction(navigateAction);
  };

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
          <TouchableOpacity 
            key={chip.id} 
            style={styles.chip}
            onPress={() => handleChipPress(chip.id)}
          >
            {!options?.collapsed && 
              <View style={[styles.chipIcon, selected && styles.chipIconSelected]}>
                {chip.icon ? (
                  <Image
                    source={IMAGE_MAP[chip.icon] ?? IMAGE_MAP.all}
                    style={[styles.chipImage, selected && styles.chipImageSelected]}
                  />
                ) : null}
              </View>
            }
            <Text style={[styles.chipLabel, selected && styles.chipLabelSelected]}>{safeText(chip.label)}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

export const ChipBar = {
  name: 'ChipBar',
  description: 'Scrollable chip rail for category selection.',
  props: ['selected', 'chips', 'collapseOnScroll', 'collapsedText'],
  render: (component: SDUIComponentNode, options?: RenderOptions) => (
    <ChipBarComponent component={component} options={options} key={component.id}/>
  ),
};
