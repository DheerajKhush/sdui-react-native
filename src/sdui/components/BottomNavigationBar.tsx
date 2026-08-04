import React from 'react';
import {View, Text, Image} from 'react-native';
import type {SDUIComponentNode} from '../schema/types';
import IMAGE_MAP from './images';
import {isSelected, safeText} from './utils';
import {styles} from './sharedStyles';

export const BottomNavigationBar = {
  name: 'BottomNavigationBar',
  description: 'Fixed bottom navigation bar with tabs.',
  props: ['items'],
  render: (component: SDUIComponentNode) => (
    <View key={component.id} style={styles.bottomNav}>
      {Array.isArray(component.props?.items)
        ? component.props.items.map((item: any) => {
            const selected = isSelected(item, undefined);
            return (
              <View key={item.id} style={[styles.navItem, selected && styles.navItemSelected]}>
                {item.icon ? (
                  <Image source={IMAGE_MAP[item.icon] ?? IMAGE_MAP.all} style={styles.navIconImage} />
                ) : null}
                <Text style={[styles.navLabel, selected && styles.navLabelSelected]}>{safeText(item.label)}</Text>
              </View>
            );
          })
        : null}
    </View>
  ),
};
