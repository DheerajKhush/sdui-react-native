export type SDUIPrimitive = string | number | boolean | null;
export type SDUIValue = SDUIPrimitive | SDUIValue[] | { [key: string]: SDUIValue | undefined } | undefined;
export type SDUIComponentType = string;
export type SDUIComponentVersion = string;
export type SDUISpacingToken = 'none' | 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
export type SDUIStyleValue = SDUISpacingToken | number | string;

export type SDUIActionType =
  | 'navigate'
  | 'update_state'
  | 'update-local-state'
  | 'open_bottom_sheet'
  | 'compute_value'
  | 'compute-derived-value';

export interface SDUIStyle {
  backgroundColor?: string;
  surfaceColor?: string;
  color?: string;
  textStyle?: string;
  padding?: SDUIStyleValue;
  margin?: SDUIStyleValue;
  borderRadius?: number;
  width?: 'fill' | 'hug' | 'auto' | number;
  height?: 'auto' | number;
  align?: 'flex-start' | 'center' | 'flex-end' | 'stretch';
  display?: 'flex' | 'none';
  textAlign?: 'left' | 'center' | 'right' | 'justify';
}

export interface SDUIActionTarget {
  screenId?: string;
  sheetId?: string;
  componentId?: string;
}

export interface SDUIAction {
  id?: string;
  type: SDUIActionType;
  target?: SDUIActionTarget;
  params?: Record<string, SDUIValue>;
  resultKey?: string;
}

export interface SDUIComponentNode {
  id: string;
  type: SDUIComponentType;
  version: SDUIComponentVersion;
  props?: Record<string, SDUIValue>;
  style?: SDUIStyle;
  actions?: SDUIAction[];
  children?: SDUIComponentNode[];
}

export interface SDUIScreen {
  id: string;
  type: string;
  version: string;
  title?: string;
  sections: SDUIComponentNode[];
  metadata?: Record<string, SDUIValue>;
}

export interface SDUIFallbackComponent {
  id: string;
  type: 'Fallback';
  version: '1.0';
  props: {
    title: string;
    message: string;
    originalType: string;
    originalVersion: string;
  };
  style?: SDUIStyle;
}

export interface SDUIScreenPayload {
  screen: SDUIScreen;
  fallback?: SDUIFallbackComponent;
}
