import React from 'react';
import {Text, Image, ScrollView, TouchableOpacity} from 'react-native';
import IMAGE_MAP from './images';
import {safeText} from './utils';
import {styles} from './sharedStyles';
import {useSDUIActionContext} from '../../sdui/actions';

export const StaticChipBar = () => {
  const {dispatchAction} = useSDUIActionContext();
  const chips = [
    {id: 'chip_all', label: 'All', icon: 'all_chip', selected: true},
    {id: 'chip_buy', label: 'Buy used car', icon: 'buy_used_car'},
    {id: 'chip_sell', label: 'Sell car', icon: 'sell'},
    {id: 'chip_loans', label: 'Loans', icon: 'loans'},
    {id: 'chip_challan', label: 'Challan', icon: 'challan'},
  ];
  const screenMap: Record<string, string> = {
    chip_all: 'all_cars', chip_buy: 'buy_cars', chip_sell: 'sell_cars',
    chip_loans: 'loans', chip_challan: 'challan',
  };
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.chipBar}
      contentContainerStyle={styles.chipBarContent}>
      {chips.map(chip => {
        const selected = chip.selected === true;
        return (
          <TouchableOpacity
            key={chip.id}
            style={styles.chip}
            onPress={() => dispatchAction({type: 'navigate', target: {screenId: screenMap[chip.id] ?? 'home'}})}>
            <Image
              source={IMAGE_MAP[chip.icon] ?? IMAGE_MAP.all}
              style={[styles.chipImage, selected && styles.chipImageSelected]}
            />
            <Text style={[styles.chipLabel, selected && styles.chipLabelSelected]}>
              {safeText(chip.label)}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

export default StaticChipBar;
