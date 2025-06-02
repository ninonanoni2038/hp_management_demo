import { PopularItemsData, ComparisonItem, PopularItemsComparisonData } from '../types/dashboard';

/**
 * 既存のPopularItemsDataを比較表示用のデータに変換する
 */
export const transformToComparisonData = (data: PopularItemsData): PopularItemsComparisonData => {
  const { today, yesterday, lastWeek } = data;
  
  // 本日のデータをベースにして、他の期間のデータを結合
  const items: ComparisonItem[] = today.map((todayItem) => {
    // 前日の同じ商品を検索
    const yesterdayItem = yesterday.find(item => item.name === todayItem.name);
    // 先週の同じ商品を検索
    const lastWeekItem = lastWeek.find(item => item.name === todayItem.name);
    
    const todaySales = todayItem.sales;
    const yesterdaySales = yesterdayItem?.sales || 0;
    const lastWeekSales = lastWeekItem?.sales || 0;
    
    // 前日比と週比を計算
    const dayOverDayChange = yesterdaySales > 0 ? todaySales - yesterdaySales : 0;
    const weekOverWeekChange = lastWeekSales > 0 ? todaySales - lastWeekSales : 0;
    
    return {
      rank: todayItem.rank,
      name: todayItem.name,
      today: todaySales,
      yesterday: yesterdaySales,
      lastWeek: lastWeekSales,
      dayOverDayChange,
      weekOverWeekChange,
    };
  });
  
  return { items };
};

/**
 * 変化量に基づいてトレンドアイコンを取得
 */
export const getTrendIcon = (change: number): string => {
  if (change > 0) return '↑';
  if (change < 0) return '↓';
  return '=';
};

/**
 * 変化量に基づいてカラーを取得
 */
export const getTrendColor = (change: number): string => {
  if (change > 0) return '#10B981'; // 緑
  if (change < 0) return '#EF4444'; // 赤
  return '#6B7280'; // グレー
};

/**
 * 変化率を計算（パーセンテージ）
 */
export const calculateChangePercentage = (current: number, previous: number): number => {
  if (previous === 0) return 0;
  return Math.round(((current - previous) / previous) * 100);
};

/**
 * ランクに対応する絵文字を取得（モバイル用）
 */
export const getRankEmoji = (rank: number): string => {
  const emojis = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣'];
  return emojis[rank - 1] || `${rank}️⃣`;
};

/**
 * トレンドの説明文を生成（モバイル用）
 */
export const getTrendDescription = (dayChange: number, weekChange: number): string => {
  const dayPercentage = Math.abs(dayChange);
  const weekPercentage = Math.abs(weekChange);
  
  if (dayChange > 0 && weekChange > 0) {
    return `📈 好調 (前日比+${dayPercentage}, 週比+${weekPercentage})`;
  } else if (dayChange < 0 && weekChange < 0) {
    return `📉 低調 (前日比${dayChange}, 週比${weekChange})`;
  } else if (dayChange > 0) {
    return `📊 回復 (前日比+${dayPercentage})`;
  } else if (weekChange > 0) {
    return `📈 週間好調 (週比+${weekPercentage})`;
  } else {
    return `📊 安定`;
  }
};