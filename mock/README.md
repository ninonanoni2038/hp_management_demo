# Respo Mock テンプレート

飲食店向けサービス「Respo」のモックアップ作成用テンプレートです。このテンプレートを使用することで、予約台帳システムやPOSレジシステムのプロトタイプを素早く作成できます。

## 🚀 クイックスタート

### 1. テンプレートのコピー
```bash
# このフォルダを任意の場所にコピー
cp -r mock/ your-project-name/
cd your-project-name/
```

### 2. 依存関係のインストール
```bash
npm install
```

### 3. 開発サーバーの起動
```bash
npm run dev
```

ブラウザで `http://localhost:5173` にアクセスしてください。

## 📁 プロジェクト構成

```
src/
├── App.tsx                 # ルーティング設定
├── pages/
│   └── Home.tsx           # ダッシュボードページ
├── layouts/
│   └── MainLayout.tsx     # メインレイアウト（サイドメニュー + ヘッダー）
├── styles/
│   ├── primitiveColors.ts # 基本カラーパレット
│   └── semanticColors.ts  # セマンティックカラー
└── utils/
    └── fontawesome.ts     # FontAwesome設定
```

## 🎨 デザインシステム

### カラーパレット
- **PrimaryGold**: Respoのブランドカラー（ゴールド系）
- **Gray**: グレースケール
- **Red/Green/Orange/Blue**: ステータス表示用

### セマンティックカラー
- `Text`: テキスト用カラー（HighEmphasis, MediumEmphasis, LowEmphasis等）
- `Background`: 背景用カラー
- `Surface`: サーフェス用カラー（カード、ボタン等）
- `Border`: ボーダー用カラー
- `Object`: オブジェクト用カラー（アイコン、装飾等）

## 🔧 カスタマイズ方法

### 新しいページの追加

1. **ページコンポーネントの作成**
```tsx
// src/pages/NewPage.tsx
import React from 'react';
import { Object, Surface, Border, Text } from '../styles/semanticColors';

const NewPage: React.FC = () => {
  return (
    <div>
      <h1>新しいページ</h1>
      {/* ページ内容 */}
    </div>
  );
};

export default NewPage;
```

2. **ルートの追加**
```tsx
// src/App.tsx
import NewPage from './pages/NewPage';

// Routes内に追加
<Route path="/new-page" element={<NewPage />} />
```

3. **サイドメニューの更新**
```tsx
// src/layouts/MainLayout.tsx
const menuItems = [
  // 既存のカテゴリに追加、または新しいカテゴリを作成
  {
    category: 'カテゴリ名',
    items: [
      { name: '新しいページ', icon: 'icon-name', path: '/new-page' },
    ]
  }
];
```

### アイコンの追加

1. **FontAwesome設定の更新**
```tsx
// src/utils/fontawesome.ts
import { faNewIcon } from '@fortawesome/pro-solid-svg-icons';

library.add(
  // 既存のアイコン...
  faNewIcon,
);
```

2. **メニューでの使用**
```tsx
{ name: 'ページ名', icon: 'new-icon', path: '/path' }
```

### カラーテーマの変更

```tsx
// src/styles/primitiveColors.ts
export const PrimaryGold = {
  // カラー値を変更
  60: '#YOUR_BRAND_COLOR',
};
```

## 📱 対応機能

### 実装済み機能
- ✅ レスポンシブレイアウト
- ✅ サイドメニューナビゲーション
- ✅ 動的ヘッダータイトル
- ✅ ダッシュボードページ
- ✅ FontAwesome Pro アイコン
- ✅ 統一されたデザインシステム

### 準備中のページ
- 🚧 予約一覧
- 🚧 予約カレンダー
- 🚧 予約設定
- 🚧 商品管理
- 🚧 売上管理
- 🚧 レポート
- 🚧 システム設定
- 🚧 ヘルプ

## 🛠 技術スタック

- **React 18** - UIライブラリ
- **TypeScript** - 型安全性
- **Vite** - 高速ビルドツール
- **React Router DOM** - ルーティング
- **FontAwesome Pro** - アイコン
- **CSS-in-JS** - スタイリング（インラインスタイル）

## 📋 利用可能なスクリプト

```bash
npm run dev      # 開発サーバー起動
npm run build    # プロダクションビルド
npm run preview  # ビルド結果のプレビュー
npm run lint     # ESLintによるコードチェック
```

## 🎯 使用例

### 予約台帳システムのモック作成
1. `src/pages/ReservationList.tsx` を作成
2. 予約データのモックを定義
3. テーブルコンポーネントで一覧表示
4. 詳細モーダルの実装

### POSレジシステムのモック作成
1. `src/pages/ProductManagement.tsx` を作成
2. 商品データのモックを定義
3. CRUD操作のUIを実装
4. 売上グラフの表示

## 🤝 コントリビューション

このテンプレートの改善提案やバグ報告は、プロジェクトの課題管理システムまでお願いします。

## 📄 ライセンス

このプロジェクトは内部使用のためのテンプレートです。

---

**Respo** - 飲食店運営を効率化するための総合サービスプラットフォーム