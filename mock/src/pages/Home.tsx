import React, { useState } from 'react';
import { PeriodType } from '../types/dashboard';
import { useDashboardData } from '../hooks/useDashboardData';
import PeriodTabs from '../components/dashboard/PeriodTabs';
import SalesCard from '../components/dashboard/SalesCard';
import ReservationCard from '../components/dashboard/ReservationCard';
import AverageSpendCard from '../components/dashboard/AverageSpendCard';
import OccupancyChart from '../components/dashboard/OccupancyChart';
import TurnoverChart from '../components/dashboard/TurnoverChart';
import PopularItemsSection from '../components/dashboard/PopularItemsSection';
import InflowChart from '../components/dashboard/InflowChart';
import CustomerTypeChart from '../components/dashboard/CustomerTypeChart';
import ReservationsList from '../components/dashboard/ReservationsList';
import { Background } from '../styles/semanticColors';

const Home: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodType>('daily');
  const { data, loading } = useDashboardData(selectedPeriod);

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '200px',
        fontSize: '16px',
        color: '#666',
      }}>
        読み込み中...
      </div>
    );
  }

  if (!data) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '200px',
        fontSize: '16px',
        color: '#666',
      }}>
        データの取得に失敗しました
      </div>
    );
  }

  return (
    <div style={{
      padding: '24px',
      background: Background.Default,
      minHeight: '100vh',
    }}>
      {/* 期間切り替えタブ */}
      <PeriodTabs
        selectedPeriod={selectedPeriod}
        onPeriodChange={setSelectedPeriod}
      />

      {/* メトリクスカード行 */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '24px',
        marginBottom: '32px',
      }}>
        <SalesCard data={data.sales} />
        <ReservationCard data={data.reservations} />
        <AverageSpendCard data={data.averageSpend} />
      </div>

      {/* グラフ行 */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '24px',
        marginBottom: '32px',
      }}>
        <OccupancyChart data={data.occupancy} />
        <TurnoverChart data={data.turnover} />
      </div>

      {/* 売れ筋商品セクション */}
      <div style={{ marginBottom: '32px' }}>
        <PopularItemsSection data={data.popularItems} />
      </div>

      {/* 顧客分析行 */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: '24px',
        marginBottom: '32px',
      }}>
        <InflowChart data={data.customerAnalytics.inflowSources} />
        <CustomerTypeChart data={data.customerAnalytics.customerTypes} />
      </div>

      {/* 予約状況リスト */}
      <ReservationsList data={data.todayReservations} />
    </div>
  );
};

export default Home;