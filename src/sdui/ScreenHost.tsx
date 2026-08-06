import React from 'react';
import {View, Text} from 'react-native';
import {renderScreen} from './renderer';
import {useSDUIActionContext} from './actions';
import homeData from '../mock-server/home.json';
import homeWithUnknownData from '../mock-server/home-with-unknown-component.json';
import detailData from '../mock-server/detail.json';

const SCREENS: Record<string, any> = {
  home: homeData.screen,
  home_with_unknown: homeWithUnknownData.screen,
  detail: detailData.screen,
};

export function ScreenHost() {
  const {navigationState} = useSDUIActionContext();
  const screenId = navigationState?.screenId ?? 'home';
  const screen = SCREENS[screenId] ?? SCREENS.home;

  if (!screen) {
    return (
      <View>
        <Text>Screen not found: {screenId}</Text>
      </View>
    );
  }

  return <>{renderScreen(screen)}</>;
}

export default ScreenHost;
