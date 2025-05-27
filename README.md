# Respo Mock テンプレート

飲食店向けサービス「Respo」のモックアップ作成用テンプレートリポジトリです。

## 🚀 クイックスタート

### 新しいモックプロジェクトを作成する場合

```bash
# このリポジトリをクローン
git clone <このリポジトリのURL> your-mock-project-name
cd your-mock-project-name

# Gitの履歴をリセット（新しいプロジェクトとして開始）
rm -rf .git
git init
git add .
git commit -m "Initial commit from Respo mock template"

# 依存関係のインストール
cd mock
npm install

# 開発サーバーの起動
npm run dev
```

### 既存のテンプレートを更新する場合

```bash
# 最新のテンプレートを取得
git pull origin main

# 依存関係の更新
cd mock
npm install
```

## 📁 プロジェクト構成

```
respo-mock-template/
├── docs/                          # ドキュメント
│   ├── autoresereve_overview.md   # AutoReserveサービス概要
│   ├── respo_overview.md          # Respoサービス概要
│   ├── text_guide_line.md         # ブランドトーン・ライティングガイド
│   ├── user_info.md               # ユーザー情報・ITリテラシー
│   └── refactoring_checklist.md   # リファクタリング履歴
├── log/                           # ログファイル
└── mock/                          # メインのReactアプリケーション
    ├── src/
    │   ├── App.tsx                # メインアプリケーション
    │   ├── pages/                 # ページコンポーネント
    │   │   ├── Home.tsx          # ホームページ
    │   │   └── ColorPaletteViewer.tsx # カラーパレット表示
    │   ├── layouts/               # レイアウトコンポーネント
    │   │   └── MainLayout.tsx     # メインレイアウト
    │   └── styles/                # スタイル定義
    │       ├── primitiveColors.ts # 基本カラーパレット
    │       └── semanticColors.ts  # セマンティックカラー
    ├── package.json
    └── README.md                  # Reactアプリの詳細説明
```

## 🎨 デザインシステム

### カラーパレット
- **PrimaryGold**: Respoのブランドカラー（ゴールド系）
- **Gray**: グレースケール
- **Red/Green/Orange/Blue**: ステータス表示用

### カラーパレットの確認
開発サーバー起動後、`http://localhost:5173/dev/colors`でカラーパレットを確認できます。

## 🔧 開発ガイド

### 新しいページの追加

1. **ページコンポーネントの作成**
```tsx
// mock/src/pages/NewPage.tsx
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
// mock/src/App.tsx
import NewPage from './pages/NewPage';

// Routes内に追加
<Route path="/new-page" element={<NewPage />} />
```

3. **サイドメニューの更新**
```tsx
// mock/src/layouts/MainLayout.tsx
const menuItems = [
  // 既存のカテゴリに追加、または新しいカテゴリを作成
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
- レスポンシブレイアウト
- サイドメニューナビゲーション（表示のみ、リンク無効）
- 動的ヘッダータイトル
- ダッシュボードページ
- FontAwesome Pro アイコン
- 統一されたデザインシステム
- カラーパレットビューアー（開発者向け）

### 🎯 対象システム
- **予約台帳システム**: 予約一覧、予約詳細、予約編集など
- **POSレジシステム**: 商品登録、会計処理、売上管理など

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

## 🔄 更新履歴

最新のリファクタリング履歴は[refactoring_checklist.md](docs/refactoring_checklist.md)を参照してください。

## 📄 ライセンス

このプロジェクトは内部使用のためのテンプレートです。

---

**Respo** - 飲食店運営を効率化するための総合サービスプラットフォーム