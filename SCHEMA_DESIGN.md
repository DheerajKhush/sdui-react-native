# SDUI Schema Design

## 1. Page structure: flat sections with nesting support

I recommend modeling the page as a flat array of top-level `sections` inside a screen object, where each section is itself a component node that may contain nested `children`.

Why this works:
- It keeps the most common page shape simple: the server sends an ordered list of sections.
- It also supports deeper nesting when a section naturally contains sub-sections or grouped content (e.g. a tabbed carousel section with a tab bar child and a content child).
- This hybrid form avoids the later surprise of needing a full tree for every screen, while still allowing nested layouts where necessary.

A fully flat schema would force unnatural hacks for nested sections, and a fully tree-based schema would make even simple pages harder to author and validate.

## 2. Component addressing and versioning

Each component node includes `type` and `version` fields from day one.

- `type` is the registry key the client uses to map a node to a render implementation.
- `version` lets the server declare the contract it expects, enabling backward/forward compatibility and safer rollout of new component shapes.

Example:
- `type: "CarCardRail"`
- `version: "1.0"`

This means the client can choose the right renderer or fallback based on both identity and contract version, avoiding the classic SDUI pitfall of silently assuming every type has the same props forever.

## 3. Generic action representation

A single top-level `action` object is attached to components via an `actions` array.

The generic action shape:
- `type`: the action category
- `target`: where the action applies (screen, sheet, component)
- `params`: arbitrary key/value payload for the action
- `resultKey`: optional local state key for returned values

This covers the common cases without per-component action formats.

Concrete examples:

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

- Server-controlled style: spacing, background color, surface accents, card radius, alignment, and optional style overrides for a visible component instance.
- Client-fixed style: font families, typography hierarchy, tokenized color palette, and component-level shape language.

Trade-off:
- Giving the server too much styling power makes the UI brittle and inconsistent across clients.
- Giving it too little makes the SDUI feel like only data, not layout.

The right boundary is a tokenized style system: server says `padding: "md"`, `backgroundColor: "surface"`, `textStyle: "body_medium"`, and the client resolves those tokens consistently.

## 5. Unknown-type handling

The client must not crash when it sees an unknown `type`.

The server should also be able to explicitly send a fallback component shape if it knows an unsupported type may appear.

Exact fallback JSON shape:
```json
{
  "id": "unknown_banner",
  "type": "Fallback",
  "version": "1.0",
  "props": {
    "title": "Unsupported content",
    "message": "This section cannot be displayed because the client does not support type 'HeroCarousel'.",
    "originalType": "HeroCarousel",
    "originalVersion": "2.0"
  },
  "style": {
    "backgroundColor": "#f8d7da",
    "borderRadius": 12,
    "padding": "md"
  }
}
```

The client should render this fallback component or a similar placeholder view, and log the unsupported type for debugging.

## Summary

The schema should be:
- a page of `sections`, each a component node with optional nested children
- type/version identified for every component
- generic, reusable actions expressed through `action` objects
- server-controlled spacing and surface-level styling only, with client-side design tokens
- explicit fallback support for unknown types
