# PairPick Web (Vue3 + Vite)

要件定義に基づく MVP のフロントエンド雛形です。Supabase（Auth/DB/Realtime/Storage）直叩き構成。

## セットアップ

1. 依存をインストール

```bash
pnpm i # or npm i / yarn
```

2. 環境変数を設定

- `.env` を作成して以下を設定

```
VITE_SUPABASE_URL=... 
VITE_SUPABASE_ANON_KEY=...
VITE_APP_NAME=PairPick
```

3. DB 構築（Supabase SQL Editor などで `db/schema.sql` を実行）

- テーブル/RLS/インデックスを作成
- Storage に `photos` バケット（非公開）を作成

4. 開発サーバ起動

```bash
pnpm dev
```

## 主な画面

- `/auth` Magic Link サインイン
- `/pair` ペア作成/招待参加
- `/home` Wish/Visited タブ・検索・追加
- `/r/:id` 詳細・コメント・写真
- `/settings` ペア名変更/招待リンク

## 補足

- 並び替え（order_key）・PWA SW は最小実装です。必要に応じて改善してください。
- OGP 自動取得は非対応（MVP スコープ外）。

