export const ADMIN_USERS = [
  { id: 1, name: 'Priya Patel', role: 'Executive Sponsor', email: 'exec@ascend.com', lastLogin: '18 Jun, 09:10', status: 'Active' },
  { id: 2, name: 'Rohan Mehta', role: 'Analyst', email: 'analyst@ascend.com', lastLogin: '18 Jun, 10:42', status: 'Active' },
  { id: 3, name: 'Anjali Rao', role: 'Auditor / Compliance', email: 'auditor@ascend.com', lastLogin: '17 Jun, 16:30', status: 'Active' },
  { id: 4, name: 'Vikram Shah', role: 'IT / Platform Admin', email: 'admin@ascend.com', lastLogin: '15 Jun, 12:05', status: 'Inactive' },
]

export const SYSTEM_FLAGS = [
  { id: 1, label: 'Alt-data ingestion (satellite, card spend, web scrape)', enabled: true },
  { id: 2, label: 'Auto-route low-confidence decisions to human review', enabled: true },
  { id: 3, label: 'Autonomous trade execution', enabled: false },
  { id: 4, label: 'Cross-jurisdiction data sharing', enabled: false },
]
