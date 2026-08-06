import React, {createContext, useContext, useMemo, useState} from 'react';
import type {SDUIAction} from './schema/types';

export interface NavigationState {
  screenId: string;
  params?: Record<string, any>;
}

export interface SDUIActionContextValue {
  navigationState: NavigationState;
  dispatchAction: (action: SDUIAction) => Promise<any>;
}

const SDUIActionContext = createContext<SDUIActionContextValue | undefined>(undefined);

export function useSDUIActionContext() {
  const context = useContext(SDUIActionContext);
  if (!context) {
    throw new Error('useSDUIActionContext must be used within SDUIActionProvider');
  }
  return context;
}

export function SDUIActionProvider({children}: {children: React.ReactNode}) {
  const [navigationState, setNavigationState] = useState<NavigationState>({
    screenId: 'home',
  });

  const dispatchAction = async (action: SDUIAction) => {
    if (!action || !action.type) {
      return null;
    }

    try {
      switch (action.type) {
        case 'navigate': {
          const screenId = action.target?.screenId ?? 'home';
          setNavigationState({screenId, params: action.params as Record<string, any> | undefined});
          return screenId;
        }
        default:
          return null;
      }
    } catch (error) {
      console.error('Error dispatching action:', error);
      return null;
    }
  };

  const value = useMemo(
    () => ({
      navigationState,
      dispatchAction,
    }),
    [navigationState],
  );

  return <SDUIActionContext.Provider value={value}>{children}</SDUIActionContext.Provider>;
}

export default SDUIActionProvider;
