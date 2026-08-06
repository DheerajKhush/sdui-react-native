import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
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

function DestinationPlaceholder({screenId}: {screenId: string}) {
  const title = screenId.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  return (
    <View style={styles.placeholder}>
      <Text style={styles.placeholderIcon}>🚗</Text>
      <Text style={styles.placeholderTitle}>{title}</Text>
      <Text style={styles.placeholderSubtitle}>This section is coming soon</Text>
    </View>
  );
}

export function ScreenHost() {
  const {navigationState} = useSDUIActionContext();
  const screenId = navigationState?.screenId ?? 'home';
  const screen = SCREENS[screenId];

  if (!screen) {
    return <DestinationPlaceholder screenId={screenId} />;
  }

  return <>{renderScreen(screen)}</>;
}

const styles = StyleSheet.create({
  placeholder: {
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 32,
  },
  placeholderIcon: {
    fontSize: 56,
    marginBottom: 20,
  },
  placeholderTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 10,
  },
  placeholderSubtitle: {
    fontSize: 15,
    color: '#6b7280',
    textAlign: 'center',
  },
});

export default ScreenHost;
