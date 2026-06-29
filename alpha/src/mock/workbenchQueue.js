export const WORKBENCH_QUEUE = [
  { id: 'WB-101', decisionId: 'DEC-1043', ticker: 'RELIANCE', name: 'Reliance Industries', pillar: 'Signals', detail: 'Refinery throughput up 6% QoQ from tank-farm imagery', score: 82, status: 'pending', priority: 'high', deadline: '2h left', urgent: true, time: '2h ago' },
  { id: 'WB-102', decisionId: 'DEC-1044', ticker: 'DMART', name: 'Avenue Supermarts', pillar: 'Signals', detail: 'Same-store spend +11% YoY across metro stores', score: 76, status: 'approved', priority: 'low', deadline: 'Closed', urgent: false, time: '3h ago' },
  { id: 'WB-103', decisionId: 'DEC-1045', ticker: 'IRCTC', name: 'Indian Railway Catering & Tourism', pillar: 'Research', detail: 'Booking-app reviews show rising complaint volume', score: 38, status: 'escalated', priority: 'high', deadline: '40m left', urgent: true, time: '5h ago' },
  { id: 'WB-104', decisionId: 'DEC-1039', ticker: 'TATAMOTORS', name: 'Tata Motors', pillar: 'Signals', detail: 'Plant parking-lot density signals lower JLR output', score: 41, status: 'rejected', priority: 'medium', deadline: 'Closed', urgent: false, time: '6h ago' },
  { id: 'WB-105', decisionId: 'DEC-1042', ticker: 'TRENT', name: 'Trent Limited', pillar: 'Portfolio', detail: 'Zudio footfall-linked spend accelerating in tier-2 cities', score: 88, status: 'approved', priority: 'low', deadline: 'Closed', urgent: false, time: '8h ago' },
  { id: 'WB-106', decisionId: 'DEC-1037', ticker: 'PAYTM', name: 'One97 Communications', pillar: 'Research', detail: 'App-store rating recovering after compliance overhang', score: 64, status: 'pending', priority: 'medium', deadline: '5h left', urgent: false, time: '1d ago' },
  { id: 'WB-107', decisionId: 'DEC-1036', ticker: 'INFY', name: 'Infosys', pillar: 'Portfolio', detail: 'Hiring volume up 15% for AI and Cloud roles', score: 72, status: 'pending', priority: 'medium', deadline: '6h left', urgent: false, time: '1d ago' },
  { id: 'WB-108', decisionId: 'DEC-1035', ticker: 'ZOMATO', name: 'Zomato', pillar: 'Signals', detail: 'Active user sessions dropped 4% over the weekend', score: 45, status: 'pending', priority: 'high', deadline: '1h left', urgent: true, time: '2d ago' },
  { id: 'WB-109', decisionId: 'DEC-1046', ticker: 'TCS', name: 'Tata Consultancy Services', pillar: 'Research', detail: 'Positive sentiment around large European deal win', score: 79, status: 'approved', priority: 'low', deadline: 'Closed', urgent: false, time: '2d ago' },
  { id: 'WB-110', decisionId: 'DEC-1034', ticker: 'HINDUNILVR', name: 'Hindustan Unilever', pillar: 'Portfolio', detail: 'Palm oil price surge indicates potential margin pressure', score: 35, status: 'escalated', priority: 'high', deadline: '20m left', urgent: true, time: '3d ago' },
  { id: 'WB-111', decisionId: 'DEC-1033', ticker: 'ITC', name: 'ITC Limited', pillar: 'Portfolio', detail: 'Cigarette distributor inventory levels normalized', score: 68, status: 'approved', priority: 'low', deadline: 'Closed', urgent: false, time: '3d ago' },
  { id: 'WB-112', decisionId: 'DEC-1032', ticker: 'WIPRO', name: 'Wipro', pillar: 'Research', detail: 'High leadership attrition noted in recent filings', score: 32, status: 'rejected', priority: 'medium', deadline: 'Closed', urgent: false, time: '4d ago' },
]

export const PILLAR_OPTIONS = ['Signals', 'Research', 'Portfolio']
export const STATUS_OPTIONS = ['pending', 'approved', 'rejected', 'escalated']
export const PRIORITY_OPTIONS = ['high', 'medium', 'low']
