import React, {createContext, useContext, useMemo, useRef} from 'react';
import {InteractionManager} from 'react-native';
import type {BenchmarkVariant} from './native';
import {getBenchmarkStartupInfo, logBenchmarkEvent} from './native';

interface BenchmarkContextValue {
  variant: BenchmarkVariant;
  registerExpectedSections: (sectionIds: string[]) => void;
  recordViewportHeight: (height: number) => void;
  recordSectionLayout: (sectionId: string, y: number, height: number) => void;
  scheduleInteractiveReady: () => void;
  markSduiPayloadLoadStart: () => void;
  markSduiPayloadLoadEnd: () => void;
  markSduiParseStart: () => void;
  markSduiParseEnd: () => void;
  measureSduiViewBuild: <T>(build: () => T) => T;
  startScrollSession: () => void;
  noteMomentumScrollBegin: () => void;
  noteScrollEndDrag: () => void;
  finishScrollSession: (reason: 'momentum-end' | 'drag-end') => void;
  recordScrollOffset: (offsetY: number) => void;
}

interface SectionMetric {
  y: number;
  height: number;
  renderAtMs: number;
}

interface ScrollSession {
  startMs: number;
  lastFrameMs: number | null;
  frameCount: number;
  totalFrameMs: number;
  worstFrameMs: number;
  approxDroppedFrames: number;
  maxOffsetY: number;
  hadMomentum: boolean;
  rafId: number | null;
  dragEndTimeoutId: ReturnType<typeof setTimeout> | null;
}

interface MutableBenchmarkState {
  expectedSections: string[];
  sections: Map<string, SectionMetric>;
  viewportHeight: number;
  ttrMs: number | null;
  ttiMs: number | null;
  fullRenderMs: number | null;
  interactiveScheduled: boolean;
  startupLogged: boolean;
  scrollSession: ScrollSession | null;
  sdui: {
    payloadLoadStartMs: number | null;
    payloadLoadEndMs: number | null;
    parseStartMs: number | null;
    parseEndMs: number | null;
    viewBuildMs: number | null;
  };
}

const BenchmarkContext = createContext<BenchmarkContextValue | undefined>(
  undefined,
);

function getHighResTimeMs() {
  if (
    typeof globalThis.performance === 'object' &&
    typeof globalThis.performance.now === 'function'
  ) {
    return globalThis.performance.now();
  }

  return Date.now();
}

function roundToTwo(value: number) {
  return Math.round(value * 100) / 100;
}

export function BenchmarkProvider({
  variant,
  children,
}: {
  variant: BenchmarkVariant;
  children: React.ReactNode;
}) {
  const startupInfo = useMemo(() => getBenchmarkStartupInfo(), []);
  const monotonicOffsetMs = useMemo(() => {
    if (
      startupInfo.platformSupportsUptime &&
      startupInfo.moduleLoadUptimeMs > 0
    ) {
      return startupInfo.moduleLoadUptimeMs - getHighResTimeMs();
    }

    return 0;
  }, [startupInfo.moduleLoadUptimeMs, startupInfo.platformSupportsUptime]);
  const launchStartMs =
    startupInfo.processStartUptimeMs ||
    startupInfo.activityCreateUptimeMs ||
    startupInfo.moduleLoadUptimeMs ||
    0;
  const stateRef = useRef<MutableBenchmarkState>({
    expectedSections: [],
    sections: new Map(),
    viewportHeight: 0,
    ttrMs: null,
    ttiMs: null,
    fullRenderMs: null,
    interactiveScheduled: false,
    startupLogged: false,
    scrollSession: null,
    sdui: {
      payloadLoadStartMs: null,
      payloadLoadEndMs: null,
      parseStartMs: null,
      parseEndMs: null,
      viewBuildMs: null,
    },
  });

  const toCommonClockMs = React.useCallback(
    (timeMs: number) =>
      startupInfo.platformSupportsUptime ? monotonicOffsetMs + timeMs : timeMs,
    [monotonicOffsetMs, startupInfo.platformSupportsUptime],
  );

  const nowMs = React.useCallback(
    () => toCommonClockMs(getHighResTimeMs()),
    [toCommonClockMs],
  );

  const sinceLaunchMs = React.useCallback(
    (timeMs: number) => roundToTwo(timeMs - launchStartMs),
    [launchStartMs],
  );

  const maybeLogStartupResult = React.useCallback(() => {
    const state = stateRef.current;

    if (state.startupLogged) {
      return;
    }

    if (state.ttrMs === null || state.ttiMs === null || state.fullRenderMs === null) {
      return;
    }

    if (
      variant === 'sdui' &&
      (state.sdui.payloadLoadStartMs === null ||
        state.sdui.payloadLoadEndMs === null ||
        state.sdui.parseStartMs === null ||
        state.sdui.parseEndMs === null ||
        state.sdui.viewBuildMs === null)
    ) {
      return;
    }

    const renderedSections = state.expectedSections
      .map(sectionId => {
        const section = state.sections.get(sectionId);
        if (!section) {
          return null;
        }

        return {
          sectionId,
          y: roundToTwo(section.y),
          height: roundToTwo(section.height),
          renderMs: sinceLaunchMs(section.renderAtMs),
        };
      })
      .filter(Boolean);
    const payload: Record<string, unknown> = {
      kind: 'startup',
      variant,
      processToActivityCreateMs:
        startupInfo.activityCreateUptimeMs > 0
          ? sinceLaunchMs(startupInfo.activityCreateUptimeMs)
          : null,
      ttrMs: state.ttrMs,
      ttiMs: state.ttiMs,
      fullRenderMs: state.fullRenderMs,
      viewportHeightPx: roundToTwo(state.viewportHeight),
      renderedSectionCount: state.expectedSections.length,
      renderedSections,
    };

    if (variant === 'sdui') {
      payload.sduiBreakdown = {
        schemaLoadMs: roundToTwo(
          state.sdui.payloadLoadEndMs! - state.sdui.payloadLoadStartMs!,
        ),
        jsonParseMs: roundToTwo(
          state.sdui.parseEndMs! - state.sdui.parseStartMs!,
        ),
        viewBuildMs: state.sdui.viewBuildMs,
      };
    }

    logBenchmarkEvent('startup_complete', payload);
    state.startupLogged = true;
  }, [sinceLaunchMs, startupInfo.activityCreateUptimeMs, variant]);

  const maybeFinalizeStartupMetrics = React.useCallback(() => {
    const state = stateRef.current;

    if (state.expectedSections.length > 0 && state.fullRenderMs === null) {
      const allRendered = state.expectedSections.every(sectionId =>
        state.sections.has(sectionId),
      );

      if (allRendered) {
        state.fullRenderMs = roundToTwo(
          Math.max(
            ...state.expectedSections.map(
              sectionId => state.sections.get(sectionId)!.renderAtMs,
            ),
          ) - launchStartMs,
        );
      }
    }

    if (
      state.viewportHeight > 0 &&
      state.expectedSections.length > 0 &&
      state.ttrMs === null
    ) {
      let highestVisibleIndex = -1;

      state.expectedSections.forEach((sectionId, index) => {
        const section = state.sections.get(sectionId);
        if (!section) {
          return;
        }

        const isVisibleAboveFold =
          section.y < state.viewportHeight && section.y + section.height > 0;

        if (isVisibleAboveFold) {
          highestVisibleIndex = index;
        }
      });

      if (highestVisibleIndex >= 0) {
        const requiredSectionIds = state.expectedSections.slice(
          0,
          highestVisibleIndex + 1,
        );
        const allRequiredSectionsRendered = requiredSectionIds.every(sectionId =>
          state.sections.has(sectionId),
        );

        if (allRequiredSectionsRendered) {
          const visibleSectionIds = requiredSectionIds.filter(sectionId => {
            const section = state.sections.get(sectionId)!;
            return (
              section.y < state.viewportHeight && section.y + section.height > 0
            );
          });

          if (visibleSectionIds.length > 0) {
            state.ttrMs = roundToTwo(
              Math.max(
                ...visibleSectionIds.map(
                  sectionId => state.sections.get(sectionId)!.renderAtMs,
                ),
              ) - launchStartMs,
            );
          }
        }
      }
    }

    maybeLogStartupResult();
  }, [launchStartMs, maybeLogStartupResult]);

  const finishScrollSession = React.useCallback(
    (reason: 'momentum-end' | 'drag-end') => {
      const state = stateRef.current;
      const scrollSession = state.scrollSession;

      if (!scrollSession) {
        return;
      }

      if (scrollSession.dragEndTimeoutId !== null) {
        clearTimeout(scrollSession.dragEndTimeoutId);
      }

      if (scrollSession.rafId !== null) {
        cancelAnimationFrame(scrollSession.rafId);
      }

      const endMs = nowMs();
      logBenchmarkEvent('scroll_complete', {
        kind: 'scroll',
        variant,
        durationMs: roundToTwo(endMs - scrollSession.startMs),
        jsApproxDroppedFrames: scrollSession.approxDroppedFrames,
        averageJsFrameMs:
          scrollSession.frameCount > 0
            ? roundToTwo(scrollSession.totalFrameMs / scrollSession.frameCount)
            : 0,
        worstJsFrameMs: roundToTwo(scrollSession.worstFrameMs),
        sampledJsFrameCount: scrollSession.frameCount,
        maxOffsetYPx: roundToTwo(scrollSession.maxOffsetY),
        completionReason: reason,
      });
      state.scrollSession = null;
    },
    [nowMs, variant],
  );

  const contextValue = useMemo<BenchmarkContextValue>(
    () => ({
      variant,
      registerExpectedSections: (sectionIds: string[]) => {
        const state = stateRef.current;
        const nextKey = sectionIds.join('|');
        const currentKey = state.expectedSections.join('|');

        if (nextKey === currentKey) {
          return;
        }

        state.expectedSections = [...sectionIds];
        maybeFinalizeStartupMetrics();
      },
      recordViewportHeight: (height: number) => {
        stateRef.current.viewportHeight = height;
        maybeFinalizeStartupMetrics();
      },
      recordSectionLayout: (sectionId: string, y: number, height: number) => {
        const state = stateRef.current;

        if (state.sections.has(sectionId)) {
          return;
        }

        state.sections.set(sectionId, {
          y,
          height,
          renderAtMs: nowMs(),
        });
        maybeFinalizeStartupMetrics();
      },
      scheduleInteractiveReady: () => {
        const state = stateRef.current;

        if (state.interactiveScheduled || state.ttiMs !== null) {
          return;
        }

        state.interactiveScheduled = true;
        InteractionManager.runAfterInteractions(() => {
          requestAnimationFrame(() => {
            const nextState = stateRef.current;
            nextState.interactiveScheduled = false;

            if (nextState.ttiMs === null) {
              nextState.ttiMs = sinceLaunchMs(nowMs());
              maybeLogStartupResult();
            }
          });
        });
      },
      markSduiPayloadLoadStart: () => {
        const state = stateRef.current;

        if (state.sdui.payloadLoadStartMs === null) {
          state.sdui.payloadLoadStartMs = nowMs();
        }
      },
      markSduiPayloadLoadEnd: () => {
        const state = stateRef.current;

        if (state.sdui.payloadLoadEndMs === null) {
          state.sdui.payloadLoadEndMs = nowMs();
        }
      },
      markSduiParseStart: () => {
        const state = stateRef.current;

        if (state.sdui.parseStartMs === null) {
          state.sdui.parseStartMs = nowMs();
        }
      },
      markSduiParseEnd: () => {
        const state = stateRef.current;

        if (state.sdui.parseEndMs === null) {
          state.sdui.parseEndMs = nowMs();
          maybeLogStartupResult();
        }
      },
      measureSduiViewBuild: <T,>(build: () => T) => {
        const startMs = nowMs();
        const result = build();
        const endMs = nowMs();
        const state = stateRef.current;

        if (state.sdui.viewBuildMs === null) {
          state.sdui.viewBuildMs = roundToTwo(endMs - startMs);
          maybeLogStartupResult();
        }

        return result;
      },
      startScrollSession: () => {
        const state = stateRef.current;

        if (state.scrollSession) {
          return;
        }

        const startMs = nowMs();
        const scrollSession: ScrollSession = {
          startMs,
          lastFrameMs: null,
          frameCount: 0,
          totalFrameMs: 0,
          worstFrameMs: 0,
          approxDroppedFrames: 0,
          maxOffsetY: 0,
          hadMomentum: false,
          rafId: null,
          dragEndTimeoutId: null,
        };

        const tick = (frameTimeMs: number) => {
          const activeScrollSession = stateRef.current.scrollSession;

          if (!activeScrollSession) {
            return;
          }

          const commonFrameTimeMs = toCommonClockMs(frameTimeMs);

          if (activeScrollSession.lastFrameMs !== null) {
            const frameDeltaMs =
              commonFrameTimeMs - activeScrollSession.lastFrameMs;

            activeScrollSession.frameCount += 1;
            activeScrollSession.totalFrameMs += frameDeltaMs;
            activeScrollSession.worstFrameMs = Math.max(
              activeScrollSession.worstFrameMs,
              frameDeltaMs,
            );
            activeScrollSession.approxDroppedFrames += Math.max(
              0,
              Math.round(frameDeltaMs / 16.67) - 1,
            );
          }

          activeScrollSession.lastFrameMs = commonFrameTimeMs;
          activeScrollSession.rafId = requestAnimationFrame(tick);
        };

        scrollSession.rafId = requestAnimationFrame(tick);
        state.scrollSession = scrollSession;
      },
      noteMomentumScrollBegin: () => {
        const scrollSession = stateRef.current.scrollSession;

        if (!scrollSession) {
          return;
        }

        scrollSession.hadMomentum = true;

        if (scrollSession.dragEndTimeoutId !== null) {
          clearTimeout(scrollSession.dragEndTimeoutId);
          scrollSession.dragEndTimeoutId = null;
        }
      },
      noteScrollEndDrag: () => {
        const scrollSession = stateRef.current.scrollSession;

        if (!scrollSession || scrollSession.dragEndTimeoutId !== null) {
          return;
        }

        scrollSession.dragEndTimeoutId = setTimeout(() => {
          const activeScrollSession = stateRef.current.scrollSession;

          if (activeScrollSession && !activeScrollSession.hadMomentum) {
            finishScrollSession('drag-end');
          }
        }, 80);
      },
      finishScrollSession,
      recordScrollOffset: (offsetY: number) => {
        const scrollSession = stateRef.current.scrollSession;

        if (!scrollSession) {
          return;
        }

        scrollSession.maxOffsetY = Math.max(scrollSession.maxOffsetY, offsetY);
      },
    }),
    [
      maybeFinalizeStartupMetrics,
      maybeLogStartupResult,
      finishScrollSession,
      nowMs,
      sinceLaunchMs,
      toCommonClockMs,
      variant,
    ],
  );

  return (
    <BenchmarkContext.Provider value={contextValue}>
      {children}
    </BenchmarkContext.Provider>
  );
}

export function useBenchmark() {
  const context = useContext(BenchmarkContext);

  if (!context) {
    throw new Error('useBenchmark must be used within a BenchmarkProvider');
  }

  return context;
}
