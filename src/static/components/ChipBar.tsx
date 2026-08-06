import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import IMAGE_MAP from './images';
import { safeText, isSelected } from './utils';
import { styles } from './sharedStyles';

export const StaticChipBar = () => {
  const chips = [
    { id: 'chip_all', label: 'All', icon: 'all_chip', selected: true },
    { id: 'chip_buy', label: 'Buy used car', icon: 'buy_used_car' },
    { id: 'chip_sell', label: 'Sell car', icon: 'sell' },
    { id: 'chip_loans', label: 'Loans', icon: 'loans' },
    { id: 'chip_challan', label: 'Challan', icon: 'challan' },
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.chipBar}
      contentContainerStyle={styles.chipBarContent}
    >
      {chips.map((chip) => {
        const selected = isSelected(chip, 'chip_all');
        return (
          <View key={chip.id} style={styles.chip}>
            <View style={[styles.chipIcon, selected && styles.chipIconSelected]}>
              <Image
                source={IMAGE_MAP[chip.icon] ?? IMAGE_MAP.all}
                style={[styles.chipImage, selected && styles.chipImageSelected]}
              />
            </View>
            <Text style={[styles.chipLabel, selected && styles.chipLabelSelected]}>
              {safeText(chip.label)}
            </Text>
          </View>
        );
      })}
    </ScrollView>
  );
};

export default StaticChipBar;
