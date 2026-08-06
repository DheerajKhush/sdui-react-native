import React from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import type {SDUIComponentNode} from '../schema/types';
import IMAGE_MAP from './images';
import {safeText} from './utils';
import {styles} from './sharedStyles';
import {useSDUIActionContext} from '../actions';

const NAV_SCREEN_MAP: Record<string, string> = {
  nav_home: 'home',
  nav_activity: 'activity',
  nav_garage: 'my_garage',
  nav_showrooms: 'showrooms',
  nav_explore: 'explore',
};

const SCREEN_NAV_MAP: Record<string, string> = {
  home: 'nav_home',
  activity: 'nav_activity',
  my_garage: 'nav_garage',
  showrooms: 'nav_showrooms',
  explore: 'nav_explore',
};

const BottomNavigationBarComponent = ({component}: {component: SDUIComponentNode}) => {
  const {navigationState, dispatchAction} = useSDUIActionContext();
  const items = Array.isArray(component.props?.items) ? component.props.items : [];
  const activeNavId = SCREEN_NAV_MAP[navigationState.screenId] ?? 'nav_home';

  const handlePress = (item: any) => {
    const screenId = NAV_SCREEN_MAP[item.id] ?? 'home';
    dispatchAction({
      type: 'navigate',
      target: {screenId},
      params: {_fromBottomNav: true, _navItemId: item.id},
    });
  };

  return (
    <View style={styles.bottomNav}>
      {items.map((item: any) => {
        const selected = item.id === activeNavId;
        return (
          <TouchableOpacity
            key={item.id}
            style={[styles.navItem, selected && styles.navItemSelected]}
            onPress={() => handlePress(item)}
            activeOpacity={0.7}>
            {item.icon ? (
              <Image source={IMAGE_MAP[item.icon] ?? IMAGE_MAP.all} style={styles.navIconImage} />
            ) : null}
            <Text style={[styles.navLabel, selected && styles.navLabelSelected]}>
              {safeText(item.label)}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export const BottomNavigationBar = {
  name: 'BottomNavigationBar',
  description: 'Fixed bottom navigation bar with tabs.',
  props: ['items'],
  render: (component: SDUIComponentNode) => (
    <BottomNavigationBarComponent component={component} />
  ),
};
