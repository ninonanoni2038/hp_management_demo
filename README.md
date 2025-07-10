# Respo Mock テンプレート

飲食店向けサービス「Respo」のモックアップ作成用テンプレートリポジトリです。

## 🚀 クイックスタート

### 新しいモックプロジェクトを作成する場合

```bash
# このリポジトリをクローン
git clone <このリポジトリのURL> your-mock-project-name
cd your-mock-project-name

# 依存関係のインストール
cd mock
npm install

# 開発サーバーの起動
npm run dev
```

## 📁 プロジェクト構成

```
respo-mock-template/
├── docs/                          # ドキュメント
│   ├── autoresereve_overview.md   # AutoReserveサービス概要
│   ├── respo_overview.md          # Respoサービス概要
│   ├── text_guide_line.md         # ブランドトーン・ライティングガイド
│   ├── user_info.md               # ユーザー情報・ITリテラシー
└── mock/                          # 📦 メインのReactモックテンプレート
    ├── src/
    │   ├── App.tsx                # メインアプリケーション
    │   ├── pages/                 # ページコンポーネント
    │   │   ├── Home.tsx          # シンプルなホームページ
    │   │   └── ColorPaletteViewer.tsx # カラーパレット表示
    │   ├── layouts/               # レイアウトコンポーネント
    │   │   └── MainLayout.tsx     # サイドバー+ヘッダーレイアウト
    │   ├── hooks/                 # カスタムフック
    │   │   └── useResponsive.tsx  # レスポンシブ制御
    │   └── styles/                # スタイル定義
    │       ├── primitiveColors.ts # 基本カラーパレット
    │       └── semanticColors.ts  # セマンティックカラー
    ├── packages/                  # FontAwesome Pro パッケージ
    ├── package.json
    ├── vite.config.ts
    └── tsconfig.json
```

## 🎨 デザインシステム

### カラーパレット
- **PrimaryGold**: Respoのブランドカラー（ゴールド系）
- **Gray**: グレースケール
- **Red/Green/Orange/Blue**: ステータス表示用

### カラーパレットの確認
開発サーバー起動後、`/dev/colors`でカラーパレットを確認できます。

## 🔧 開発ガイド

### 新しいページの追加

1. **ページコンポーネントの作成**
```tsx
// mock/src/pages/NewPage.tsx
import React from 'react';
import { Background, Text } from '../styles/semanticColors';

const NewPage: React.FC = () => {
  return (
    <div style={{
      padding: '24px',
      backgroundColor: Background.Default,
      minHeight: '100vh'
    }}>
      <h1 style={{
        color: Text.Primary,
        marginBottom: '16px'
      }}>新しいページ</h1>
      <p style={{ color: Text.Secondary }}>
        ここに新しいページの内容を追加してください
      </p>
    </div>
  );
};

export default NewPage;
```

2. **ルートの追加**
```tsx
// mock/src/App.tsx
import NewPage from './pages/NewPage';

// Routes内に追加
<Route path="/new-page" element={<NewPage />} />
```

3. **サイドメニューの更新**
```tsx
// mock/src/layouts/MainLayout.tsx
// menuItems配列に新しいアイテムを追加
const menuItems = [
  {
    category: 'カテゴリ名',
    items: [
      { name: '新しいページ', icon: faIcon, path: '/new-page' },
    ]
  }
];
```

### 利用可能なスクリプト

```bash
cd mock

npm run dev      # 開発サーバー起動
npm run build    # プロダクションビルド
npm run preview  # ビルド結果のプレビュー
npm run lint     # ESLintによるコードチェック
```

## 📋 テンプレートの特徴

### ✅ 実装済み機能
- **レスポンシブレイアウト** - useResponsiveフック
- **サイドメニューナビゲーション** - MainLayoutコンポーネント
- **動的ヘッダータイトル** - ページごとの自動タイトル設定
- **シンプルなホームページ** - 基本的なウェルカムメッセージ
- **FontAwesome Pro アイコン** - 完全なアイコンセット
- **統一されたデザインシステム** - Respoブランドカラー
- **カラーパレットビューアー** - 開発者向けツール

### 🎯 モックテンプレートとして最適
- **最小限の構成** - 必要なコンポーネントのみ
- **拡張しやすい設計** - 新機能の追加が容易
- **統一されたスタイル** - Respoブランドガイドライン準拠

### 🔧 想定される拡張機能
- **予約台帳システム**: 予約一覧、予約詳細、予約編集など
- **POSレジシステム**: 商品登録、会計処理、売上管理など
- **ダッシュボード**: 売上分析、顧客管理、レポート機能など

## 🛠 技術スタック

- **React 18** - UIライブラリ
- **TypeScript** - 型安全性
- **Vite** - 高速ビルドツール
- **React Router DOM** - ルーティング
- **FontAwesome Pro** - アイコン
- **CSS-in-JS** - スタイリング（インラインスタイル）

## 📖 関連ドキュメント

- [Respoサービス概要](docs/respo_overview.md)
- [AutoReserveサービス概要](docs/autoresereve_overview.md)
- [ブランドトーン・ライティングガイド](docs/text_guide_line.md)
- [ユーザー情報・ITリテラシー](docs/user_info.md)


## 📄 ライセンス

このプロジェクトは内部使用のためのテンプレートです。

---

**Respo** - 飲食店運営を効率化するための総合サービスプラットフォーム
