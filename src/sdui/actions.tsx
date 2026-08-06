import React, {createContext, useContext, useMemo, useState} from 'react';
import type {SDUIAction} from './schema/types';

export interface BottomSheetState {
  visible: boolean;
  sheetId?: string;
  params?: Record<string, any>;
}

export interface NavigationState {
  screenId: string;
  params?: Record<string, any>;
}

export interface SDUIActionContextValue {
  localState: Record<string, any>;
  navigationState: NavigationState;
  bottomSheetState: BottomSheetState;
  dispatchAction: (action: SDUIAction) => Promise<any>;
  dispatchActions: (actions?: SDUIAction[]) => Promise<any[]>;
  closeBottomSheet: () => void;
}

const SDUIActionContext = createContext<SDUIActionContextValue | undefined>(undefined);

export function useSDUIActionContext() {
  const context = useContext(SDUIActionContext);
  if (!context) {
    throw new Error('useSDUIActionContext must be used within SDUIActionProvider');
  }
  return context;
}

function formatEmi(params: Record<string, any>) {
  const principal = Number(params.principal ?? 0);
  const rate = Number(params.rate ?? 0) / 12;
  const termMonths = Number(params.termMonths ?? 0);

  if (!principal || !rate || !termMonths) {
    return 0;
  }

  const monthlyRate = rate;
  const compound = Math.pow(1 + monthlyRate, termMonths);
  const emi = principal * monthlyRate * compound / (compound - 1);
  return Math.round(emi);
}

function computeActionValue(action: SDUIAction) {
  const params = action.params ?? {};
  const formula = String(params.formula ?? '').toLowerCase();

  switch (formula) {
    case 'emi':
      return formatEmi(params as Record<string, any>);
    default:
      return null;
  }
}

export function SDUIActionProvider({children}: {children: React.ReactNode}) {
  const [localState, setLocalState] = useState<Record<string, any>>({});
  const [navigationState, setNavigationState] = useState<NavigationState>({
    screenId: 'home',
  });
  const [bottomSheetState, setBottomSheetState] = useState<BottomSheetState>({
    visible: false,
  });

  const dispatchAction = async (action: SDUIAction) => {
    if (!action || !action.type) {
      return null;
    }

    const normalizedType =
      action.type === 'update-local-state'
        ? 'update_state'
        : action.type === 'compute-derived-value'
        ? 'compute_value'
        : action.type;

    switch (normalizedType) {
      case 'update_state': {
        const targetId = action.target?.componentId;
        const nextState = action.params ?? {};
        setLocalState(prev => {
          if (targetId) {
            return {
              ...prev,
              [targetId]: {
                ...((prev[targetId] as Record<string, any>) ?? {}),
                ...nextState,
              },
            };
          }
          return {
            ...prev,
            ...nextState,
          };
        });
        return nextState;
      }
      case 'compute_value': {
        const resultKey = action.resultKey;
        const computedValue = computeActionValue(action);
        if (resultKey) {
          setLocalState(prev => ({
            ...prev,
            [resultKey]: computedValue,
          }));
        }
        return computedValue;
      }
      case 'open_bottom_sheet': {
        setBottomSheetState({
          visible: true,
          sheetId: action.target?.sheetId,
          params: action.params as Record<string, any> | undefined,
        });
        return action.target?.sheetId;
      }
      case 'navigate': {
        const screenId = action.target?.screenId ?? 'home';
        setNavigationState({screenId, params: action.params as Record<string, any> | undefined});
        return screenId;
      }
      default:
        return null;
    }
  };

  const dispatchActions = async (actions?: SDUIAction[]) => {
    if (!actions || actions.length === 0) {
      return [];
    }
    const results: any[] = [];
    for (const action of actions) {
      // eslint-disable-next-line no-await-in-loop
      results.push(await dispatchAction(action));
    }
    return results;
  };

  const closeBottomSheet = () => {
    setBottomSheetState({visible: false});
  };

  const value = useMemo(
    () => ({
      localState,
      navigationState,
      bottomSheetState,
      dispatchAction,
      dispatchActions,
      closeBottomSheet,
    }),
    [localState, navigationState, bottomSheetState],
  );

  return <SDUIActionContext.Provider value={value}>{children}</SDUIActionContext.Provider>;
}
