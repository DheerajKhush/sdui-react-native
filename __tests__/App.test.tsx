/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';
import {componentRegistry} from '../src/sdui/registry.tsx';

test('renders home screen from JSON', async () => {
  let renderer!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(async () => {
    renderer = ReactTestRenderer.create(<App />);
    await Promise.resolve();
  });
  expect(renderer).toBeTruthy();
  const tree = renderer.toJSON();
  expect(tree).toBeTruthy();
  const treeString = JSON.stringify(tree);
  expect(treeString).toContain('Search Baleno');
  expect(treeString).toContain('Buy car');
  expect(treeString).toContain('Car check services');
  ReactTestRenderer.act(() => {
    renderer.unmount();
  });
});

test('renders the static home screen when requested', () => {
  let renderer!: ReactTestRenderer.ReactTestRenderer;
  ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(<App benchmarkVariant="static" />);
  });
  expect(renderer).toBeTruthy();
  const tree = renderer.toJSON();
  expect(tree).toBeTruthy();
  const treeString = JSON.stringify(tree);
  expect(treeString).toContain('Buy car');
  expect(treeString).toContain('Sell your car');
  expect(treeString).toContain('Car check services');
  ReactTestRenderer.act(() => {
    renderer.unmount();
  });
});

test('registry entries provide render functions for known components', () => {
  expect(componentRegistry.AppStatusHeader.render).toEqual(expect.any(Function));
  expect(componentRegistry.SearchHeader.render).toEqual(expect.any(Function));
  expect(componentRegistry.ChipBar.render).toEqual(expect.any(Function));
  expect(componentRegistry.SectionHeader.render).toEqual(expect.any(Function));
  expect(componentRegistry.BottomNavigationBar.render).toEqual(expect.any(Function));
});
