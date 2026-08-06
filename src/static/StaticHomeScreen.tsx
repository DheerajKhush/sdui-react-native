import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import {
  StaticAppStatusHeader,
  StaticSearchHeader,
  StaticChipBar,
  StaticSectionHeader,
  StaticFeaturedCardRail,
  StaticIconTileRail,
  StaticPromoBanner,
  StaticServiceTileGrid,
} from './components';
import {BannerCarouselView} from '../sdui/components/BannerCarousel';
import {useSDUIActionContext} from '../sdui/actions';

// Pure content — NavigationShell provides the ScrollView, back button, and bottom nav overlay
const StaticHomeContent = () => {
  const {dispatchAction} = useSDUIActionContext();
  return (
    <View>
      <StaticAppStatusHeader />
      <StaticSearchHeader />
      <StaticChipBar />

      <StaticSectionHeader title="Buy car" badge="Up to ₹80,000 off" />
      <StaticFeaturedCardRail
        cards={[
          {id: 'all_used_cars_card', title: 'All used cars', image: 'all_used_cars'},
          {id: 'budget_used_cars_card', title: 'Budget used cars', image: 'budget_used_cars'},
          {id: 'premium_used_cars_card', title: 'Premium used cars', image: 'premium_used_cars'},
          {id: 'new_cars_card', title: 'New cars', image: 'new_cars'},
          {id: 'new_bike_card', title: 'New bikes', image: 'new_bikes'},
        ]}
      />

      <StaticSectionHeader title="Sell your car" />
      <StaticFeaturedCardRail
        cards={[
          {id: 'sell_your_car_car', title: 'Sell your car', image: 'sell_your_car'},
          {id: 'check_car_valuation_card', title: 'Check car valuation', image: 'check_car_valuation'},
          {id: 'scrap_your_car_card', title: 'Scrap your car', image: 'scrap_your_car'},
          {id: 'exchange_your_car_card', title: 'Exchange your car', image: 'exchange_your_car'},
        ]}
      />

      <StaticIconTileRail
        title="Get loans"
        tiles={[
          {id: 'used_car_loan_tile', label: 'Used car loan', image: 'used_car_loan'},
          {id: 'loan_against_car_tile', label: 'Loan against car', image: 'loan_against_car'},
          {id: 'personal_loan_tile', label: 'Personal loan', image: 'personal_loan'},
          {id: 'credit_score_tile', label: 'Credit score', image: 'credit_score'},
        ]}
      />

      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => dispatchAction({type: 'navigate', target: {screenId: 'detail'}})}>
        <StaticPromoBanner image="orbit_banner" />
      </TouchableOpacity>

      <StaticServiceTileGrid
        title="Car check services"
        tiles={[
          {id: 'service_pdi', label: 'New car PDI', image: 'new_car_pdi'},
          {id: 'service_used_check', label: 'Used car check', image: 'used_car_check'},
          {id: 'service_history', label: 'Vehicle history', image: 'vehicle_history'},
          {id: 'service_challan', label: 'Check challan', image: 'check_challan'},
          {id: 'service_insurance', label: 'Check car insurance', image: 'check_insurance'},
          {id: 'service_odometer', label: 'Odometer tampering', image: 'check_odometer'},
        ]}
      />

      <BannerCarouselView
        cards={[
          {id: 'carousel_1', image: 'Carousel_Widget_1'},
          {id: 'carousel_2', image: 'Carousel_Widget_2'},
        ]}
      />

      <StaticPromoBanner image="Dhoni-msite-app-banner" />
    </View>
  );
};

export default StaticHomeContent;
