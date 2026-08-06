import React from 'react';
import { View, Text, Image } from 'react-native';
import IMAGE_MAP from './images';
import { safeText, isSelected } from './utils';
import { styles } from './sharedStyles';

export const StaticBottomNavigationBar = ({ items }: { items: any[] }) => (
  <View style={styles.bottomNav}>
    {items.map((item) => {
      const selected = isSelected(item, undefined);
      return (
        <View key={item.id} style={[styles.navItem, selected && styles.navItemSelected]}>
          {item.icon ? (
            <Image source={IMAGE_MAP[item.icon] ?? IMAGE_MAP.all} style={styles.navIconImage} />
          ) : null}
          <Text style={[styles.navLabel, selected && styles.navLabelSelected]}>
            {safeText(item.label)}
          </Text>
        </View>
      );
    })}
  </View>
);

export default StaticBottomNavigationBar;
