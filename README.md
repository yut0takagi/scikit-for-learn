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

main に入ると、次の 2 か所に公開されます。

- https://scikit-for-learn.takachanman.com （Cloud Run）: `deploy.yml` が `Dockerfile` でイメージを作り、`infra/` の Terraform で差し替えます。リポジトリ変数 `DEPLOY_READY` が `true` のときだけ動きます
- https://yut0takagi.github.io/scikit-for-learn/ （GitHub Pages）: `build-to-docs.yml` が `docs/` に書き出します

手元でコンテナを確かめるときは `docker build -t app . && docker run --rm -p 8080:8080 app` を実行し、http://localhost:8080 を開きます。

ほかの場所に置くとき:

- 任意の静的ホスティングに `project/dist/` を配置
- GitHub Pages（プロジェクトページ）で配信する場合：
  - `vite.config.ts` の `base` を `'/scikit-for-learn/'` に設定
  - SPA フォールバック用に `404.html` を用意

## 貢献

コントリビューション歓迎です。詳細は [CONTRIBUTING.md](./CONTRIBUTING.md) と [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) を参照してください。

