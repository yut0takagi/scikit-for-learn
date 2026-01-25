# Google Colab 連携（実践チュートリアル）

記事ページの末尾に、Google Colab へのリンクブロックを表示できます。Notebook を Colab で開いて実行・編集する前提の運用です。

## 使い方

1) Colab用のNotebookを用意して、リポジトリで参照可能なURLを決めます。
   - 例: GitHub上の `.ipynb` へのURL
   - 例: 共有リンク（Organizationのポリシーに合わせてください）

2) `project/data/colab.ts` に記事ID→URLのマッピングを追加します。

```ts
// project/data/colab.ts
export const colabLinks: Record<string, string> = {
  'logistic-regression': 'https://colab.research.google.com/github/<user>/<repo>/blob/main/notebooks/logistic_regression.ipynb',
  // 'ridge-regression': 'https://...'
}
```

3) 記事詳細ページ（`/algorithms/:id`）に、対応するIDのURLがある場合、
   「実践チュートリアル」セクションに Colab へのリンクブロックが表示されます。

## カスタマイズ

- 文言/見た目を変える: `project/components/ColabLinkBlock.tsx` を編集。
- 表示位置: `project/components/ArticleView.tsx` の該当セクションを移動。
- IDの出所: 記事IDは `project/content/articles/<id>.md` のファイル名（および front matter の id）です。

## 備考

- Notebookそのものは本リポジトリに含めなくても構いませんが、GitHub Pages とパス整合を取る場合はGitHub上の `.ipynb` へのURLを推奨します。
- 以前の「チュートリアルMarkdown埋め込み」は廃止し、Colabでの実行に一本化しました。
