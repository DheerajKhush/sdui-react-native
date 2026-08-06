import type {SDUIComponent} from './types';
import {BenchmarkSection} from '../benchmark';
import {renderFromRegistry} from './registry.tsx';

export interface RenderOptions {
  collapsed?: boolean;
}

export function renderComponent(component: SDUIComponent, options?: RenderOptions) {
  return renderFromRegistry(component, options);
}

export function renderScreen(screen: {sections: SDUIComponent[]}, options?: RenderOptions) {
  return screen.sections.map(section => (
    <BenchmarkSection key={section.id} sectionId={section.id}>
      {renderFromRegistry(section, options)}
    </BenchmarkSection>
  ));
}
