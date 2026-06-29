// Single source of truth for status/badge color mapping across the app.
// indigo = primary/active, emerald = success/approved, amber = pending/caution,
// rose = rejected/critical, orange = escalated. Never inline ad-hoc colors.
export const STATUS_COLORS = {
  active: { text: 'text-indigo-600', bg: 'bg-indigo-50', dot: 'bg-indigo-500', fill: 'bg-indigo-500', heroColor: 'primary' },
  primary: { text: 'text-indigo-600', bg: 'bg-indigo-50', dot: 'bg-indigo-500', fill: 'bg-indigo-500', heroColor: 'primary' },
  approved: { text: 'text-emerald-600', bg: 'bg-emerald-50', dot: 'bg-emerald-500', fill: 'bg-emerald-500', heroColor: 'success' },
  success: { text: 'text-emerald-600', bg: 'bg-emerald-50', dot: 'bg-emerald-500', fill: 'bg-emerald-500', heroColor: 'success' },
  pending: { text: 'text-amber-600', bg: 'bg-amber-50', dot: 'bg-amber-500', fill: 'bg-amber-500', heroColor: 'warning' },
  caution: { text: 'text-amber-600', bg: 'bg-amber-50', dot: 'bg-amber-500', fill: 'bg-amber-500', heroColor: 'warning' },
  rejected: { text: 'text-rose-600', bg: 'bg-rose-50', dot: 'bg-rose-500', fill: 'bg-rose-500', heroColor: 'danger' },
  critical: { text: 'text-rose-600', bg: 'bg-rose-50', dot: 'bg-rose-500', fill: 'bg-rose-500', heroColor: 'danger' },
  escalated: { text: 'text-orange-600', bg: 'bg-orange-50', dot: 'bg-orange-500', fill: 'bg-orange-500', heroColor: 'default' },
  neutral: { text: 'text-zinc-500', bg: 'bg-zinc-100', dot: 'bg-zinc-400', fill: 'bg-zinc-300', heroColor: 'default' },
}

export function statusTone(status) {
  return STATUS_COLORS[status?.toLowerCase?.()] ?? STATUS_COLORS.neutral
}

// Centralized icon/value tint map for StatCard-style metrics. Reuse this
// everywhere a metric needs a semantic color — never inline a hex/tailwind
// color for a stat tile.
export const TINT = {
  indigo: { icon: 'text-indigo-600', bg: 'bg-indigo-50', fill: 'bg-indigo-500', hex: '#6366f1' },
  amber: { icon: 'text-amber-600', bg: 'bg-amber-50', fill: 'bg-amber-500', hex: '#f59e0b' },
  emerald: { icon: 'text-emerald-600', bg: 'bg-emerald-50', fill: 'bg-emerald-500', hex: '#10b981' },
  rose: { icon: 'text-rose-600', bg: 'bg-rose-50', fill: 'bg-rose-500', hex: '#f43f5e' },
  orange: { icon: 'text-orange-600', bg: 'bg-orange-50', fill: 'bg-orange-500', hex: '#f97316' },
}

export function tint(name) {
  return TINT[name] ?? TINT.indigo
}

// Status -> HeroUI Chip color for KPI cards (on_track / at_risk / off_track).
export const KPI_STATUS = {
  on_track: { color: 'success', label: 'On Track' },
  at_risk: { color: 'warning', label: 'At Risk' },
  off_track: { color: 'danger', label: 'Off Track' },
}

export function kpiStatus(status) {
  return KPI_STATUS[status] ?? KPI_STATUS.on_track
}

// Ordered palette for arbitrary proportional breakdowns (e.g. risk bands)
// where each row needs a distinct but related fill color.
export const SEQUENCE_PALETTE = ['#4338ca', '#6366f1', '#818cf8', '#a5b4fc']

// Raw priority dot for queue/triage tables — color alone carries the signal,
// no label. Reuse this map everywhere a row needs a scannable urgency cue.
export const PRIORITY_DOT = {
  high: 'bg-rose-500',
  medium: 'bg-amber-400',
  low: 'bg-slate-300',
}

// Maps a 0-100 confidence/score value onto the shared status palette so
// ConfidenceBar stays visually identical to every other status-driven bar.
export function scoreStatus(score) {
  if (score >= 70) return 'approved'
  if (score >= 45) return 'pending'
  return 'rejected'
}

// Stable per-pillar dot color, drawn from the same SEQUENCE_PALETTE used for
// risk bands — gives each pillar a consistent identity dot without
// introducing a new ad-hoc color or colliding with status semantics.
const PILLAR_ORDER = ['Signals', 'Research', 'Portfolio', 'Memory']

export function pillarDot(pillar) {
  const i = PILLAR_ORDER.indexOf(pillar)
  return SEQUENCE_PALETTE[i === -1 ? 0 : i % SEQUENCE_PALETTE.length]
}

// Health-status -> dot/chip color for live monitoring pages (Integrations).
export const HEALTH_STATUS = {
  healthy: { color: 'success', label: 'Healthy', dot: 'bg-emerald-500' },
  degraded: { color: 'warning', label: 'Degraded', dot: 'bg-amber-500' },
  down: { color: 'danger', label: 'Down', dot: 'bg-rose-500' },
}

export function healthStatus(status) {
  return HEALTH_STATUS[status] ?? HEALTH_STATUS.healthy
}

// Threshold-based metric colorings, defined once and reused per metric
// rather than one-off inline conditionals duplicated per card.
export function latencyTone(ms) {
  if (ms <= 500) return 'text-emerald-600'
  if (ms <= 2000) return 'text-amber-600'
  return 'text-rose-600'
}

export function uptimeTone(pct) {
  if (pct >= 99) return 'text-emerald-600'
  if (pct >= 95) return 'text-amber-600'
  return 'text-rose-600'
}

// Bias-report status -> icon tone for the Model Registry's fairness panel.
export const BIAS_STATUS = {
  passed: { color: 'text-emerald-600', label: 'Passed' },
  in_review: { color: 'text-amber-600', label: 'In Review' },
  failed: { color: 'text-rose-600', label: 'Failed' },
}

export function biasStatus(status) {
  return BIAS_STATUS[status] ?? BIAS_STATUS.in_review
}
