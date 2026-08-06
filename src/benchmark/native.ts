import {NativeModules} from 'react-native';

export type BenchmarkVariant = 'sdui' | 'static';

export interface BenchmarkStartupInfo {
  processStartUptimeMs: number;
  activityCreateUptimeMs: number;
  moduleLoadUptimeMs: number;
  initialBenchmarkVariant: BenchmarkVariant;
  platformSupportsUptime: boolean;
}

interface BenchmarkNativeModuleShape {
  processStartUptimeMs?: number;
  activityCreateUptimeMs?: number;
  moduleLoadUptimeMs?: number;
  initialBenchmarkVariant?: string;
  platformSupportsUptime?: boolean;
  logBenchmarkEvent?: (name: string, payload: string) => void;
}

const benchmarkNativeModule = NativeModules.RNBenchmark as
  | BenchmarkNativeModuleShape
  | undefined;

function asNumber(value: unknown) {
  return typeof value === 'number' && Number.isFinite(value) ? value : 0;
}

export function resolveBenchmarkVariant(value: unknown): BenchmarkVariant {
  return value === 'static' ? 'static' : 'sdui';
}

export function getBenchmarkStartupInfo(): BenchmarkStartupInfo {
  return {
    processStartUptimeMs: asNumber(benchmarkNativeModule?.processStartUptimeMs),
    activityCreateUptimeMs: asNumber(benchmarkNativeModule?.activityCreateUptimeMs),
    moduleLoadUptimeMs: asNumber(benchmarkNativeModule?.moduleLoadUptimeMs),
    initialBenchmarkVariant: resolveBenchmarkVariant(
      benchmarkNativeModule?.initialBenchmarkVariant,
    ),
    platformSupportsUptime: benchmarkNativeModule?.platformSupportsUptime === true,
  };
}

export function logBenchmarkEvent(name: string, payload: Record<string, unknown>) {
  const serializedPayload = JSON.stringify(payload);

  if (benchmarkNativeModule?.logBenchmarkEvent) {
    benchmarkNativeModule.logBenchmarkEvent(name, serializedPayload);
    return;
  }

  console.info(`[RNBenchmark] ${name} ${serializedPayload}`);
}
