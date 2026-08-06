# Cars24 Home Screen Sections

This document describes the main sections that compose the Cars24 home screen in the SDUI implementation.

## Implemented Sections

### 1. AppStatusHeader
- **Component Type:** `AppStatusHeader`
- **Data needed:**
  - `location`: location label (e.g., "Agra")
  - `profileIcon`: icon name for profile (e.g., "avatar_default")
- **Layout:** compact top header row
- **Behavior:**
  - Displays location with a chevron indicator
  - Displays heart icon placeholder for profile
  - Currently static; tap handlers can be added via actions
- **Example JSON:**
  ```json
  {
    "id": "appStatusHeader",
    "type": "AppStatusHeader",
    "version": "1.0",
    "props": {
      "location": "Agra",
      "profileIcon": "avatar_default"
    }
  }
  ```

### 2. SearchHeader
- **Component Type:** `SearchHeader`
- **Data needed:**
  - `placeholder`: search placeholder text (e.g., "Search Baleno")
  - `icon`: icon asset name (e.g., "search")
- **Layout:** full-width search card at the top
- **Behavior:**
  - Tappable card that can dispatch a `navigate` action
  - Supports collapsed mode for space-efficient rendering
- **Example JSON:**
  ```json
  {
    "id": "searchHeader",
    "type": "SearchHeader",
    "version": "1.0",
    "props": {
      "placeholder": "Search Baleno",
      "icon": "search"
    },
    "actions": [
      {
        "type": "navigate",
        "target": { "screenId": "search" },
        "params": { "source": "home_search" }
      }
    ]
  }
  ```

### 3. ChipBar
- **Component Type:** `ChipBar`
- **Data needed:**
  - `selected`: ID of the currently selected chip
  - `chips`: array of chip objects with `id`, `label`, `icon`, and `selected` boolean
  - `collapseOnScroll`: enable collapse behavior on scroll (optional, boolean)
  - `collapsedText`: text to show in collapsed mode (optional, string)
- **Layout:** horizontal scrollable chip rail
- **Behavior:**
  - Each chip tap dispatches a `navigate` action based on chip ID
  - Supports collapse mode for responsive layouts
  - Built-in mapping from chip IDs to screen IDs (e.g., "chip_all" → "all_cars")
- **Example JSON:**
  ```json
  {
    "id": "categoryChipBar",
    "type": "ChipBar",
    "version": "1.0",
    "props": {
      "selected": "chip_all",
      "collapseOnScroll": true,
      "collapsedText": "All",
      "chips": [
        { "id": "chip_all", "label": "All", "icon": "all_chip", "selected": true },
        { "id": "chip_buy", "label": "Buy used car", "icon": "buy_used_car" },
        { "id": "chip_sell", "label": "Sell car", "icon": "sell" },
        { "id": "chip_loans", "label": "Loans", "icon": "loans" },
        { "id": "chip_challan", "label": "Challan", "icon": "challan" }
      ]
    }
  }
  ```

### 4. BannerCarousel (Promotional Banner Slider)
- **Component Type:** `BannerCarousel` (not yet registered; see COMPONENT_REGISTRY.md)
- **Data needed:**
  - `cards`: array of card objects with `id` and `image`
- **Layout:** full-width horizontal carousel with center-focus scaling
- **Behavior:**
  - Infinite loop carousel with animated scale and opacity transitions
  - Dot indicators show the active card
  - Snaps to card intervals with momentum scrolling
- **Example JSON:**
  ```json
  {
    "id": "bannerCarousel",
    "type": "BannerCarousel",
    "version": "1.0",
    "props": {
      "cards": [
        { "id": "carousel_1", "image": "banner_promo_1" },
        { "id": "carousel_2", "image": "banner_promo_2" },
        { "id": "carousel_3", "image": "banner_promo_3" }
      ]
    }
  }
  ```

### 5. ClickableCard (Hero Offer Banner)
- **Component Type:** `ClickableCard`, `PromoBanner`, or `ActionableCard`
- **Data needed:**
  - `title`: optional heading text (e.g., "Add your car to Orbit")
  - `subtitle`: optional subheading text (e.g., "Enjoy 3-months Spotify Premium free")
  - `image`: image asset name
  - `actions`: array of actions to dispatch on tap
- **Layout:** 
  - Full-width banner if title is omitted
  - Card with overlay text if title is provided
- **Behavior:**
  - Tappable to execute attached actions
  - Actions can navigate to screens, open sheets, or perform other operations
- **Example JSON (Banner):**
  ```json
  {
    "id": "heroBanner",
    "type": "PromoBanner",
    "version": "1.0",
    "props": {
      "title": "Add your car to Orbit",
      "subtitle": "Enjoy 3-months Spotify Premium free",
      "image": "spotify_promo"
    },
    "actions": [
      {
        "type": "navigate",
        "target": { "screenId": "add_car" },
        "params": { "source": "home_offer" }
      }
    ]
  }
  ```

### 6. FeaturedCardRail
- **Component Type:** `FeaturedCardRail`
- **Data needed:**
  - `cards`: array of card objects with `id`, `title`, and `image`
- **Layout:** horizontal scrollable rail of featured cards
- **Behavior:**
  - Each card tap dispatches a `navigate` action
  - Built-in mapping from card IDs to screen IDs (e.g., "all_used_cars_card" → "all_used_cars")
- **Example JSON:**
  ```json
  {
    "id": "trendingCarsRail",
    "type": "FeaturedCardRail",
    "version": "1.0",
    "props": {
      "cards": [
        { "id": "all_used_cars_card", "title": "All Used Cars", "image": "used_cars" },
        { "id": "budget_used_cars_card", "title": "Budget Used Cars", "image": "budget_cars" },
        { "id": "new_cars_card", "title": "New Cars", "image": "new_cars" }
      ]
    }
  }
  ```

### 7. IconTileRail
- **Component Type:** `IconTileRail`
- **Data needed:**
  - `title`: optional section title
  - `tiles`: array of tile objects with `id`, `label`, and `image`
- **Layout:** horizontal scrollable rail of large icon tiles
- **Behavior:**
  - Each tile tap dispatches a `navigate` action
  - Built-in mapping from tile IDs to screen IDs (e.g., "used_car_loan_tile" → "used_car_loan")
  - Used for loans, services, and quick-action tiles
- **Example JSON:**
  ```json
  {
    "id": "loanTiles",
    "type": "IconTileRail",
    "version": "1.0",
    "props": {
      "title": "Quick Services",
      "tiles": [
        { "id": "used_car_loan_tile", "label": "Used Car Loan", "image": "loan_icon" },
        { "id": "loan_against_car_tile", "label": "Loan Against Car", "image": "lac_icon" },
        { "id": "personal_loan_tile", "label": "Personal Loan", "image": "pl_icon" }
      ]
    }
  }
  ```

### 8. ServiceTileGrid
- **Component Type:** `ServiceTileGrid`
- **Data needed:**
  - `title`: section title (e.g., "Car check services")
  - `tiles`: array of service tile objects with `id`, `label`, and `image`
  - `layout`: layout mode ("grid" or default for scrollable, optional)
  - `columns`: number of columns for grid layout (default: 2, optional)
  - `scrollable`: explicitly control scrollable vs grid mode (optional, boolean)
- **Layout:** 
  - Multi-column grid (default 2 columns)
  - Or horizontal scrollable rail if `scrollable: true`
- **Behavior:**
  - Each tile tap dispatches a `navigate` action
  - Built-in mapping from tile IDs to screen IDs (e.g., "service_pdi" → "pdi_service")
- **Example JSON (Grid):**
  ```json
  {
    "id": "serviceGrid",
    "type": "ServiceTileGrid",
    "version": "1.0",
    "props": {
      "title": "Car check services",
      "layout": "grid",
      "columns": 2,
      "tiles": [
        { "id": "service_pdi", "label": "New car PDI", "image": "pdi_icon" },
        { "id": "service_used_check", "label": "Used car check", "image": "check_icon" },
        { "id": "service_history", "label": "Vehicle history", "image": "history_icon" },
        { "id": "service_challan", "label": "Check challan", "image": "challan_icon" }
      ]
    }
  }
  ```

### 9. SectionHeader
- **Component Type:** `SectionHeader`
- **Data needed:**
  - `title`: section heading text
  - `badge`: optional badge text (e.g., "New", "Trending")
- **Layout:** horizontal row with title and optional badge
- **Behavior:** static header (no actions)
- **Example JSON:**
  ```json
  {
    "id": "recommendedHeader",
    "type": "SectionHeader",
    "version": "1.0",
    "props": {
      "title": "Recommended for you",
      "badge": "Personalized"
    }
  }
  ```

### 10. BottomNavigationBar
- **Component Type:** `BottomNavigationBar`
- **Data needed:**
  - `items`: array of navigation items with `id`, `label`, and `icon`
- **Layout:** fixed bottom tab bar
- **Behavior:** 
  - Currently renders all items but does not handle tab switching
  - Intended for app-level navigation between main sections (Home, Activity, My Garage, Showrooms, Explore)
- **Example JSON:**
  ```json
  {
    "id": "bottomNav",
    "type": "BottomNavigationBar",
    "version": "1.0",
    "props": {
      "items": [
        { "id": "nav_home", "label": "Home", "icon": "home_icon" },
        { "id": "nav_activity", "label": "Activity", "icon": "activity_icon" },
        { "id": "nav_garage", "label": "My Garage", "icon": "garage_icon" },
        { "id": "nav_showrooms", "label": "Showrooms", "icon": "showroom_icon" },
        { "id": "nav_explore", "label": "Explore", "icon": "explore_icon" }
      ]
    }
  }
  ```

## Screen Layout

A typical Cars24 home screen is composed of sections in this order:

1. AppStatusHeader (top chrome)
2. SearchHeader (prominent search entry point)
3. ChipBar (category selection)
4. BannerCarousel (promotional carousel)
5. SectionHeader + ClickableCard (featured offer or promo)
6. SectionHeader + FeaturedCardRail (trending cars)
7. SectionHeader + IconTileRail (loan/service shortcuts)
8. SectionHeader + ServiceTileGrid (car check services)
9. BottomNavigationBar (fixed bottom nav)

Each section is independently configurable and can be included, reordered, or hidden based on server-side logic.

## Interactive Patterns

**Best SDUI-driven interactive element:** The ChipBar component combined with dynamic content updates demonstrates the strongest SDUI interactivity because:
- User taps a chip
- Component dispatches a `navigate` action
- App navigates to a new screen or updates content
- This pattern can be extended to show/hide other sections or change the FeaturedCardRail content

This shows how SDUI components work together to create responsive, server-driven user experiences without hardcoding navigation logic in the client.
