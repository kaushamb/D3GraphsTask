import type { CampaignPoint, CompanyNode, RevenuePoint, SalesPoint, TrafficPoint } from '../types/charts'

export const revenueData: RevenuePoint[] = [
  { date: '2025-01-01', revenue: 42 }, { date: '2025-02-01', revenue: 48 },
  { date: '2025-03-01', revenue: 45 }, { date: '2025-04-01', revenue: 56 },
  { date: '2025-05-01', revenue: 61 }, { date: '2025-06-01', revenue: 58 },
  { date: '2025-07-01', revenue: 67 }, { date: '2025-08-01', revenue: 72 },
  { date: '2025-09-01', revenue: 69 }, { date: '2025-10-01', revenue: 79 },
  { date: '2025-11-01', revenue: 84 }, { date: '2025-12-01', revenue: 91 },
]

export const salesData: SalesPoint[] = [
  { category: 'Electronics', sales: 128 }, { category: 'Furniture', sales: 94 },
  { category: 'Grocery', sales: 156 }, { category: 'Clothing', sales: 112 },
  { category: 'Books', sales: 68 }, { category: 'Beauty', sales: 103 },
  { category: 'Sports', sales: 87 }, { category: 'Toys', sales: 74 },
  { category: 'Automotive', sales: 119 }, { category: 'Garden', sales: 61 },
  { category: 'Office', sales: 82 }, { category: 'Pet care', sales: 97 },
]

export const trafficData: TrafficPoint[] = [
  { category: 'Direct', value: 31 }, { category: 'Organic search', value: 24 },
  { category: 'Paid search', value: 16 }, { category: 'Social', value: 11 },
  { category: 'Referral', value: 8 }, { category: 'Email', value: 6 },
  { category: 'Display', value: 4 },
]

export const companyData: CompanyNode = {
  name: 'Company', children: [
    { name: 'Product', children: [{ name: 'Web app' }, { name: 'Mobile app' }, { name: 'Analytics' }] },
    { name: 'Engineering', children: [{ name: 'Frontend' }, { name: 'Backend' }, { name: 'Platform' }] },
    { name: 'Operations', children: [{ name: 'Support' }, { name: 'Finance' }, { name: 'People' }] },
  ],
}

export const campaignData: CampaignPoint[] = [
  { id: 'P-101', adSpend: 12, revenue: 38, channel: 'Search' }, { id: 'P-102', adSpend: 18, revenue: 46, channel: 'Social' },
  { id: 'P-103', adSpend: 22, revenue: 52, channel: 'Search' }, { id: 'P-104', adSpend: 27, revenue: 49, channel: 'Email' },
  { id: 'P-105', adSpend: 31, revenue: 64, channel: 'Social' }, { id: 'P-106', adSpend: 35, revenue: 59, channel: 'Display' },
  { id: 'P-107', adSpend: 39, revenue: 72, channel: 'Search' }, { id: 'P-108', adSpend: 44, revenue: 68, channel: 'Email' },
  { id: 'P-109', adSpend: 49, revenue: 81, channel: 'Social' }, { id: 'P-110', adSpend: 54, revenue: 77, channel: 'Display' },
  { id: 'P-111', adSpend: 59, revenue: 91, channel: 'Search' }, { id: 'P-112', adSpend: 65, revenue: 96, channel: 'Email' },
]
