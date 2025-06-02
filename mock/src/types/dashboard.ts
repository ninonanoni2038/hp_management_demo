export type PeriodType = 'daily' | 'weekly' | 'monthly';

export interface ComparisonData {
  value: number;
  previousDay: number;
  previousWeek: number;
  trend: 'up' | 'down' | 'neutral';
  changePercentage: number;
}

export interface SalesData extends ComparisonData {
  currency: string;
}

export interface ReservationData {
  people: ComparisonData;
  groups: ComparisonData;
}

export interface OccupancyData {
  timeSlot: string;
  current: number;
  previousDay: number;
  previousWeek: number;
}

export interface TurnoverData {
  timeSlot: string;
  current: number;
  previousDay: number;
  previousWeek: number;
}

export interface PopularItem {
  rank: number;
  name: string;
  sales: number;
  change?: number;
}

export interface PopularItemsData {
  today: PopularItem[];
  yesterday: PopularItem[];
  lastWeek: PopularItem[];
}

// 比較表示用の新しいデータ構造
export interface ComparisonItem {
  rank: number;
  name: string;
  today: number;
  yesterday: number;
  lastWeek: number;
  dayOverDayChange: number;    // 前日比
  weekOverWeekChange: number;  // 週比
}

export interface PopularItemsComparisonData {
  items: ComparisonItem[];
}

export interface CustomerAnalytics {
  inflowSources: Array<{
    source: string;
    value: number;
    percentage: number;
    color: string;
  }>;
  customerTypes: Array<{
    type: string;
    value: number;
    percentage: number;
    color: string;
  }>;
}

export interface ReservationItem {
  id: string;
  time: string;
  customerName: string;
  partySize: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  source: string;
}

export interface DashboardData {
  sales: SalesData;
  reservations: ReservationData;
  averageSpend: ComparisonData;
  occupancy: OccupancyData[];
  turnover: TurnoverData[];
  popularItems: PopularItemsData;
  customerAnalytics: CustomerAnalytics;
  todayReservations: ReservationItem[];
}