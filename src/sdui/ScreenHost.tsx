import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useBenchmark} from '../benchmark';
import {renderScreen} from './renderer';
import {useSDUIActionContext} from './actions';
import homeWithUnknownData from '../mock-server/home-with-unknown-component.json';
import detailData from '../mock-server/detail.json';
import {HOME_SCREEN_PAYLOAD} from '../mock-server/homePayload';

const SCREENS: Record<string, any> = {
  home_with_unknown: homeWithUnknownData.screen,
  detail: detailData.screen,
};

async function loadHomeScreen(
  onPayloadLoadStart: () => void,
  onPayloadLoadEnd: () => void,
  onParseStart: () => void,
  onParseEnd: () => void,
) {
  onPayloadLoadStart();
  const payload = await Promise.resolve(HOME_SCREEN_PAYLOAD);
  onPayloadLoadEnd();
  onParseStart();
  const parsedPayload = JSON.parse(payload);
  onParseEnd();
  return parsedPayload.screen;
}

function DestinationPlaceholder({screenId}: {screenId: string}) {
  const title = screenId.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  return (
    <View style={styles.placeholder}>
      <Text style={styles.placeholderIcon}>🚗</Text>
      <Text style={styles.placeholderTitle}>{title}</Text>
      <Text style={styles.placeholderSubtitle}>This section is coming soon</Text>
    </View>
  );
}

export function ScreenHost({
  onScreenResolved,
}: {
  onScreenResolved?: (screen: any | null) => void;
}) {
  const {navigationState} = useSDUIActionContext();
  const benchmark = useBenchmark();
  const screenId = navigationState?.screenId ?? 'home';
  const [screen, setScreen] = React.useState<any | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    let isMounted = true;

    const resolveScreen = async () => {
      const nextScreen =
        screenId === 'home'
          ? await loadHomeScreen(
              benchmark.markSduiPayloadLoadStart,
              benchmark.markSduiPayloadLoadEnd,
              benchmark.markSduiParseStart,
              benchmark.markSduiParseEnd,
            )
          : SCREENS[screenId];

      if (!isMounted) {
        return;
      }

      setScreen(nextScreen ?? null);
      setIsLoading(false);
      onScreenResolved?.(nextScreen ?? null);
    };

    setIsLoading(true);
    setScreen(null);
    onScreenResolved?.(null);
    resolveScreen();

    return () => {
      isMounted = false;
    };
  }, [
    benchmark,
    onScreenResolved,
    screenId,
  ]);

  React.useEffect(() => {
    if (screenId === 'home' && Array.isArray(screen?.sections)) {
      benchmark.registerExpectedSections(
        screen.sections.map((section: any) => section.id),
      );
    }
  }, [benchmark, screen, screenId]);

  if (isLoading) {
    return null;
  }

  if (screenId !== 'home' && !SCREENS[screenId]) {
    return <DestinationPlaceholder screenId={screenId} />;
  }

  if (screenId === 'home') {
    const renderedSections = {
      ...screen,
      sections: Array.isArray(screen.sections)
        ? screen.sections.filter((section: any) => section.type !== 'BottomNavigationBar')
        : [],
    };

    return <>{benchmark.measureSduiViewBuild(() => renderScreen(renderedSections))}</>;
  }

  return <>{renderScreen(screen)}</>;
}

const styles = StyleSheet.create({
  placeholder: {
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 32,
  },
  placeholderIcon: {
    fontSize: 56,
    marginBottom: 20,
  },
  placeholderTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 10,
  },
  placeholderSubtitle: {
    fontSize: 15,
    color: '#6b7280',
    textAlign: 'center',
  },
});

export default ScreenHost;
