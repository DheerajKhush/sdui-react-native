/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';
import {componentRegistry} from '../src/sdui/registry';

test('renders correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});

test('registry entries provide render functions for known components', () => {
  expect(componentRegistry.container.render).toEqual(expect.any(Function));
  expect(componentRegistry.text.render).toEqual(expect.any(Function));
  expect(componentRegistry.image.render).toEqual(expect.any(Function));
  expect(componentRegistry.button.render).toEqual(expect.any(Function));
});
