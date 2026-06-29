export const AUTONOMY_RULES = [
  { id: 'r1', pillar: 'Signals', caseType: 'Signal acceptance', valueBand: 'Confidence ≥ 80%', description: 'Auto-accept alt-data signals into the live feed without analyst review.', autoApprove: true, threshold: 80 },
  { id: 'r2', pillar: 'Research', caseType: 'Risk flagging', valueBand: 'Confidence ≥ 70%', description: 'Auto-flag research notes as material risk for downstream review.', autoApprove: true, threshold: 70 },
  { id: 'r3', pillar: 'Portfolio', caseType: 'Weight adjustment', valueBand: '≤ 0.5% NAV move', description: 'Auto-apply small portfolio weight changes within concentration limits.', autoApprove: false, threshold: 85 },
  { id: 'r4', pillar: 'Portfolio', caseType: 'New position entry', valueBand: 'Any size', description: 'Auto-initiate a new position without human sign-off.', autoApprove: false, threshold: 90 },
  { id: 'r5', pillar: 'Memory', caseType: 'Signal reuse', valueBand: 'Within freshness window', description: 'Auto-reuse cached signals from memory store when inside the policy reuse window.', autoApprove: true, threshold: 75 },
]
