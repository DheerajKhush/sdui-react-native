export type ComponentType = 'container' | 'text' | 'image' | 'button';

export interface SDUIComponent {
  id: string;
  type: ComponentType;
  props?: Record<string, unknown>;
  children?: SDUIComponent[];
}

export interface SDUIScreen {
  screen: {
    id: string;
    components: SDUIComponent[];
  };
}
