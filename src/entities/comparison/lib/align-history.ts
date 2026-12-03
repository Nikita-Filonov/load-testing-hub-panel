import type { CompareResultsHistory } from '../types/compare-results-history';

export function alignHistory<Metrics>(histories: CompareResultsHistory<Metrics>[]) {
  const offsets = new Set<number>();
  let referenceStart: number | undefined;
  const series = histories.map(({ title, results }) => {
    const points = results.map(({ datetime, metrics }) => ({ time: Date.parse(datetime), metrics }));
    const start = points.reduce((min, point) => Math.min(min, point.time), Infinity);
    if (points.length) referenceStart ??= start;
    const samples = new Map<number, Metrics>();
    for (const { time, metrics } of points) {
      const elapsed = time - start;
      offsets.add(elapsed);
      samples.set(elapsed, metrics);
    }
    return { title, samples };
  });

  // Keep the reference run's clock on the axis while comparing elapsed time across runs.
  const timeline = Array.from(offsets)
    .sort((a, b) => a - b)
    .map((elapsed) => ({
      elapsed,
      datetime: new Date(referenceStart! + elapsed).toISOString()
    }));
  return { timeline, series };
}
