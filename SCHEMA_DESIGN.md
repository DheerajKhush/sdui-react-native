# SDUI Schema Design

## 1. Page structure: flat sections with nesting support

The page is modeled as an `SDUIScreen` object with a flat array of top-level `sections`, where each section is a `SDUIComponentNode` that may contain nested `children`.

Why this works:
- It keeps the most common page shape simple: the server sends an ordered list of sections.
- It also supports deeper nesting when a section naturally contains sub-sections or grouped content.
- This hybrid form avoids the later surprise of needing a full tree for every screen, while still allowing nested layouts where necessary.

**Core TypeScript Structure:**

```typescript
interface SDUIScreen {
  id: string;
  type: string;
  version: string;
  title?: string;
  sections: SDUIComponentNode[];
  metadata?: Record<string, SDUIValue>;
}

interface SDUIComponentNode {
  id: string;
  type: SDUIComponentType;
  version: SDUIComponentVersion;
  props?: Record<string, SDUIValue>;
  style?: SDUIStyle;
  actions?: SDUIAction[];
  children?: SDUIComponentNode[];
}
```

## 2. Component addressing and versioning

Each component node includes `type` and `version` fields.

- `type` is the registry key the client uses to map a node to a render implementation.
- `version` lets the server declare the contract it expects, enabling backward/forward compatibility and safer rollout of new component shapes.

Example JSON:
```json
{
  "id": "bannerCard",
  "type": "ClickableCard",
  "version": "1.0",
  "props": {
    "title": "Exclusive Offer",
    "subtitle": "Save 20% today",
    "image": "promo_banner"
  }
}
```

This means the client can choose the right renderer or fallback based on both identity and contract version, avoiding the classic SDUI pitfall of silently assuming every type has the same props forever.

## 3. Generic action representation

Actions are expressed as an `actions` array attached to components. The generic action shape:
- `id` (optional): unique identifier for the action
- `type`: the action category (see supported types below)
- `target`: where the action applies (screen, sheet, component)
- `params`: arbitrary key/value payload for the action
- `resultKey`: optional local state key for returned values

**Supported Action Types:**

The codebase currently supports the following action types:
- `navigate` - Navigate to a new screen
- `update_state` - Update component state
- `update-local-state` - Update local component state (alternate naming)
- `open_bottom_sheet` - Open a bottom sheet modal
- `compute_value` - Compute a derived value
- `compute-derived-value` - Compute a derived value (alternate naming)

**Concrete Examples:**

1. Navigate to a new screen:
```json
{
  "type": "navigate",
  "target": { "screenId": "car_details" },
  "params": { "vehicleId": "xuv300-2023" }
}
```

2. Update local state after a chip select:
```json
{
  "type": "update_state",
  "target": { "componentId": "topCategoryChips" },
  "params": { "selectedTab": "Buy used car" }
}
```

3. Open a bottom sheet:
```json
{
  "type": "open_bottom_sheet",
  "target": { "sheetId": "loanCalculator" },
  "params": { "loanAmount": 660000, "tenureMonths": 36 }
}
```

4. Compute a derived value:
```json
{
  "type": "compute_value",
  "params": { "formula": "emi", "principal": 660000, "rate": 0.095, "termMonths": 36 },
  "resultKey": "calculatedEmi"
}
```

This generic shape keeps the client-side action layer simple and makes new action categories easy to add without changing every registry entry.

## 4. Styling boundary

Recommendation: keep the main layout and spacing tokens server-controlled, but reserve typography scale and core design tokens for the client.

**Server-controlled styling:**
- Spacing (padding, margin)
- Background color and surface accents
- Border radius
- Alignment
- Optional style overrides for visible component instances

**Client-fixed styling:**
- Font families and typography hierarchy
- Tokenized color palette
- Component-level shape language
- Icon and image sizing

**Style Schema:**

```typescript
interface SDUIStyle {
  backgroundColor?: string;           // Hex or named color
  surfaceColor?: string;              // For card surfaces
  color?: string;                     // Text color
  textStyle?: string;                 // Text style token
  padding?: SDUIStyleValue;           // Token or px
  margin?: SDUIStyleValue;            // Token or px
  borderRadius?: number;              // Pixels
  width?: 'fill' | 'hug' | 'auto' | number;
  height?: 'auto' | number;
  align?: 'flex-start' | 'center' | 'flex-end' | 'stretch';
  display?: 'flex' | 'none';
  textAlign?: 'left' | 'center' | 'right' | 'justify';
}

// Spacing token values
type SDUISpacingToken = 'none' | 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
```

Trade-off:
- Giving the server too much styling power makes the UI brittle and inconsistent across clients.
- Giving it too little makes the SDUI feel like only data, not layout.

The right boundary is a tokenized style system: server says `padding: "md"`, `backgroundColor: "surface"`, `textStyle: "body_medium"`, and the client resolves those tokens consistently.

## 5. Unknown-type handling

The client must not crash when it sees an unknown `type`. Unknown components are handled gracefully:

1. The renderer logs a warning with the component ID and raw JSON.
2. The component is rendered as a `FallbackComponent` with a visible warning.
3. The fallback displays the original type and ID for debugging.

**Fallback Component Structure:**

```json
{
  "id": "fallback-unknown_banner",
  "type": "FallbackComponent",
  "version": "1.0",
  "props": {
    "title": "⚠️ Component Not Recognized",
    "message": "This component type is not yet supported in the UI rendering system.",
    "originalType": "HeroCarousel",
    "componentId": "unknown_banner"
  }
}
```

The fallback is rendered as a visible yellow warning banner with the original type name and ID, so developers can immediately identify unsupported types in production or test environments.

## 6. Component Registry

All available components must be registered in `src/sdui/registry.tsx` to be renderable. Each registry entry includes:
- `name`: component name (must match the `type` in JSON)
- `description`: human-readable description
- `props`: array of expected prop keys
- `render`: function that renders the component

If a component type is not in the registry, it is treated as unknown and rendered as a fallback.

## 7. Data Types

The SDUI schema uses a simplified type system for component props:

```typescript
type SDUIPrimitive = string | number | boolean | null;
type SDUIValue = SDUIPrimitive | SDUIValue[] | { [key: string]: SDUIValue | undefined } | undefined;
```

This allows components to accept:
- Primitive values (strings, numbers, booleans, null)
- Arrays of values
- Nested objects with arbitrary structure
- Undefined/null values

## Summary

The schema should be:
- a page of `sections`, each a component node with optional nested children
- type/version identified for every component
- generic, reusable actions expressed through `action` objects with supported action types
- server-controlled spacing and surface-level styling only, with client-side design tokens
- explicit fallback support for unknown types with visible warning UI
- all components registered in the client-side registry

