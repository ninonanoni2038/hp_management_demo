# Git リポジトリセットアップガイド

## 🚀 GitHubリポジトリの作成と設定

### 1. GitHubでリポジトリを作成

1. [GitHub](https://github.com)にログイン
2. 右上の「+」ボタンから「New repository」を選択
3. リポジトリ名を入力（例：`respo-mock-template`）
4. 説明を入力（例：`Respo Mock Template - 飲食店向けサービスのモックアップ作成用テンプレート`）
5. **Public** または **Private** を選択
6. 「Create repository」をクリック

### 2. ローカルリポジトリをGitHubにプッシュ

```bash
# リモートリポジトリを追加（GitHubで作成したリポジトリのURLを使用）
git remote add origin https://github.com/YOUR_USERNAME/respo-mock-template.git

# メインブランチの名前を設定
git branch -M main

# 初回プッシュ
git push -u origin main
```

## 📋 新しいモックプロジェクトの作成フロー

### 方法1: GitHub CLIを使用（推奨）

```bash
# 新しいプロジェクトディレクトリを作成
gh repo clone YOUR_USERNAME/respo-mock-template your-new-mock-project
cd your-new-mock-project

# Gitの履歴をリセット（新しいプロジェクトとして開始）
rm -rf .git
git init
git add .
git commit -m "Initial commit from Respo mock template"

# 新しいGitHubリポジトリを作成してプッシュ（オプション）
gh repo create your-new-mock-project --public --push
```

### 方法2: 通常のgit cloneを使用

```bash
# テンプレートをクローン
git clone https://github.com/YOUR_USERNAME/respo-mock-template.git your-new-mock-project
cd your-new-mock-project

# Gitの履歴をリセット
rm -rf .git
git init
git add .
git commit -m "Initial commit from Respo mock template"

# 必要に応じて新しいリモートリポジトリを設定
git remote add origin https://github.com/YOUR_USERNAME/your-new-mock-project.git
git push -u origin main
```

### 方法3: GitHubのTemplate機能を使用（最も簡単）

1. GitHubのリポジトリページで「Use this template」ボタンをクリック
2. 新しいリポジトリ名を入力
3. 「Create repository from template」をクリック
4. 作成されたリポジトリをクローン

```bash
git clone https://github.com/YOUR_USERNAME/your-new-mock-project.git
cd your-new-mock-project
```

## 🔄 テンプレートの更新フロー

### テンプレートリポジトリの更新

```bash
# テンプレートリポジトリで作業
cd respo-mock-template

# 変更を加える
# ...

# コミットしてプッシュ
git add .
git commit -m "Update template: 変更内容の説明"
git push origin main
```

### 既存のモックプロジェクトにテンプレートの更新を適用

```bash
# 既存のモックプロジェクトで作業
cd your-existing-mock-project

# テンプレートリポジトリをリモートとして追加
git remote add template https://github.com/YOUR_USERNAME/respo-mock-template.git

# テンプレートの最新版を取得
git fetch template

# テンプレートの変更をマージ（競合が発生する可能性があります）
git merge template/main

# 競合を解決してコミット
git add .
git commit -m "Merge template updates"
git push origin main
```

## 📝 推奨ワークフロー

### 1. テンプレートリポジトリの管理
- **main**ブランチ: 安定版のテンプレート
- **develop**ブランチ: 開発中の機能
- **feature/**ブランチ: 新機能の開発

### 2. モックプロジェクトの命名規則
```
respo-mock-[機能名]-[日付]
例：
- respo-mock-reservation-system-20240127
- respo-mock-pos-interface-20240127
- respo-mock-customer-management-20240127
```

### 3. ブランチ戦略
```
main: 完成したモック
develop: 開発中の機能
feature/[機能名]: 個別機能の開発
```

## 🛠 便利なGitエイリアス

```bash
# .gitconfigに追加
git config --global alias.template-clone '!f() { git clone https://github.com/YOUR_USERNAME/respo-mock-template.git "$1" && cd "$1" && rm -rf .git && git init && git add . && git commit -m "Initial commit from Respo mock template"; }; f'

# 使用方法
git template-clone my-new-mock-project
```

## 🔍 トラブルシューティング

### よくある問題と解決方法

1. **リモートリポジトリのURL間違い**
```bash
git remote -v  # 現在のリモートを確認
git remote set-url origin 正しいURL
```

2. **プッシュ権限エラー**
```bash
# SSH鍵の設定を確認
ssh -T git@github.com

# HTTPSの場合は認証情報を確認
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

3. **大きなファイルのエラー**
```bash
# Git LFSを使用
git lfs track "*.tgz"
git add .gitattributes
```

## 📚 参考リンク

- [GitHub Docs - Creating a repository from a template](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template)
- [Git Documentation](https://git-scm.com/doc)
- [GitHub CLI Documentation](https://cli.github.com/manual/)