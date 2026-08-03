import React from 'react';
import {Text, View} from 'react-native';
import type {SDUIComponent} from './types';

export interface ComponentRegistryEntry {
  name: string;
  description: string;
  props: string[];
  render: (component: SDUIComponent) => React.JSX.Element;
}

export const componentRegistry: Record<string, ComponentRegistryEntry> = {
  container: {
    name: 'container',
    description: 'Layout container for children.',
    props: ['style', 'padding', 'backgroundColor'],
    render: component =>
      React.createElement(
        View,
        null,
        component.children?.map(child => renderComponent(child)),
      ),
  },
  text: {
    name: 'text',
    description: 'Text block renderer.',
    props: ['content', 'style'],
    render: component =>
      React.createElement(Text, null, String(component.props?.content ?? '')),
  },
  image: {
    name: 'image',
    description: 'Image renderer.',
    props: ['source', 'resizeMode'],
    render: () =>
      React.createElement(
        View,
        {style: {padding: 12, backgroundColor: '#e9f5ff'}},
        React.createElement(Text, null, '[Image]'),
      ),
  },
  button: {
    name: 'button',
    description: 'Button trigger.',
    props: ['title', 'onPress'],
    render: () =>
      React.createElement(
        View,
        {style: {padding: 12, backgroundColor: '#e8f5e9'}},
        React.createElement(Text, null, '[Button]'),
      ),
  },
};

export function renderComponent(component: SDUIComponent): React.JSX.Element {
  const registryEntry = componentRegistry[component.type];

  if (!registryEntry) {
    console.warn(`[SDUI] Unknown component type: ${component.type}`);
    return React.createElement(
      View,
      {style: {padding: 12, backgroundColor: '#f8d7da'}},
      React.createElement(Text, null, `Unsupported component: ${component.type}`),
    );
  }

  return registryEntry.render(component);
}
