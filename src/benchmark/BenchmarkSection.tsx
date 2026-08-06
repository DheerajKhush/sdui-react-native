import React from 'react';
import {LayoutChangeEvent, View} from 'react-native';
import {useBenchmark} from './BenchmarkProvider';

export function BenchmarkSection({
  sectionId,
  children,
}: {
  sectionId: string;
  children: React.ReactNode;
}) {
  const {recordSectionLayout} = useBenchmark();
  const hasReportedLayout = React.useRef(false);

  const handleLayout = React.useCallback(
    (event: LayoutChangeEvent) => {
      if (hasReportedLayout.current) {
        return;
      }

      hasReportedLayout.current = true;
      const {y, height} = event.nativeEvent.layout;
      recordSectionLayout(sectionId, y, height);
    },
    [recordSectionLayout, sectionId],
  );

  return (
    <View collapsable={false} onLayout={handleLayout}>
      {children}
    </View>
  );
}
