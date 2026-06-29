export const MODEL_REGISTRY = [
  {
    id: 'model-1', name: 'Ascend-Alpha v3.2', pillar: 'Signals', version: 'v3.2', status: 'active',
    description: 'Scores incoming alt-data signals (satellite, card spend, web scrape) for acceptance into the live feed.',
    metrics: [
      { label: 'Accuracy', value: '94%', alert: false },
      { label: 'Avg. Confidence', value: '82%', alert: false },
      { label: 'Auto-Resolved', value: '71%', alert: false },
      { label: 'Override Rate', value: '3.1%', alert: false },
    ],
    training: { dataset: 'Alt-data signals, Jan 2024–May 2026', samples: '1.4M events', lastTrained: '28 May 2026', nextReview: '28 Aug 2026' },
    bias: { status: 'passed', genderBias: 'No significant disparity detected', geographicBias: 'No significant disparity detected', lastChecked: '28 May 2026' },
    capabilities: ['Signal scoring', 'Confidence calibration', 'Anomaly flagging'],
  },
  {
    id: 'model-2', name: 'Ascend-Alpha v3.1', pillar: 'Research', version: 'v3.1', status: 'active',
    description: 'Flags research notes and earnings-call transcripts for material risk and covenant breaches.',
    metrics: [
      { label: 'Accuracy', value: '89%', alert: false },
      { label: 'Avg. Confidence', value: '77%', alert: false },
      { label: 'Auto-Resolved', value: '54%', alert: false },
      { label: 'Override Rate', value: '6.4%', alert: true },
    ],
    training: { dataset: 'Broker reports + earnings transcripts, Jan 2024–Apr 2026', samples: '820K documents', lastTrained: '14 Apr 2026', nextReview: '14 Jul 2026' },
    bias: { status: 'in_review', genderBias: 'No significant disparity detected', geographicBias: 'Emerging-market coverage under review', lastChecked: '14 Apr 2026' },
    capabilities: ['Risk flagging', 'Covenant monitoring', 'Sentiment extraction'],
  },
  {
    id: 'model-3', name: 'Ascend-Alpha v3.0', pillar: 'Portfolio', version: 'v3.0', status: 'deprecated',
    description: 'Proposes portfolio weight adjustments and new-position entries based on regime classification.',
    metrics: [
      { label: 'Accuracy', value: '86%', alert: false },
      { label: 'Avg. Confidence', value: '74%', alert: false },
      { label: 'Auto-Resolved', value: '38%', alert: false },
      { label: 'Override Rate', value: '11.2%', alert: true },
    ],
    training: { dataset: 'Portfolio actions + regime labels, Jun 2023–Dec 2025', samples: '410K decisions', lastTrained: '02 Jan 2026', nextReview: 'Superseded by v3.2' },
    bias: { status: 'failed', genderBias: 'Not applicable', geographicBias: 'Overweight bias toward large-cap NSE names detected', lastChecked: '02 Jan 2026' },
    capabilities: ['Weight proposal', 'Regime classification'],
  },
]
