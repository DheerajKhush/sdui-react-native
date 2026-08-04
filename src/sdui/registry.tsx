import React from 'react';
import { View, Text } from 'react-native';
import type { SDUIComponentNode } from './schema/types';
import {
  AppStatusHeader,
  SearchHeader,
  ChipBar,
  SectionHeader,
  FeaturedCardRail,
  IconTileRail,
  ServiceTileGrid,
  BannerCarousel,
  PromoBanner,
  BottomNavigationBar,
  styles,
} from './components';

export interface ComponentRegistryEntry {
  name: string;
  description: string;
  props: string[];
  render: (
    component: SDUIComponentNode,
    options?: { collapsed?: boolean },
  ) => React.ReactElement | null;
}

export const componentRegistry: Record<string, ComponentRegistryEntry> = {
  AppStatusHeader,
  SearchHeader,
  ChipBar,
  SectionHeader,
  FeaturedCardRail,
  IconTileRail,
  ServiceTileGrid,
  BannerCarousel,
  PromoBanner,
  BottomNavigationBar,
};

export const componentTypes = Object.keys(componentRegistry);

export function renderFromRegistry(
  component: SDUIComponentNode,
  options?: { collapsed?: boolean },
) {
  const entry = componentRegistry[component.type];

  if (!entry) {
    console.warn(`[SDUI] Unknown component type: ${component.type}`);
    return (
      <View key={component.id} style={styles.unsupportedComponent}>
        <Text>Unsupported component: {component.type}</Text>
      </View>
    );
  }

  return entry.render(component, options);
}
