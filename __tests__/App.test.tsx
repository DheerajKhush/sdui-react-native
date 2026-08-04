/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';
import {componentRegistry} from '../src/sdui/registry.tsx';

test('renders home screen from JSON', () => {
  let renderer!: ReactTestRenderer.ReactTestRenderer;
  ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(<App />);
  });
  expect(renderer).toBeTruthy();
  const tree = renderer.toJSON();
  expect(tree).toBeTruthy();
  const treeString = JSON.stringify(tree);
  expect(treeString).toContain('Search Baleno');
  expect(treeString).toContain('Buy car');
  expect(treeString).toContain('Car check services');
});

test('registry entries provide render functions for known components', () => {
  expect(componentRegistry.AppStatusHeader.render).toEqual(expect.any(Function));
  expect(componentRegistry.SearchHeader.render).toEqual(expect.any(Function));
  expect(componentRegistry.ChipBar.render).toEqual(expect.any(Function));
  expect(componentRegistry.SectionHeader.render).toEqual(expect.any(Function));
  expect(componentRegistry.BottomNavigationBar.render).toEqual(expect.any(Function));
});
