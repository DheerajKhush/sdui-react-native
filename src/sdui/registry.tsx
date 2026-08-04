import React from 'react';
import {View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, ImageBackground, Dimensions} from 'react-native';
import type {SDUIComponentNode} from './schema/types';

const IMAGE_MAP: Record<string, any> = {
  all_used_cars: require('../../assets/all_used_cars.png'),
  all_chip: require('../../assets/all_chip.png'),
  buy_used_car: require('../../assets/buy_used_car.png'),
  budget_used_cars: require('../../assets/budget_used_cars.png'),
  premium_used_cars: require('../../assets/premium_used_cars.png'),
  sell_used_car: require('../../assets/sell_used_car.png'),
  check_car_valuation: require('../../assets/check_car_valuation.png'),
  scrap_your_car: require('../../assets/scrap_your_car.png'),
  exchange_your_car: require('../../assets/exchange_your_car.png'),
  used_car_loan: require('../../assets/used_car_loan.png'),
  loan_against_car: require('../../assets/loan_against_car.png'),
  personal_loan: require('../../assets/personal_loan.png'),
  credit_score: require('../../assets/credit_score.png'),
  new_car_pdi: require('../../assets/new_car_pdi.png.png'),
  used_car_check: require('../../assets/used_car_check.png'),
  vehicle_history: require('../../assets/vehicle_history.png'),
  challans: require('../../assets/challans.png'),
  insurance: require('../../assets/insurance.png'),
  car_check: require('../../assets/car_check.png'),
  new_cars: require('../../assets/new_cars.png'),
  new_bikes: require('../../assets/new_bikes.png'),
  loans: require('../../assets/loans.png'),
  challan: require('../../assets/challans.png'),
  buy: require('../../assets/buy_used_card.png'),
  sell: require('../../assets/sell_used_car.png'),
  all: require('../../assets/all_chip.png'),
  sell_your_car: require('../../assets/sell_your_car.png'),
  check_challan: require('../../assets/check_challan.png'),
  check_insurance: require('../../assets/check_car_insurance.png'),
  check_odometer: require('../../assets/check_odometer_tampering.png'),
};

export interface ComponentRegistryEntry {
  name: string;
  description: string;
  props: string[];
  render: (component: SDUIComponentNode, options?: {collapsed?: boolean}) => React.ReactElement | null;
}

const PURPLE = '#402cd3';
const TEXT = '#111827';
const SCREEN_WIDTH = Dimensions.get('window').width;
const HORIZONTAL_PADDING = Math.max(16, Math.round(SCREEN_WIDTH * 0.04));
const FEATURE_CARD_WIDTH = Math.round((SCREEN_WIDTH - HORIZONTAL_PADDING * 2 - 28) / 3);
const SERVICE_CARD_WIDTH = Math.round((SCREEN_WIDTH - HORIZONTAL_PADDING * 2 - 20) / 3);

const styles = StyleSheet.create({
  section: {
    marginBottom: 22,
  },
  statusHeader: {
    backgroundColor: PURPLE,
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingTop: 18,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerLocationIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(12, 8, 95, 0.28)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  headerLocationPin: {
    color: '#fff',
    fontSize: 22,
    lineHeight: 24,
    fontWeight: '900',
  },
  headerLocationText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
  },
  headerChevron: {
    color: '#fff',
    fontSize: 20,
    marginLeft: 8,
    marginTop: -2,
  },
  headerProfile: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#f3f5ff',
    borderWidth: 1,
    borderColor: '#dfe3ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInitial: {
    color: PURPLE,
    fontSize: 20,
    fontWeight: '800',
  },
  searchCard: {
    height: 52,
    backgroundColor: PURPLE,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.26)',
    marginHorizontal: HORIZONTAL_PADDING,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchHeader: {
    backgroundColor: PURPLE,
    paddingTop: 6,
    paddingBottom: 2,
  },
  searchIconBubble: {
    width: 22,
    height: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  searchIconText: {
    color: 'rgba(255,255,255,0.48)',
    fontSize: 22,
    fontWeight: '300',
  },
  searchText: {
    color: 'rgba(255,255,255,0.45)',
    fontSize: 20,
    flex: 1,
  },
  searchCardCollapsed: {
    paddingHorizontal: 14,
    height: 44,
  },
  searchTextCollapsed: {
    fontSize: 16,
  },
  collapsedSearchHeader: {
    backgroundColor: PURPLE,
    paddingVertical: 10,
  },
  chipBar: {
    backgroundColor: PURPLE,
    paddingLeft: HORIZONTAL_PADDING,
    paddingTop: 16,
    paddingBottom: 14,
  },
  chipBarContent: {
    paddingRight: HORIZONTAL_PADDING,
  },
  chip: {
    width: Math.round(SCREEN_WIDTH * 0.18),
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  chipLabel: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 7,
    textAlign: 'center',
  },
  chipLabelSelected: {
    color: '#fff',
  },
  chipIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  chipIconSelected: {
    width: 64,
    height: 64,
    borderRadius: 32,
   backgroundColor: '#fff',
  },
  chipImage: {
    width: 48,
    height: 48,
    resizeMode: 'cover',
  },
  chipImageSelected: {
    width: 42,
    height: 42,
  },
  collapsedChipBar: {
    backgroundColor: PURPLE,
    paddingVertical: 10,
    paddingHorizontal: HORIZONTAL_PADDING,
  },
  collapsedChipContent: {
    alignItems: 'center',
  },
  collapsedChipItem: {
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 10,
  },
  collapsedChipLabel: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  collapsedChipText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: HORIZONTAL_PADDING,
    marginTop: 22,
    marginBottom: 12,
  },
  sectionHeaderTitle: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '900',
    color: TEXT,
    marginRight: 8,
  },
  sectionHeaderBadge: {
    backgroundColor: '#c90012',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  sectionHeaderBadgeText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '800',
  },
  featuredCardRail: {
    paddingLeft: HORIZONTAL_PADDING,
    paddingBottom: 14,
  },
  featuredCardRailContent: {
    paddingRight: HORIZONTAL_PADDING,
  },
  featuredCard: {
    width: FEATURE_CARD_WIDTH,
    height: Math.round(FEATURE_CARD_WIDTH * 0.72),
    borderRadius: 14,
    marginRight: 14,
    paddingTop: 12,
    paddingHorizontal: 10,
    overflow: 'hidden',
  },
  featuredCardTitle: {
    color: '#fff',
    fontSize: 15,
    lineHeight: 18,
    fontWeight: '900',
  },
  featuredCardImage: {
    // position: 'absolute',
    // right: -7,
    // bottom: -10,
    width: Math.round(FEATURE_CARD_WIDTH * 0.72),
    height: Math.round(FEATURE_CARD_WIDTH * 0.45),
    resizeMode: 'contain',
  },
  sectionTitle: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '900',
    color: TEXT,
    paddingHorizontal: HORIZONTAL_PADDING,
    marginBottom: 12,
  },
  iconTileRail: {
    paddingLeft: 0,
  },
  iconTileRailContent: {
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingRight: HORIZONTAL_PADDING,
  },
  iconTile: {
    width: Math.round(SCREEN_WIDTH * 0.23),
    alignItems: 'center',
    marginRight: 18,
  },

  iconTileImage: {
    width: Math.round(SCREEN_WIDTH * 0.22),
    height: Math.round(SCREEN_WIDTH * 0.17),
    resizeMode: 'contain',
  },
  iconTileLabel: {
    marginTop: 6,
    fontSize: 13,
    lineHeight: 16,
    fontWeight: '800',
    color: TEXT,
    textAlign: 'center',
  },
  sectionTitleRow: {
    paddingHorizontal: HORIZONTAL_PADDING,
    marginBottom: 12,
  },
  gridRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingLeft: HORIZONTAL_PADDING,
  },
  gridRowContent: {
    paddingRight: HORIZONTAL_PADDING,
  },
  serviceTile: {
    width: SERVICE_CARD_WIDTH,
    height: Math.round(SERVICE_CARD_WIDTH * 0.68),
    backgroundColor: '#fffaf1',
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingTop: 10,
    marginRight: 14,
    overflow: 'hidden',
  },
  serviceTileBackground: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  serviceLabel: {
    fontSize: 13,
    lineHeight: 16,
    fontWeight: '800',
    color: TEXT,
  },
  serviceImage: {
    position: 'absolute',
    right: 8,
    bottom: -4,
    width: Math.round(SERVICE_CARD_WIDTH * 0.56),
    height: Math.round(SERVICE_CARD_WIDTH * 0.36),
    resizeMode: 'contain',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.94)',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 32,
    marginHorizontal: HORIZONTAL_PADDING,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 22,
    shadowOffset: {width: 0, height: 8},
    elevation: 14,
  },
  navItem: {
    width: Math.round((SCREEN_WIDTH - HORIZONTAL_PADDING * 2 - 16) / 5),
    alignItems: 'center',
    justifyContent: 'center',
  },
  navItemSelected: {
    backgroundColor: 'rgba(91, 83, 219, 0.10)',
    borderRadius: 26,
    paddingVertical: 7,
  },
  navIconImage: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  navLabel: {
    fontSize: 11,
    color: '#111',
    marginTop: 3,
    fontWeight: '800',
    textAlign: 'center',
  },
  navLabelSelected: {
    color: '#4c41ff',
  },
  unsupportedComponent: {
    padding: 16,
    backgroundColor: '#f8d7da',
    marginHorizontal: 16,
    borderRadius: 16,
  },
});

function safeText(value: unknown) {
  return String(value ?? '');
}

function isSelected(item: any, selected: unknown) {
  return item.id === selected || item.label === selected || item.selected === true;
}

export const componentRegistry: Record<string, ComponentRegistryEntry> = {
  AppStatusHeader: {
    name: 'AppStatusHeader',
    description: 'Top status header with location and profile.',
    props: ['location', 'profileIcon'],
    render: component => (
      <View key={component.id} style={styles.statusHeader}>
        <View style={styles.headerLeft}>
          <View style={styles.headerLocationIcon}>
            <Text style={styles.headerLocationPin}>•</Text>
          </View>
          <View style={styles.headerLeft}>
            <Text style={styles.headerLocationText}>{safeText(component.props?.location)}</Text>
            <Text style={styles.headerChevron}>⌄</Text>
          </View>
        </View>
        <View style={styles.headerProfile}>
          <Text style={styles.profileInitial}>♡</Text>
        </View>
      </View>
    ),
  },
  SearchHeader: {
    name: 'SearchHeader',
    description: 'Search input prompt used to start a search flow.',
    props: ['placeholder', 'icon'],
    render: (component, options) => {
      const collapsed = options?.collapsed;
      return (
        <View key={component.id} style={[styles.searchHeader, collapsed && styles.collapsedSearchHeader]}>
          <TouchableOpacity style={[styles.searchCard, collapsed && styles.searchCardCollapsed]} activeOpacity={0.8}>
            {!collapsed ? (
              <View style={styles.searchIconBubble}>
                <Text style={styles.searchIconText}>⌕</Text>
              </View>
            ) : null}
            <Text
              style={[styles.searchText, collapsed && styles.searchTextCollapsed]}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {safeText(component.props?.placeholder)}
            </Text>
          </TouchableOpacity>
        </View>
      );
    },
  },
  ChipBar: {
    name: 'ChipBar',
    description: 'Scrollable chip rail for category selection.',
    props: ['selected', 'chips', 'collapseOnScroll', 'collapsedText'],
    render: (component, options) => {
      const chips = Array.isArray(component.props?.chips) ? component.props.chips : [];
      const collapsedText = String(component.props?.collapsedText ?? '');
      if (options?.collapsed) {
        return (
          <ScrollView
            key={component.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.collapsedChipBar}
            contentContainerStyle={styles.collapsedChipContent}
          >
            {chips.map((chip: any) => (
              <View key={chip.id} style={styles.collapsedChipItem}>
                <Text style={styles.collapsedChipLabel} numberOfLines={1} ellipsizeMode="tail">
                  {safeText(chip.label)}
                </Text>
              </View>
            ))}
          </ScrollView>
        );
      }

      return (
        <ScrollView
          key={component.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.chipBar}
          contentContainerStyle={styles.chipBarContent}>
          {chips.map((chip: any) => {
            const selected = isSelected(chip, component.props?.selected);
            return (
              <View key={chip.id} style={styles.chip}>
                <View style={[styles.chipIcon, selected && styles.chipIconSelected]}>
                  {chip.icon ? (
                    <Image
                      source={IMAGE_MAP[chip.icon] ?? IMAGE_MAP.all}
                      style={[styles.chipImage, selected && styles.chipImageSelected]}
                    />
                  ) : null}
                </View>
                <Text style={[styles.chipLabel, selected && styles.chipLabelSelected]}>{chip.label}</Text>
              </View>
            );
          })}
        </ScrollView>
      );
    },
  },
  SectionHeader: {
    name: 'SectionHeader',
    description: 'Section heading with optional badge.',
    props: ['title', 'badge'],
    render: component => (
      <View key={component.id} style={styles.sectionHeaderRow}>
        <Text style={styles.sectionHeaderTitle}>{safeText(component.props?.title)}</Text>
        {component.props?.badge ? (
          <View style={styles.sectionHeaderBadge}>
            <Text style={styles.sectionHeaderBadgeText}>{safeText(component.props?.badge)}</Text>
          </View>
        ) : null}
      </View>
    ),
  },
  FeaturedCardRail: {
    name: 'FeaturedCardRail',
    description: 'Horizontal rail of feature cards.',
    props: ['cards'],
    render: component => (
      <ScrollView
        key={component.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.featuredCardRail}
        contentContainerStyle={styles.featuredCardRailContent}>
        {Array.isArray(component.props?.cards)
          ? component.props.cards.map((card: any) => (
              <View key={card.id} >
               
                {card.image ? (
                  <ImageBackground source={IMAGE_MAP[card.image] ?? IMAGE_MAP.all} style={[styles.featuredCard]}>
                     <Text style={styles.featuredCardTitle}>{safeText(card.title)}</Text>
                    </ImageBackground>
                ) : null}
              </View>
            ))
          : null}
      </ScrollView>
    ),
  },
  IconTileRail: {
    name: 'IconTileRail',
    description: 'Horizontal rail of large loan icons.',
    props: ['title', 'tiles'],
    render: component => (
      <View key={component.id} style={styles.section}>
        {component.props?.title ? <Text style={styles.sectionTitle}>{safeText(component.props?.title)}</Text> : null}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.iconTileRail}
          contentContainerStyle={styles.iconTileRailContent}>
          {Array.isArray(component.props?.tiles)
            ? component.props.tiles.map((tile: any) => (
                <View key={tile.id} style={styles.iconTile}>
                  <View>
                    {tile.image ? (
                      <Image source={IMAGE_MAP[tile.image] ?? IMAGE_MAP.all} style={styles.iconTileImage} />
                    ) : null}
                  </View>
                  <Text style={styles.iconTileLabel}>{safeText(tile.label)}</Text>
                </View>
              ))
            : null}
        </ScrollView>
      </View>
    ),
  },
  ServiceTileGrid: {
    name: 'ServiceTileGrid',
    description: 'Grid of car check service tiles.',
    props: ['title', 'tiles', 'layout', 'columns', 'scrollable'],
    render: component => {
      const tiles = Array.isArray(component.props?.tiles) ? component.props.tiles : [];
      const isGrid = component.props?.layout === 'grid' || component.props?.scrollable === false;
      const columns = Math.max(1, Number(component.props?.columns ?? 2));
      const tileWidth = Math.round((SCREEN_WIDTH - HORIZONTAL_PADDING * 2 - 14 * (columns - 1)) / columns);

      return (
        <View key={component.id} style={styles.section}>
          <Text style={styles.sectionTitle}>{safeText(component.props?.title)}</Text>
          {isGrid ? (
            <View style={styles.gridRow}>
              {tiles.map((tile: any) => (
                <View key={tile.id} style={[styles.serviceTile, {width: tileWidth, marginBottom: 14}]}> 
                  {tile.image ? (
                    <ImageBackground source={IMAGE_MAP[tile.image] ?? IMAGE_MAP.all} style={styles.serviceTileBackground}>
                      <Text style={styles.serviceLabel} numberOfLines={1} ellipsizeMode="tail">
                        {safeText(tile.label)}
                      </Text>
                    </ImageBackground>
                  ) : null}
                </View>
              ))}
            </View>
          ) : (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.gridRow}
              contentContainerStyle={styles.gridRowContent}>
              {tiles.map((tile: any) => (
                <View key={tile.id}>
                  {tile.image ? (
                    <ImageBackground source={IMAGE_MAP[tile.image] ?? IMAGE_MAP.all} style={styles.serviceTile}>
                      <Text style={styles.serviceLabel}>{safeText(tile.label)}</Text>
                    </ImageBackground>
                  ) : null}
                </View>
              ))}
            </ScrollView>
          )}
        </View>
      );
    },
  },
  BottomNavigationBar: {
    name: 'BottomNavigationBar',
    description: 'Fixed bottom navigation bar with tabs.',
    props: ['items'],
    render: component => (
      <View key={component.id} style={styles.bottomNav}>
        {Array.isArray(component.props?.items)
          ? component.props.items.map((item: any) => {
              const selected = isSelected(item, undefined);
              return (
                <View key={item.id} style={[styles.navItem, selected && styles.navItemSelected]}>
                  {item.icon ? (
                    <Image source={IMAGE_MAP[item.icon] ?? IMAGE_MAP.all} style={styles.navIconImage} />
                  ) : null}
                  <Text style={[styles.navLabel, selected && styles.navLabelSelected]}>{safeText(item.label)}</Text>
                </View>
              );
            })
          : null}
      </View>
    ),
  },
};

export const componentTypes = Object.keys(componentRegistry);

export function renderFromRegistry(component: SDUIComponentNode, options?: {collapsed?: boolean}) {
  const entry = componentRegistry[component.type];

  if (!entry) {
    console.warn(`[SDUI] Unknown component type: ${component.type}`);
    return (
      <View key={component.id} style={styles.unsupportedComponent}>
        <Text>Unsupported component: {component.type}</Text>
      </View>
    );
  }

  return entry.render(component, options);
}
