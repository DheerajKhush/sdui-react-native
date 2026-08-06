import React from 'react';
import { ScrollView, View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BenchmarkSection, useBenchmark } from '../benchmark';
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
} from './components';
import { BannerCarouselView } from '../sdui/components/BannerCarousel';
import { useSDUIActionContext } from '../sdui/actions';

const STATIC_SECTION_IDS = [
  'appStatusHeader',
  'searchHeader',
  'categoryChipBar',
  'buyCarHeader',
  'buyCarCarousel',
  'sellCarHeader',
  'sellCarCarousel',
  'loanSection',
  'heroBanner',
  'carCheckServicesGrid',
  'bannerCarousel',
  'dhoniBanner',
  'bottomNavigationBar',
] as const;

const StaticHomeScreen = () => {
  const benchmark = useBenchmark();
  const { dispatchAction } = useSDUIActionContext();

  React.useEffect(() => {
    benchmark.registerExpectedSections([...STATIC_SECTION_IDS]);
  }, [benchmark]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        onLayout={event => {
          benchmark.recordViewportHeight(event.nativeEvent.layout.height);
          benchmark.scheduleInteractiveReady();
        }}
        onScroll={event =>
          benchmark.recordScrollOffset(event.nativeEvent.contentOffset.y)
        }
        onScrollBeginDrag={benchmark.startScrollSession}
        onMomentumScrollBegin={benchmark.noteMomentumScrollBegin}
        onMomentumScrollEnd={() => benchmark.finishScrollSession('momentum-end')}
        onScrollEndDrag={benchmark.noteScrollEndDrag}
        scrollEventThrottle={16}>
        
        <BenchmarkSection sectionId="appStatusHeader">
          <StaticAppStatusHeader />
        </BenchmarkSection>

        <BenchmarkSection sectionId="searchHeader">
          <StaticSearchHeader />
        </BenchmarkSection>

        <BenchmarkSection sectionId="categoryChipBar">
          <StaticChipBar />
        </BenchmarkSection>

        <BenchmarkSection sectionId="buyCarHeader">
          <StaticSectionHeader title="Buy car" badge="Up to ₹80,000 off" />
        </BenchmarkSection>

        <BenchmarkSection sectionId="buyCarCarousel">
          <StaticFeaturedCardRail
            cards={[
              { id: 'all_used_cars_card', title: 'All used cars', image: 'all_used_cars', bgColor: '#073b99' },
              { id: 'budget_used_cars_card', title: 'Budget used cars', image: 'budget_used_cars', bgColor: '#073b99' },
              { id: 'premium_used_cars_card', title: 'Premium used cars', image: 'premium_used_cars', bgColor: '#073b99' },
              { id: 'new_cars_card', title: 'New cars', image: 'new_cars', bgColor: '#073b99' },
              { id: 'new_bike_card', title: 'New bikes', image: 'new_bikes', bgColor: '#073b99' },
            ]}
          />
        </BenchmarkSection>

        <BenchmarkSection sectionId="sellCarHeader">
          <StaticSectionHeader title="Sell your car" />
        </BenchmarkSection>

        <BenchmarkSection sectionId="sellCarCarousel">
          <StaticFeaturedCardRail
            cards={[
              { id: 'sell_your_car_car', title: 'Sell your car', image: 'sell_your_car', bgColor: '#297a4e' },
              { id: 'check_car_valuation_card', title: 'Check car valuation', image: 'check_car_valuation', bgColor: '#297a4e' },
              { id: 'scrap_your_car_card', title: 'Scrap your car', image: 'scrap_your_car', bgColor: '#297a4e' },
              { id: 'exchange_your_car_card', title: 'Exchange your car', image: 'exchange_your_car', bgColor: '#297a4e' },
            ]}
          />
        </BenchmarkSection>

        <BenchmarkSection sectionId="loanSection">
          <StaticIconTileRail
            title="Get loans"
            tiles={[
              { id: 'used_car_loan_tile', label: 'Used car loan', image: 'used_car_loan' },
              { id: 'loan_against_car_tile', label: 'Loan against car', image: 'loan_against_car' },
              { id: 'personal_loan_tile', label: 'Personal loan', image: 'personal_loan' },
              { id: 'credit_score_tile', label: 'Credit score', image: 'credit_score' },
            ]}
          />
        </BenchmarkSection>

        <BenchmarkSection sectionId="heroBanner">
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => dispatchAction({ type: 'navigate', target: { screenId: 'detail' } })}>
            <StaticPromoBanner image="orbit_banner" />
          </TouchableOpacity>
        </BenchmarkSection>

        <BenchmarkSection sectionId="carCheckServicesGrid">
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
        </BenchmarkSection>

        <BenchmarkSection sectionId="bannerCarousel">
          <BannerCarouselView
            cards={[
              { id: 'carousel_1', image: 'Carousel_Widget_1' },
              { id: 'carousel_2', image: 'Carousel_Widget_2' },
            ]}
          />
        </BenchmarkSection>

        <BenchmarkSection sectionId="dhoniBanner">
          <StaticPromoBanner image="Dhoni-msite-app-banner" />
        </BenchmarkSection>

        <BenchmarkSection sectionId="bottomNavigationBar">
          <StaticBottomNavigationBar
            items={[
              { id: 'nav_home', label: 'Home', icon: 'all', selected: true },
              { id: 'nav_activity', label: 'Activity', icon: 'challan' },
              { id: 'nav_garage', label: 'My Garage', icon: 'car_check' },
              { id: 'nav_showrooms', label: 'Showrooms', icon: 'insurance' },
              { id: 'nav_explore', label: 'Explore', icon: 'loans' },
            ]}
          />
        </BenchmarkSection>
      </ScrollView>
    </SafeAreaView>
  );
};

export default StaticHomeScreen;
