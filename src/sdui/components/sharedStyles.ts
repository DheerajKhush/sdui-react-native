import {Dimensions, StatusBar, StyleSheet} from 'react-native';

const PURPLE = '#402cd3';
const TEXT = '#111827';
const SCREEN_WIDTH = Dimensions.get('window').width;
const HORIZONTAL_PADDING = Math.max(16, Math.round(SCREEN_WIDTH * 0.04));
const FEATURE_CARD_WIDTH = Math.round((SCREEN_WIDTH - HORIZONTAL_PADDING * 2 - 18) / 3);
const SERVICE_CARD_WIDTH = Math.round((SCREEN_WIDTH - HORIZONTAL_PADDING * 2  ) / 3);
const BANNER_WIDTH = Math.round(SCREEN_WIDTH - HORIZONTAL_PADDING );
export const styles = StyleSheet.create({
  section: {
    marginBottom: 22,
  },
  statusHeader: {
    backgroundColor: PURPLE,
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingTop: (StatusBar.currentHeight ?? 0) + 12,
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
    height: 40,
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
    fontSize: 16,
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
    flexDirection: 'column',
  },
  chipIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    marginRight: 8,
  },
//   chipIconSelected: {
//     width: 64,
//     height: 64,
//     borderRadius: 32,
//    // backgroundColor: '#fff',
//   },
  chipImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'transparent',
    resizeMode: 'cover',
  },
  chipImageSelected: {
    width: 42,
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
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: HORIZONTAL_PADDING,
    marginTop: 12,
    marginBottom: 12,
  },
  sectionHeaderTitle: {
    fontSize: 18,
    lineHeight: 28,
    fontWeight: '600',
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
    marginRight: 14,
    borderRadius: 14,
    justifyContent: 'flex-start',
    padding: 10,
    overflow: 'hidden',
  },
  featuredCardTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '500',
  },
  promoBanner: {
    width: BANNER_WIDTH,
    minHeight: BANNER_WIDTH * 0.44,
    borderRadius: 20,
    marginBottom: 22,
    alignSelf: 'center',
    overflow: 'hidden',
  },
  promoBannerImage: {
    resizeMode: 'contain',
    width: '100%',
    height: '100%',
  },
  carouselContainer: {
    width: SCREEN_WIDTH,
    alignItems: 'center',
    marginBottom: 22,
  },
  carouselContent: {
    alignItems: 'center',
  },
  carouselItemWrapper: {
    marginHorizontal: 10,
  },
  carouselItem: {
    width: '100%',
    height: Math.round(SCREEN_WIDTH * 0.46),
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: '#f7f7ff',
  },
  carouselImage: {
    resizeMode: 'contain',
    borderRadius: 22,
  },
  carouselDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
  },
  carouselDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(0,0,0,0.18)',
    marginHorizontal: 4,
  },
  carouselDotActive: {
    backgroundColor: '#402cd3',
  },
  sectionTitle: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '600',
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
    width: Math.round(SCREEN_WIDTH * 0.26),
    alignItems: 'center',
    marginRight: 10,
  },
  iconTileImage: {
    width: Math.round(SCREEN_WIDTH * 0.26),
    height: Math.round(SCREEN_WIDTH * 0.25),
    resizeMode: 'contain',
  },
  iconTileLabel: {
    marginTop: 6,
    fontSize: 13,
    lineHeight: 16,
    fontWeight: '600',
    color: TEXT,
    textAlign: 'center',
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
    borderRadius: 14,
    paddingVertical: 5,
    marginRight: 5,
    marginBottom: 10
  },
  serviceTileBackground: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
    resizeMode: 'contain',
  },
  serviceLabel: {
    fontSize: 13,
    lineHeight: 16,
    fontWeight: '600',
    color: TEXT,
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
