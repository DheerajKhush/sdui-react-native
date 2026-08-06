# Component Registry

Each component in the registry includes a name, description, prop contract, and render function. Props are intentionally minimal to keep the schema focused on data and layout.

## Implemented Components

| Component | Description | Props | Notes |
|---|---|---|---|
| **AppStatusHeader** | Top status header with location and profile | `location` (string), `profileIcon` (string) | Renders location label with a heart icon for the profile button. The profile icon prop is stored for future use but currently displays a hardcoded heart symbol. |
| **SearchHeader** | Search input card that accepts tap to initiate search | `placeholder` (string), `icon` (string) | Tappable card that opens search flow. Supports `collapsed` mode for space-efficient rendering. Icon prop is for future extensibility. |
| **ChipBar** | Scrollable horizontal chip selection rail | `selected` (string), `chips` (array), `collapseOnScroll` (boolean), `collapsedText` (string) | Chips array contains objects with `id`, `label`, `icon`, and `selected` properties. Dispatches navigate actions based on chip ID mapping. Supports collapse mode on scroll. |
| **SectionHeader** | Section heading with optional badge | `title` (string), `badge` (string) | Used to label sections in the home feed. Badge is rendered as a small pill if provided. |
| **FeaturedCardRail** | Horizontal scrollable rail of featured cards | `cards` (array) | Cards array contains objects with `id`, `title`, and `image`. Each card is tappable and dispatches navigate actions. |
| **IconTileRail** | Horizontal scrollable rail of large icon tiles | `title` (string), `tiles` (array) | Tiles array contains objects with `id`, `label`, and `image`. Used for loans, services, and quick actions. Each tile is tappable and dispatches navigate actions. |
| **ServiceTileGrid** | Grid or scrollable view of service tiles | `title` (string), `tiles` (array), `layout` (string), `columns` (number), `scrollable` (boolean) | Supports both grid and scrollable layouts. Default is 2-column grid. Layout can be 'grid' or 'scroll'. Tiles contain `id`, `label`, and `image`. Each tile is tappable and dispatches navigate actions. |
| **ClickableCard** | Generic reusable clickable card or banner | `title` (string), `subtitle` (string), `image` (string) | Serves as the basis for both promotional cards and action cards. Can render as a full-width banner (no title) or a card with title/subtitle overlay. Dispatches actions attached to the component. |
| **PromoBanner** | Hero promotional banner (alias for ClickableCard) | `title` (string), `subtitle` (string), `image` (string) | Same as ClickableCard. Used for hero-style promotional content. |
| **ActionableCard** | Action-triggered card (alias for ClickableCard) | `title` (string), `subtitle` (string), `image` (string) | Same as ClickableCard. Used for interactive action cards. |
| **BottomNavigationBar** | Fixed bottom tab navigation bar | `items` (array) | Items array contains objects with `id`, `label`, and `icon`. Currently renders all items but does not switch tabs dynamically. Intended for app-level navigation. |
| **FallbackComponent** | Fallback display for unknown component types | `originalType` (string), `componentId` (string) | Renders a visible warning when an unrecognized component type is encountered. Includes the original type and ID for debugging. Logs unknown types to console. |

## BannerCarousel (Not Yet Registered)

**Note:** The `BannerCarousel` component is implemented (`src/sdui/components/BannerCarousel.tsx`) but is **not registered** in the component registry. To enable it, add it to `src/sdui/registry.tsx`.

| Component | Description | Props |
|---|---|---|
| **BannerCarousel** | Infinite center-focused banner carousel slider | `cards` (array) | Cards array contains objects with `id` and `image`. Renders with animated scaling and opacity on scroll. Includes dot indicators showing the active card. |
