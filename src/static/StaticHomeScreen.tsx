import React from 'react';
import { SafeAreaView, ScrollView } from 'react-native';
import {
  StaticAppStatusHeader,
  StaticSearchHeader,
  StaticChipBar,
  StaticSectionHeader,
  StaticFeaturedCardRail,
  StaticIconTileRail,
  StaticPromoBanner,
  StaticServiceTileGrid,
  StaticBottomNavigationBar,
  styles,
} from './components';

const StaticHomeScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* App Status Header */}
        <StaticAppStatusHeader />

        {/* Search Header */}
        <StaticSearchHeader />

        {/* Category Chip Bar */}
        <StaticChipBar />

        {/* Buy Car Section */}
        <StaticSectionHeader title="Buy car" badge="Up to ₹80,000 off" />
        <StaticFeaturedCardRail
          cards={[
            { id: 'all_used_cars_card', title: 'All used cars', subtitle: '', image: 'all_used_cars', bgColor: '#073b99' },
            { id: 'budget_used_cars_card', title: 'Budget used cars', subtitle: '', image: 'budget_used_cars', bgColor: '#073b99' },
            { id: 'premium_used_cars_card', title: 'Premium used cars', subtitle: '', image: 'premium_used_cars', bgColor: '#073b99' },
            { id: 'new_cars_card', title: 'New cars', subtitle: '', image: 'new_cars', bgColor: '#073b99' },
            { id: 'new_bike_card', title: 'New bikes', subtitle: '', image: 'new_bikes', bgColor: '#073b99' },
          ]}
        />

        {/* Sell Car Section */}
        <StaticSectionHeader title="Sell your car" />
        <StaticFeaturedCardRail
          cards={[
            { id: 'sell_your_car_car', title: 'Sell your car', subtitle: '', image: 'sell_your_car', bgColor: '#297a4e' },
            { id: 'check_car_valuation_card', title: 'Check car valuation', subtitle: '', image: 'check_car_valuation', bgColor: '#297a4e' },
            { id: 'scrap_your_car_card', title: 'Scrap your car', subtitle: '', image: 'scrap_your_car', bgColor: '#297a4e' },
            { id: 'exchange_your_car_card', title: 'Exchange your car', subtitle: '', image: 'exchange_your_car', bgColor: '#297a4e' },
          ]}
        />

        {/* Loan Section */}
        <StaticIconTileRail
          title="Get loans"
          tiles={[
            { id: 'used_car_loan_tile', label: 'Used car loan', image: 'used_car_loan' },
            { id: 'loan_against_car_tile', label: 'Loan against car', image: 'loan_against_car' },
            { id: 'personal_loan_tile', label: 'Personal loan', image: 'personal_loan' },
            { id: 'credit_score_tile', label: 'Credit score', image: 'credit_score' },
          ]}
        />

        {/* Hero Banner */}
        <StaticPromoBanner image="orbit_banner" />

        {/* Car Check Services */}
        <StaticServiceTileGrid
          title="Car check services"
          tiles={[
            { id: 'service_pdi', label: 'New car PDI', image: 'new_car_pdi' },
            { id: 'service_used_check', label: 'Used car check', image: 'used_car_check' },
            { id: 'service_history', label: 'Vehicle history', image: 'vehicle_history' },
            { id: 'service_challan', label: 'Check challan', image: 'check_challan' },
            { id: 'service_insurance', label: 'Check car insurance', image: 'check_insurance' },
            { id: 'service_odometer', label: 'Odometer tampering', image: 'check_odometer' },
          ]}
        />

        {/* Banner Carousel */}
        <StaticFeaturedCardRail
          cards={[
            { id: 'carousel_1', title: '', subtitle: '', image: 'Carousel_Widget_1' },
            { id: 'carousel_2', title: '', subtitle: '', image: 'Carousel_Widget_2' },
          ]}
        />

        {/* Dhoni Banner */}
        <StaticPromoBanner image="Dhoni-msite-app-banner" />

        {/* Bottom Navigation */}
        <StaticBottomNavigationBar
          items={[
            { id: 'nav_home', label: 'Home', icon: 'all', selected: true },
            { id: 'nav_activity', label: 'Activity', icon: 'challan' },
            { id: 'nav_garage', label: 'My Garage', icon: 'car_check' },
            { id: 'nav_showrooms', label: 'Showrooms', icon: 'insurance' },
            { id: 'nav_explore', label: 'Explore', icon: 'loans' },
          ]}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default StaticHomeScreen;