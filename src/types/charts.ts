export interface RevenuePoint { date: string; revenue: number }
export interface SalesPoint { category: string; sales: number }
export interface TrafficPoint { category: string; value: number }
export interface CompanyNode { name: string; children?: CompanyNode[] }
export interface CampaignPoint { id: string; adSpend: number; revenue: number; channel: string }
