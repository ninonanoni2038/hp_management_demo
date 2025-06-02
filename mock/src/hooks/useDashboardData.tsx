import { useState, useEffect } from 'react';
import { PeriodType, DashboardData } from '../types/dashboard';
import dashboardDataJson from '../sample_data/dashboardData.json';

export const useDashboardData = (period: PeriodType) => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      
      // 実際のAPIコールの代わりにJSONデータを使用
      try {
        const periodData = dashboardDataJson[period];
        setData(periodData as DashboardData);
      } catch (error) {
        console.error('データの取得に失敗しました:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [period]);

  return { data, loading };
};