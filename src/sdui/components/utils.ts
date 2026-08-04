import type {SDUIComponentNode} from '../schema/types';

export function safeText(value: unknown) {
  return String(value ?? '');
}

export function isSelected(item: any, selected: unknown) {
  return item.id === selected || item.label === selected || item.selected === true;
}

export interface RenderOptions {
  collapsed?: boolean;
}

export type ComponentRenderFn = (
  component: SDUIComponentNode,
  options?: RenderOptions,
) => React.ReactElement | null;
