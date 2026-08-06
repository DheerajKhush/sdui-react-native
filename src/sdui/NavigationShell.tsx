import React from 'react';
import {View, Text, ScrollView, TouchableOpacity, StyleSheet} from 'react-native';
import {useSDUIActionContext} from './actions';
import ScreenHost from './ScreenHost';
import {renderComponent} from './renderer';
import homeData from '../mock-server/home.json';

type Props = {
  ScreenHostComponent?: React.ComponentType;
};

const homeSections = (homeData as any).screen?.sections ?? [];
const searchHeader = homeSections.find((s: any) => s.type === 'SearchHeader');
const categoryChipBar = homeSections.find((s: any) => s.id === 'categoryChipBar');
const bottomNav = homeSections.find((s: any) => s.type === 'BottomNavigationBar');

export function NavigationShell({ScreenHostComponent = ScreenHost}: Props = {}) {
  const {navigationState, dispatchAction} = useSDUIActionContext();
  const isHome = navigationState.screenId === 'home';
  const [isHeaderCollapsed, setIsHeaderCollapsed] = React.useState(false);

  React.useEffect(() => {
    setIsHeaderCollapsed(false);
  }, [navigationState.screenId]);

  const handleScroll = React.useCallback((event: any) => {
    const nextCollapsed = event.nativeEvent.contentOffset.y > 96;
    setIsHeaderCollapsed(prev => (prev === nextCollapsed ? prev : nextCollapsed));
  }, []);

  const goHome = () => {
    dispatchAction({type: 'navigate', target: {screenId: 'home'}});
  };

  const screenTitle = navigationState.screenId
    .replace(/_/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase());

  return (
    <View style={styles.shell}>
      {!isHome && (
        <View style={styles.destHeader}>
          <TouchableOpacity onPress={goHome} style={styles.backButton} activeOpacity={0.7}>
            <Text style={styles.backIcon}>‹</Text>
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>
          <Text style={styles.destTitle} numberOfLines={1}>
            {screenTitle}
          </Text>
          {/* spacer to center title */}
          <View style={styles.backButton} />
        </View>
      )}

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.contentContainer,
          !isHome && styles.destContentContainer,
        ]}
        showsVerticalScrollIndicator={false}
        onScroll={isHome ? handleScroll : undefined}
        scrollEventThrottle={16}>
        <ScreenHostComponent />
      </ScrollView>

      {isHome && isHeaderCollapsed && categoryChipBar?.props?.collapseOnScroll !== false && (
        <View style={styles.collapsedHeaderOverlay}>
          {searchHeader ? renderComponent(searchHeader, {collapsed: true}) : null}
          {categoryChipBar ? renderComponent(categoryChipBar, {collapsed: true}) : null}
        </View>
      )}

      {bottomNav && (
        <View style={styles.bottomNavOverlay}>
          {renderComponent(bottomNav)}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    flex: 1,
  },
  destHeader: {
    backgroundColor: '#402cd3',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 14,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 64,
    paddingVertical: 4,
    paddingRight: 8,
  },
  backIcon: {
    color: '#fff',
    fontSize: 28,
    lineHeight: 28,
    marginRight: 2,
    fontWeight: '300',
  },
  backText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '500',
  },
  destTitle: {
    flex: 1,
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    paddingBottom: 116,
  },
  destContentContainer: {
    paddingTop: 24,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 400,
  },
  collapsedHeaderOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    elevation: 10,
  },
  bottomNavOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 18,
  },
});
