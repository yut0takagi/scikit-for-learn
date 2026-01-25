# scikit-for-learn

scikit-learn の使い方を日本語で学ぶための静的サイトです。Vite + React + Tailwind v4 で構築し、記事は Markdown で管理されています。

## 開発

- 前提: Node.js 18+（推奨: 20+）
- 依存インストール: `npm install`
- 開発サーバ: `npm run dev`
- 本番ビルド: `npm run build`（出力: `dist/`）

## コンテンツの追加（Markdown）

- 置き場所: `project/content/articles/<id>.md`
- フロントマター（YAML）: `id`, `title`, `category`, `description`, `image`, `difficulty`, `readTime`, `relatedArticles`
- 本文フェンスブロック（UIにマッピング）:
  - ```when``` / ```advantages``` / ```disadvantages``` / ```tips```
  - ```params```（YAML配列: `{ name, description, default? }`）
  - ```code-example``` / ```practical-example title="..." description="..."```
  - ```theory```（文章 + 数式。ブロックは `$$...$$`、インラインは `$...$`）

## ルーティング

- 一覧: `/`
- 詳細: `/algorithms/:id`
- 静的ページ: `/about`, `/license`, `/privacy`, `/contact`

## デプロイ

- 任意の静的ホスティングに `dist/` を配置
- GitHub Pages（プロジェクトページ）で配信する場合：
  - `vite.config.ts` の `base` を `'/scikit-for-learn/'` に設定
  - SPA フォールバック用に `404.html` を用意

## 貢献

コントリビューション歓迎です。詳細は [CONTRIBUTING.md](./CONTRIBUTING.md) と [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) を参照してください。

