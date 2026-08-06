import React from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import IMAGE_MAP from './images';
import {safeText} from './utils';
import {styles} from './sharedStyles';
import {useSDUIActionContext} from '../../sdui/actions';

const NAV_SCREEN_MAP: Record<string, string> = {
  nav_home: 'home', nav_activity: 'activity', nav_garage: 'my_garage',
  nav_showrooms: 'showrooms', nav_explore: 'explore',
};
const SCREEN_NAV_MAP: Record<string, string> = {
  home: 'nav_home', activity: 'nav_activity', my_garage: 'nav_garage',
  showrooms: 'nav_showrooms', explore: 'nav_explore',
};

export const StaticBottomNavigationBar = ({items}: {items: any[]}) => {
  const {navigationState, dispatchAction} = useSDUIActionContext();
  const activeNavId = SCREEN_NAV_MAP[navigationState.screenId] ?? 'nav_home';
  return (
    <View style={styles.bottomNav}>
      {items.map(item => {
        const selected = item.id === activeNavId;
        return (
          <TouchableOpacity
            key={item.id}
            style={[styles.navItem, selected && styles.navItemSelected]}
            onPress={() => dispatchAction({type: 'navigate', target: {screenId: NAV_SCREEN_MAP[item.id] ?? 'home'}, params: {_fromBottomNav: true, _navItemId: item.id}})}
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

export default StaticBottomNavigationBar;
