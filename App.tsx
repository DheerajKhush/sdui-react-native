import React from 'react';
import { StatusBar, StyleSheet, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { renderComponent, renderScreen } from './src/sdui/renderer';
import type { SDUIScreenPayload } from './src/sdui/schema/types';
import homeData from './src/mock-server/home.json';

const homePage = homeData as SDUIScreenPayload;

export default function App() {
  const [isHeaderCollapsed, setIsHeaderCollapsed] = React.useState(false);
  const sections = homePage.screen?.sections ?? [];
  const bottomNav = sections.find(
    section => section.type === 'BottomNavigationBar',
  );
  const searchHeader = sections.find(section => section.type === 'SearchHeader');
  const categoryChipBar = sections.find(section => section.id === 'categoryChipBar');
  const scrollSections = sections.filter(
    section => section.type !== 'BottomNavigationBar',
  );
  const collapseEnabled = categoryChipBar?.props?.collapseOnScroll !== false;

  const handleScroll = React.useCallback((event: any) => {
    const nextCollapsed = event.nativeEvent.contentOffset.y > 96;
    setIsHeaderCollapsed(current =>
      current === nextCollapsed ? current : nextCollapsed,
    );
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="#402cd3"
      />
      <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
        >
          {homePage.screen ? (
            renderScreen({ ...homePage.screen, sections: scrollSections })
          ) : (
            <Text>Failed to load home screen</Text>
          )}
        </ScrollView>
        {isHeaderCollapsed && collapseEnabled ? (
          <View style={styles.collapsedHeaderOverlay}>
            {searchHeader ? renderComponent(searchHeader, { collapsed: true }) : null}
            {categoryChipBar ? renderComponent(categoryChipBar, { collapsed: true }) : null}
          </View>
        ) : null}
        {bottomNav ? (
          <View style={styles.bottomNavOverlay}>
            {renderComponent(bottomNav)}
          </View>
        ) : null}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#fff',
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    paddingTop: 0,
    paddingBottom: 116,
  },
  bottomNavOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 18,
  },
  collapsedHeaderOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    elevation: 10,
  },
});
