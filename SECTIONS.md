# Cars24 Home Screen Sections

## 1. app_status_header
- Data needed:
  - location label (`Agra`)
  - optional profile/account icon
  - native status bar elements are platform chrome, not JSON-driven
- Layout:
  - compact top header row
- Behavior:
  - tap location to open location picker
  - tap profile icon to navigate to user account
- Notes:
  - this is primarily a navigation header, not rich content.

## 2. search_header
- Data needed:
  - search placeholder text (`Search Tata cars`, `Search Sell used car`)
  - search icon asset
  - optional query hint or recent search state
- Layout:
  - full-width search card at the top of the page
- Behavior:
  - tap opens search flow
  - can be modeled as a search CTA with optional query payload

## 3. category_chip_bar
- Data needed:
  - list of chips with labels and icons/text
  - selected chip state (`All`, `Buy used car`, `Sell car`, `Loans`, `Challan`)
- Layout:
  - horizontal scroll chip rail
- Behavior:
  - chip selection is interactive and likely backend-driven
  - selecting a chip changes page content or navigates to a related workflow
- Notes:
  - this is the strongest SDUI-driven interactive element on screen.

## 4. hero_offer_banner
- Data needed:
  - heading text (`Add your car to Orbit`)
  - subtitle text (`Enjoy 3-months Spotify Premium free`)
  - hero image asset (car + phone)
  - CTA button text (`Add car now`)
  - optional sponsor/partner branding (`Cars24 x Spotify Premium`)
- Layout:
  - large horizontal promo card
- Behavior:
  - CTA executes navigation or promotional action
  - could vary dynamically based on backend offer

## 5. trending_cars_rail
- Data needed:
  - section title (`Trending new cars`)
  - optional action label (`View all`)
  - list of car cards with title, brand, and image
- Layout:
  - horizontal scroll rail of car cards
- Behavior:
  - each card tap navigates to car details or filtered inventory
  - this is another horizontal carousel section

## 6. recommendation_promo_card
- Data needed:
  - label/badge text (`Recommended`)
  - headline text (`Let us find your match`)
  - body text (`Answer a few simple questions...`)
  - supporting image or visual asset
  - CTA label (implicitly actionable)
- Layout:
  - single wide content card
- Behavior:
  - CTA navigates to a personalized recommendation flow
  - may open a multi-step survey or matching flow

## 7. quick_offer_cards
- Data needed:
  - promotional cards with titles and visual themes
  - example content: `30 DAY RETURN GUARANTEE`, `Control. Judgment. Patience.`
  - CTA button text (`Know more`, `Explore now`)
- Layout:
  - vertical list of wide promo cards, each horizontally oriented
- Behavior:
  - taps lead to offer details or campaign pages
  - these are promotional sections with navigation intents

## 8. car_check_services_grid
- Data needed:
  - section title (`Car check services`)
  - list of service tiles with title and icon/image
  - examples: `New car PDI`, `Used car check`, `Vehicle history`, `Check challan`, `Check car insurance`, `Odometer tampering`
- Layout:
  - multi-column grid / wrapped card layout
- Behavior:
  - each tile navigates to a service flow
  - could be backend-drilled to show services relevant to user state

## 9. used_cars_carousel_with_tabs
- Data needed:
  - section title (`Used cars you'll love`)
  - secondary tabs or segmented control (`Wishlisted`, `Hot deals`)
  - horizontal list of car cards with image, title, specs, price, EMI, badges, and status icons
- Layout:
  - vertical section containing a tab bar plus a horizontal carousel
- Behavior:
  - tab selection changes the carousel content
  - each car card tap navigates to vehicle detail
  - this is an interactive SDUI element with both tab state and card actions

## 10. vehicle_management_strip
- Data needed:
  - section title (`Manage your vehicle`)
  - optional action text (`+ Add vehicle`)
  - list of quick action cards (`Pay challan`, `Recharge`, `Get insurance`, etc.)
- Layout:
  - horizontal rail of action pills or cards
- Behavior:
  - each action navigates to a specific utility flow
  - may be personalized per user vehicle state

## 11. bottom_navigation_bar
- Data needed:
  - nav items with icon and label (`Home`, `Activity`, `My Garage`, `Showrooms`, `Explore`)
  - active tab state
- Layout:
  - fixed bottom tab bar with icon labels
- Behavior:
  - taps switch app sections
  - this is a navigation control rather than content

---

# Requirement Answers

1. Sections satisfying the requirement:
   - horizontal carousel: `category_chip_bar`, `trending_cars_rail`, `used_cars_carousel_with_tabs`, `vehicle_management_strip`
   - vertical list/grid: `car_check_services_grid` and the overall page stack are vertical, while `used_cars_carousel_with_tabs` combines a vertical section with tabs plus a horizontal carousel.

2. Best interactive element for SDUI actions:
   - `used_cars_carousel_with_tabs` is the best single interactive element.
   - Why: it combines tab state plus dynamic content, so it demonstrates both SDUI actions and conditional rendering. This is a richer interactive pattern than a simple chip or CTA because it requires the UI to respond to user selection and update a downstream carousel.

3. Honest assessment:
   - Yes, this screen meets the `5+ visually distinct section types` requirement.
   - The sections include header/search, chip rail, hero banner, trending car rail, recommendation promo, offer cards, service grid, tabbed carousel, action strip, and bottom nav.
   - The page is visually diverse enough for a strong landing-page SDUI example, although the most complex behavior is concentrated in the tabbed used-car carousel and chip selection rather than in a second separate screen.