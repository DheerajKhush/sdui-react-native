import React from 'react';
import {useSDUIActionContext} from '../sdui/actions';
import {DestinationPlaceholder} from '../sdui/DestinationPlaceholder';
import StaticHomeContent from './StaticHomeScreen';

export function StaticScreenHost() {
  const {navigationState} = useSDUIActionContext();
  if (navigationState.screenId !== 'home') {
    return <DestinationPlaceholder screenId={navigationState.screenId} />;
  }
  return <StaticHomeContent />;
}

export default StaticScreenHost;
