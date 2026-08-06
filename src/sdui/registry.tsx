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
  ClickableCard,
  BottomNavigationBar,
  FallbackComponent,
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
  ClickableCard,
  ActionableCard: ClickableCard,
  PromoBanner: ClickableCard,
  BottomNavigationBar,
  FallbackComponent,
};

export const componentTypes = Object.keys(componentRegistry);

export function renderFromRegistry(
  component: SDUIComponentNode,
  options?: { collapsed?: boolean },
) {
  const entry = componentRegistry[component.type];

  if (!entry) {
    // Log unknown component for debugging
    console.warn(
      `[SDUI] Unknown component type: "${component.type}"`,
      'Component ID:',
      component.id,
      'Raw JSON:',
      JSON.stringify(component, null, 2)
    );

    // Render a graceful fallback component instead of crashing
    const fallbackComponent: SDUIComponentNode = {
      id: `fallback-${component.id}`,
      type: 'FallbackComponent',
      version: '1.0',
      props: {
        originalType: component.type,
        componentId: component.id,
      },
    };

    return FallbackComponent.render(fallbackComponent, options);
  }

  return entry.render(component, options);
}
