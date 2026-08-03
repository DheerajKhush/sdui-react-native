import React from 'react';
import type {SDUIComponent} from './types';
import {renderComponent as renderRegisteredComponent} from './registry';

export function renderComponent(component: SDUIComponent) {
  return renderRegisteredComponent(component);
}
