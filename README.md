# PairPick

PairPick は、チーム内のペアを効率的に組み合わせるための Web アプリケーションです。Vue 3 と Vite を用いたフロントエンドおよび、データベース用のスキーマ定義を含んでいます。

## ディレクトリ構成
- `apps/web`: フロントエンド (Vue 3 + Vite)
- `db/`: データベース関連のスキーマ (`schema.sql`)
- `要件定義.md`: プロジェクトの要件定義ドキュメント

## セットアップ
1. Node.js (推奨: 18 以上) を用意します。
2. フロントエンドアプリのディレクトリへ移動します。
   ```bash
   cd apps/web
   ```
3. 環境変数ファイルを作成します。
   ```bash
   cp .env.example .env
   # 必要に応じて値を編集
   ```
4. 依存パッケージをインストールします。
   ```bash
   npm install
   ```

## 開発サーバーの起動
```bash
npm run dev
```

## ビルド
```bash
npm run build
```

## プレビュー
```bash
npm run preview
```

## 型チェック
```bash
npm run typecheck
```

## コミット時の注意
- `.env` など機密情報はコミットしないでください。
- `node_modules/` や `dist/` など生成物は `.gitignore` に追加済みです。
- `PairPick/.git` フォルダはサブモジュールやネストしたリポジトリ構成のためのものです。必要に応じてリポジトリ構成を整理してください。
