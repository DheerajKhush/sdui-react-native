export const HOME_SCREEN_PAYLOAD = `{
  "screen": {
    "id": "home",
    "type": "LandingPage",
    "version": "1.0",
    "title": "Cars24 Home",
    "sections": [
      {
        "id": "appStatusHeader",
        "type": "AppStatusHeader",
        "version": "1.0",
        "props": {
          "location": "Agra",
          "profileIcon": "avatar_default"
        }
      },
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
      },
      {
        "id": "categoryChipBar",
        "type": "ChipBar",
        "version": "1.0",
        "props": {
          "selected": "chip_all",
          "collapsedText": "All",
          "collapseOnScroll": true,
          "chips": [
            { "id": "chip_all", "label": "All", "icon": "all_chip", "selected": true },
            { "id": "chip_buy", "label": "Buy used car", "icon": "buy_used_car" },
            { "id": "chip_sell", "label": "Sell car", "icon": "sell" },
            { "id": "chip_loans", "label": "Loans", "icon": "loans" },
            { "id": "chip_challan", "label": "Challan", "icon": "challan" }
          ]
        },
        "actions": [
          {
            "type": "update_state",
            "target": { "componentId": "categoryChipBar" },
            "params": { "selected": "Buy used car" }
          }
        ]
      },
      {
        "id": "buyCarHeader",
        "type": "SectionHeader",
        "version": "1.0",
        "props": {
          "title": "Buy car",
          "badge": "Up to ₹80,000 off"
        }
      },
      {
        "id": "buyCarCarousel",
        "type": "FeaturedCardRail",
        "version": "1.0",
        "props": {
          "cards": [
            {
              "id": "all_used_cars_card",
              "title": "All used cars",
              "subtitle": "",
              "image": "all_used_cars",
              "bgColor": "#073b99"
            },
            {
              "id": "budget_used_cars_card",
              "title": "Budget used cars",
              "subtitle": "",
              "image": "budget_used_cars",
              "bgColor": "#073b99"
            },
            {
              "id": "premium_used_cars_card",
              "title": "Premium used cars",
              "subtitle": "",
              "image": "premium_used_cars",
              "bgColor": "#073b99"
            },
            {
              "id": "new_cars_card",
              "title": "New cars",
              "subtitle": "",
              "image": "new_cars",
              "bgColor": "#073b99"
            },
            {
              "id": "new_bike_card",
              "title": "New bikes",
              "subtitle": "",
              "image": "new_bikes",
              "bgColor": "#073b99"
            }
          ]
        }
      },
      {
        "id": "sellCarHeader",
        "type": "SectionHeader",
        "version": "1.0",
        "props": {
          "title": "Sell your car"
        }
      },
      {
        "id": "sellCarCarousel",
        "type": "FeaturedCardRail",
        "version": "1.0",
        "props": {
          "cards": [
            {
              "id": "sell_your_car_car",
              "title": "Sell your car",
              "subtitle": "",
              "image": "sell_your_car",
              "bgColor": "#297a4e"
            },
            {
              "id": "check_car_valuation_card",
              "title": "Check car valuation",
              "subtitle": "",
              "image": "check_car_valuation",
              "bgColor": "#297a4e"
            },
            {
              "id": "scrap_your_car_card",
              "title": "Scrap your car",
              "subtitle": "",
              "image": "scrap_your_car",
              "bgColor": "#297a4e"
            },
            {
              "id": "exchange_your_car_card",
              "title": "Exchange your car",
              "subtitle": "",
              "image": "exchange_your_car",
              "bgColor": "#297a4e"
            }
          ]
        }
      },
      {
        "id": "loanSection",
        "type": "IconTileRail",
        "version": "1.0",
        "props": {
          "title": "Get loans",
          "tiles": [
            { "id": "used_car_loan_tile", "label": "Used car loan", "image": "used_car_loan" },
            { "id": "loan_against_car_tile", "label": "Loan against car", "image": "loan_against_car" },
            { "id": "personal_loan_tile", "label": "Personal loan", "image": "personal_loan" },
            { "id": "credit_score_tile", "label": "Credit score", "image": "credit_score" }
          ]
        }
      },
      {
        "id": "heroBanner",
        "type": "PromoBanner",
        "version": "1.0",
        "props": {
          "image": "orbit_banner"
        },
        "actions": [
          { "type": "navigate", "target": { "screenId": "detail" }, "params": { "source": "home", "promo": "hero" } }
        ]
      },
      {
        "id": "carCheckServicesGrid",
        "type": "ServiceTileGrid",
        "version": "1.0",
        "props": {
          "title": "Car check services",
          "layout": "grid",
          "columns": 3,
          "scrollable": false,
          "tiles": [
            { "id": "service_pdi", "label": "New car PDI", "image": "new_car_pdi" },
            { "id": "service_used_check", "label": "Used car check", "image": "used_car_check" },
            { "id": "service_history", "label": "Vehicle history", "image": "vehicle_history" },
            { "id": "service_challan", "label": "Check challan", "image": "check_challan" },
            { "id": "service_insurance", "label": "Check car insurance", "image": "check_insurance" },
            { "id": "service_odometer", "label": "Odometer tampering", "image": "check_odometer" }
          ]
        }
      },
      {
        "id": "bannerCarousel",
        "type": "BannerCarousel",
        "version": "1.0",
        "props": {
          "cards": [
            { "id": "carousel_1", "title": "", "subtitle": "", "image": "Carousel_Widget_1" },
            { "id": "carousel_2", "title": "", "subtitle": "", "image": "Carousel_Widget_2" }
          ]
        }
      },
      {
        "id": "dhoniBanner",
        "type": "PromoBanner",
        "version": "1.0",
        "props": {
          "image": "Dhoni-msite-app-banner"
        }
      },
      {
        "id": "bottomNavigationBar",
        "type": "BottomNavigationBar",
        "version": "1.0",
        "props": {
          "items": [
            { "id": "nav_home", "label": "Home", "icon": "all", "selected": true },
            { "id": "nav_activity", "label": "Activity", "icon": "challan" },
            { "id": "nav_garage", "label": "My Garage", "icon": "car_check" },
            { "id": "nav_showrooms", "label": "Showrooms", "icon": "insurance" },
            { "id": "nav_explore", "label": "Explore", "icon": "loans" }
          ]
        }
      }
    ]
  }
}`;
