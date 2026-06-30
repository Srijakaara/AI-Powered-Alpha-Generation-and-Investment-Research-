export const INTEGRATIONS = [
  {
    id: 'int-1', name: 'Satellite Imagery Feed', abbr: 'Satellite', category: 'Alt-Data', status: 'healthy',
    chipColor: 'text-indigo-700 bg-indigo-50 border-indigo-200',
    description: 'Tank-farm and plant-density imagery ingestion from the satellite data vendor.',
    latencyMs: 320, uptimePct: 99.8, lastSync: '2m ago', endpoint: 'https://ingest.ascend.internal/v2/satellite',
    alert: null,
  },
  {
    id: 'int-2', name: 'Card Spend Aggregator', abbr: 'Card Spend', category: 'Alt-Data', status: 'healthy',
    chipColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    description: 'Anonymized merchant-category card-spend feed used for consumption signals.',
    latencyMs: 410, uptimePct: 99.6, lastSync: '4m ago', endpoint: 'https://ingest.ascend.internal/v2/card-spend',
    alert: null,
  },
  {
    id: 'int-3', name: 'Web Scrape Cluster', abbr: 'Web Scrape', category: 'Alt-Data', status: 'degraded',
    chipColor: 'text-violet-700 bg-violet-50 border-violet-200',
    description: 'App-store reviews and sentiment scraping across tracked tickers.',
    latencyMs: 1840, uptimePct: 96.2, lastSync: '18m ago', endpoint: 'https://ingest.ascend.internal/v2/web-scrape',
    alert: 'Elevated latency on 3 of 12 scrape workers — investigating rate-limit backoff.',
  },
  {
    id: 'int-4', name: 'Broker Research Sync', abbr: 'Broker Research', category: 'Research', status: 'healthy',
    chipColor: 'text-amber-700 bg-amber-50 border-amber-200',
    description: 'Sell-side broker report ingestion and earnings-call transcript pipeline.',
    latencyMs: 540, uptimePct: 99.4, lastSync: '6m ago', endpoint: 'https://ingest.ascend.internal/v2/broker-sync',
    alert: null,
  },
  {
    id: 'int-5', name: 'Order Management System', abbr: 'OMS', category: 'Portfolio', status: 'down',
    chipColor: 'text-slate-600 bg-slate-100 border-slate-200',
    description: 'OMS connection used to stage and route portfolio rebalancing instructions.',
    latencyMs: 0, uptimePct: 91.0, lastSync: '52m ago', endpoint: 'https://oms.ascend.internal/v1/orders',
    alert: 'Connection dropped at 11:42 — retry backoff in progress, no orders staged since.',
  },
  {
    id: 'int-6', name: 'Decision Memory Store', abbr: 'Memory Store', category: 'Memory', status: 'healthy',
    chipColor: 'text-cyan-700 bg-cyan-50 border-cyan-200',
    description: 'Append-only store for prior decisions and outcome replay used for reuse scoring.',
    latencyMs: 180, uptimePct: 99.9, lastSync: '1m ago', endpoint: 'https://memory.ascend.internal/v1/decisions',
    alert: null,
  },
]
