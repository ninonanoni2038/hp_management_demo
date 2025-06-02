# Respo ホームダッシュボード実装計画

## 📋 プロジェクト概要
Respo飲食店管理システムのホームダッシュボード画面を実装します。売上、予約、顧客分析などの重要指標を一覧できるダッシュボードを構築します。

## 🎯 技術仕様

### レスポンシブ設計
- **ブレークポイント**: 450px, 960px, 1200px
- **960px以下**: サイドメニュー非表示 → ハンバーガーメニュー
- **モバイル表示**: 全項目表示（優先度による非表示なし）

### 技術スタック
- **グラフライブラリ**: Recharts
- **データ更新**: 静的データ（デモ用）
- **アニメーション**: 軽微なもののみ
- **スタイリング**: 既存のSemanticColorsシステム

## 🏗️ アーキテクチャ設計

```mermaid
graph TB
    A[App.tsx] --> B[MainLayout.tsx]
    B --> C[Home.tsx - ダッシュボードページ]
    
    C --> D[PeriodTabs - 日/週/月切り替え]
    C --> E[MetricsRow - 売上・予約・客単価]
    C --> F[ChartsRow - 稼働率・回転率グラフ]
    C --> G[PopularItemsSection - 売れ筋商品]
    C --> H[AnalyticsRow - 顧客分析]
    C --> I[ReservationsList - 予約状況]
    
    E --> E1[SalesCard]
    E --> E2[ReservationCard]
    E --> E3[AverageSpendCard]
    
    F --> F1[OccupancyChart - Recharts棒グラフ]
    F --> F2[TurnoverChart - Recharts棒グラフ]
    
    H --> H1[InflowChart - Recharts円グラフ]
    H --> H2[CustomerTypeChart - Recharts円グラフ]
    
    J[sample_data/] --> K[salesData.json]
    J --> L[reservationData.json]
    J --> M[popularItems.json]
    J --> N[customerAnalytics.json]
```

## 📁 ディレクトリ構造

```
mock/
├── src/
│   ├── pages/
│   │   └── Home.tsx                    # メインダッシュボード
│   ├── components/
│   │   ├── dashboard/
│   │   │   ├── PeriodTabs.tsx         # 日/週/月切り替え
│   │   │   ├── MetricCard.tsx         # 指標カード共通コンポーネント
│   │   │   ├── ComparisonBadge.tsx    # 比較バッジ
│   │   │   ├── SalesCard.tsx          # 売上カード
│   │   │   ├── ReservationCard.tsx    # 予約カード
│   │   │   ├── AverageSpendCard.tsx   # 客単価カード
│   │   │   ├── OccupancyChart.tsx     # 客席稼働率グラフ
│   │   │   ├── TurnoverChart.tsx      # テーブル回転率グラフ
│   │   │   ├── PopularItemsSection.tsx # 売れ筋商品
│   │   │   ├── InflowChart.tsx        # 流入経路円グラフ
│   │   │   ├── CustomerTypeChart.tsx  # 顧客タイプ円グラフ
│   │   │   └── ReservationsList.tsx   # 予約状況リスト
│   │   └── layout/
│   │       └── HamburgerMenu.tsx      # ハンバーガーメニュー
│   ├── hooks/
│   │   ├── useDashboardData.tsx       # データ取得フック
│   │   └── useResponsive.tsx          # レスポンシブフック
│   ├── types/
│   │   └── dashboard.ts               # 型定義
│   └── sample_data/
│       ├── salesData.json             # 売上データ
│       ├── reservationData.json       # 予約データ
│       ├── popularItems.json          # 売れ筋商品データ
│       └── customerAnalytics.json     # 顧客分析データ
```

## 🎨 UI/UXデザイン仕様

### レイアウト構成
1. **PeriodTabs**: 日/週/月切り替えタブ（上部固定）
2. **MetricsRow**: 売上・予約・客単価の3つのカードを横並び
3. **ChartsRow**: 客席稼働率・テーブル回転率の2つのグラフを横並び
4. **PopularItemsSection**: 売れ筋商品Top5（本日・前日・先週同曜日の比較）
5. **AnalyticsRow**: 流入経路・顧客タイプの2つの円グラフを横並び
6. **ReservationsList**: 本日の予約状況リスト

### レスポンシブレイアウト
```typescript
// ブレークポイント
const breakpoints = {
  mobile: '450px',
  tablet: '960px', 
  desktop: '1200px'
};

// レイアウト調整
- 1200px以上: 3列レイアウト
- 960px-1200px: 2列レイアウト
- 450px-960px: 1列レイアウト + ハンバーガーメニュー
- 450px以下: 1列レイアウト + ハンバーガーメニュー
```

### カラーシステム
- **Primary**: PrimaryGold[60] - アクセントカラー
- **Surface**: WhiteAlpha[100] - カード背景
- **Text**: Gray[80] - メインテキスト
- **Success**: Green[60] - 上昇トレンド
- **Danger**: Red[60] - 下降トレンド

## 📊 データ構造設計

### 型定義 (types/dashboard.ts)
```typescript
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
```

## 🔧 実装フェーズ

### Phase 1: 基盤構築 (1-2日)
1. **依存関係追加**
   ```bash
   npm install recharts
   npm install @types/recharts --save-dev
   ```

2. **型定義とサンプルデータ作成**
   - `types/dashboard.ts`
   - `sample_data/`配下のJSONファイル群

3. **レスポンシブフック**
   - `useResponsive.tsx`

### Phase 2: レイアウト更新 (1日)
1. **ハンバーガーメニュー実装**
   - `HamburgerMenu.tsx`
   - `MainLayout.tsx`の更新

### Phase 3: 共通コンポーネント (1-2日)
1. **基本コンポーネント**
   - `MetricCard.tsx` - 指標表示の基本カード
   - `ComparisonBadge.tsx` - 前日比・前週比バッジ
   - `PeriodTabs.tsx` - 期間切り替えタブ

### Phase 4: メトリクス表示 (1-2日)
1. **上段メトリクスカード**
   - `SalesCard.tsx` - 売上表示
   - `ReservationCard.tsx` - 予約人数・組数
   - `AverageSpendCard.tsx` - 客単価

### Phase 5: グラフ・チャート (2-3日)
1. **Rechartsグラフコンポーネント**
   - `OccupancyChart.tsx` - 客席稼働率（棒グラフ）
   - `TurnoverChart.tsx` - テーブル回転率（棒グラフ）
   - `InflowChart.tsx` - 流入経路（円グラフ）
   - `CustomerTypeChart.tsx` - 顧客タイプ（円グラフ）

### Phase 6: 詳細セクション (1-2日)
1. **売れ筋商品セクション**
   - `PopularItemsSection.tsx`

2. **予約状況リスト**
   - `ReservationsList.tsx`

### Phase 7: 統合・最適化 (1日)
1. **メインページ統合**
   - `Home.tsx` - 全コンポーネントの統合
   - `useDashboardData.tsx` - データ管理フック

2. **App.tsx更新**
   - ホームページルーティング

## 📱 レスポンシブ実装詳細

### useResponsive.tsx
```typescript
export const useResponsive = () => {
  const [screenSize, setScreenSize] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');
  const [isSideMenuVisible, setIsSideMenuVisible] = useState(true);
  
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 450) {
        setScreenSize('mobile');
        setIsSideMenuVisible(false);
      } else if (width < 960) {
        setScreenSize('tablet');
        setIsSideMenuVisible(false);
      } else {
        setScreenSize('desktop');
        setIsSideMenuVisible(true);
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  return { screenSize, isSideMenuVisible, setIsSideMenuVisible };
};
```

## 🎯 実装優先度

**High Priority (必須機能)**
- 基本メトリクス表示（売上、予約、客単価）
- 期間切り替え機能
- 比較バッジ表示
- レスポンシブレイアウト
- ハンバーガーメニュー

**Medium Priority (重要機能)**
- Rechartsグラフ表示（稼働率、回転率）
- 売れ筋商品表示
- 顧客分析円グラフ

**Low Priority (追加機能)**
- 予約状況詳細リスト
- 軽微なアニメーション効果
- パフォーマンス最適化

## 📦 必要な依存関係

```json
{
  "dependencies": {
    "recharts": "^2.8.0"
  },
  "devDependencies": {
    "@types/recharts": "^1.8.29"
  }
}
```

## 🚀 開始準備

この計画に基づいて実装を開始します。まずはPhase 1から順次進めていきます。