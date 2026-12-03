function history(title: string, start: string, samples: [number, number][]) {
  return {
    title,
    results: samples.map(([seconds, numberOfUsers]) => ({
      datetime: new Date(Date.parse(start) + seconds * 1000).toISOString(),
      metrics: { numberOfUsers }
    }))
  };
}

export const unevenUserHistory = {
  compares: [
    history('Short run', '2025-01-01T00:00:00Z', [
      [0, 1],
      [10, 2]
    ]),
    history('Long run', '2025-01-03T00:00:00Z', [
      [0, 4],
      [5, 6],
      [15, 7],
      [20, 8]
    ])
  ]
};
