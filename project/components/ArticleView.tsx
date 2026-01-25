import React, { useState } from 'react';
import { 
  CheckCircle, XCircle, Lightbulb, Code, Copy, Check, 
  Clock, BarChart3, Settings, TrendingUp, AlertCircle 
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { CodeBlock } from './ui/code-block';
import { ColabLinkBlock } from './ColabLinkBlock';
import { Math } from './ui/math';
import { Article } from '../data/articles';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ArticleViewProps {
  article: Article;
  colabUrl?: string;
}

const categoryLabels = {
  classification: '分類',
  regression: '回帰',
  clustering: 'クラスタリング',
  preprocessing: '前処理',
  ensemble: 'アンサンブル',
};

const difficultyColors = {
  '初級': 'bg-green-100 text-green-700 border-green-200',
  '中級': 'bg-yellow-100 text-yellow-700 border-yellow-200',
  '上級': 'bg-red-100 text-red-700 border-red-200',
};

export function ArticleView({ article, colabUrl }: ArticleViewProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <article className="max-w-4xl mx-auto">
        {/* ヘッダー画像 */}
        <div className="relative h-96 rounded-2xl overflow-hidden mb-8 shadow-xl">
          <ImageWithFallback
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <div className="flex items-center gap-3 mb-4">
              <Badge className={difficultyColors[article.difficulty]}>
                {article.difficulty}
              </Badge>
              <Badge variant="secondary">
                {categoryLabels[article.category]}
              </Badge>
              <span className="flex items-center gap-1 text-sm">
                <Clock className="w-4 h-4" />
                {article.readTime}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-3">
              {article.title}
            </h1>
            <p className="text-xl text-slate-200">
              {article.description}
            </p>
          </div>
        </div>

        {/* 概要 */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">概要</h2>
          <div className="prose prose-slate max-w-none">
            <p className="text-lg text-slate-700 leading-relaxed whitespace-pre-line">
              {article.overview}
            </p>
          </div>
        </section>

        {/* 理論 */}
        {article.theory && (
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">理論（数式）</h2>
            <div className="space-y-4">
              {renderTheory(article.theory)}
            </div>
          </section>
        )}

        <Separator className="my-12" />

        {/* いつ使うか */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-blue-600" />
            いつ使うか
          </h2>
          <Card className="border-2 border-blue-100 bg-blue-50/50">
            <CardContent className="pt-6">
              <ul className="space-y-3">
                {article.whenToUse.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* 長所と短所 */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <BarChart3 className="w-8 h-8 text-purple-600" />
            長所と短所
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-2 border-green-100 bg-green-50/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-700">
                  <CheckCircle className="w-5 h-5" />
                  長所
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {article.advantages.map((advantage, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span className="text-slate-700 text-sm">{advantage}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-amber-100 bg-amber-50/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-amber-700">
                  <AlertCircle className="w-5 h-5" />
                  短所
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {article.disadvantages.map((disadvantage, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-amber-600 mt-1">⚠</span>
                      <span className="text-slate-700 text-sm">{disadvantage}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="my-12" />

        {/* パラメータ */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <Settings className="w-8 h-8 text-slate-600" />
            主要なパラメータ
          </h2>
          <div className="space-y-4">
            {article.parameters.map((param, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">
                    <code className="text-blue-600 bg-blue-50 px-2 py-1 rounded">
                      {param.name}
                    </code>
                  </CardTitle>
                  {param.default && (
                    <CardDescription>
                      デフォルト値: <code className="text-slate-600">{param.default}</code>
                    </CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  <p className="text-slate-700">{param.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator className="my-12" />

        {/* 基本的なコード例 */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <Code className="w-8 h-8 text-green-600" />
            基本的な使い方
          </h2>
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle>コード例</CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleCopyCode(article.codeExample, 'basic')}
                >
                  {copiedCode === 'basic' ? (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      コピー済み
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-2" />
                      コピー
                    </>
                  )}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <CodeBlock code={article.codeExample} language="python" />
            </CardContent>
          </Card>
        </section>

        {/* 実践例 */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">実践的な例</h2>
          <Card className="border-2 border-purple-100 bg-gradient-to-br from-purple-50/50 to-blue-50/50">
            <CardHeader>
              <CardTitle className="text-2xl">{article.practicalExample.title}</CardTitle>
              <CardDescription className="text-base">
                {article.practicalExample.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleCopyCode(article.practicalExample.code, 'practical')}
                  className="absolute top-4 right-4 z-10"
                >
                  {copiedCode === 'practical' ? (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      コピー済み
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-2" />
                      コピー
                    </>
                  )}
                </Button>
                <CodeBlock code={article.practicalExample.code} language="python" />
              </div>
            </CardContent>
          </Card>
        </section>

        <Separator className="my-12" />

        {/* Tips */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <Lightbulb className="w-8 h-8 text-yellow-500" />
            実装のヒント
          </h2>
          <Card className="border-2 border-yellow-100 bg-yellow-50/50">
            <CardContent className="pt-6">
              <ul className="space-y-3">
                {article.tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Lightbulb className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{tip}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* 関連記事 */}
        {article.relatedArticles.length > 0 && (
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">関連する手法</h2>
            <div className="flex flex-wrap gap-3">
              {article.relatedArticles.map((relatedId) => (
                <Badge key={relatedId} variant="outline" className="px-4 py-2 cursor-pointer hover:bg-slate-100">
                  {relatedId}
                </Badge>
              ))}
            </div>
          </section>
        )}

        {/* Google Colab へのリンク */}
        {colabUrl && (
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">実践チュートリアル</h2>
            <ColabLinkBlock url={colabUrl} />
          </section>
        )}
      </article>
    </div>
  );
}

function renderTheory(src: string) {
  // Split into blocks separated by $$...$$ (multiline)
  const parts: Array<{ type: 'math' | 'text'; content: string }> = [];
  const re = /\$\$([\s\S]*?)\$\$/g;
  let lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src)) !== null) {
    const before = src.slice(lastIndex, m.index);
    if (before.trim()) {
      parts.push({ type: 'text', content: before.trim() });
    }
    parts.push({ type: 'math', content: m[1].trim() });
    lastIndex = re.lastIndex;
  }
  const after = src.slice(lastIndex);
  if (after.trim()) parts.push({ type: 'text', content: after.trim() });

  return parts.map((p, i) => {
    if (p.type === 'math') {
      return (
        <div key={`m-${i}`} className="overflow-x-auto">
          <Math expression={p.content} />
        </div>
      );
    }
    // Split text into paragraphs
    const paras = p.content.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
    return (
      <div key={`t-${i}`} className="prose prose-slate max-w-none">
        {paras.map((para, j) => (
          <p key={j} className="text-slate-700 leading-relaxed">
            {renderInlineMath(para)}
          </p>
        ))}
      </div>
    );
  });
}

function renderInlineMath(text: string) {
  const nodes: React.ReactNode[] = []
  let i = 0
  const n = text.length

  function findNextDollar(start: number) {
    for (let k = start; k < n; k++) {
      if (text[k] === '$' && (k === 0 || text[k - 1] !== '\\')) return k
    }
    return -1
  }

  while (i < n) {
    const start = findNextDollar(i)
    if (start === -1) {
      const tail = text.slice(i).replace(/\\\$/g, '$')
      if (tail) nodes.push(tail)
      break
    }
    // Handle possible '$$' (should be rare here). Treat as literal '$' and continue.
    if (text[start + 1] === '$') {
      const chunk = text.slice(i, start + 1).replace(/\\\$/g, '$')
      if (chunk) nodes.push(chunk)
      i = start + 1
      continue
    }
    const end = findNextDollar(start + 1)
    if (end === -1) {
      const rest = text.slice(i).replace(/\\\$/g, '$')
      if (rest) nodes.push(rest)
      break
    }
    const before = text.slice(i, start).replace(/\\\$/g, '$')
    if (before) nodes.push(before)
    const expr = text.slice(start + 1, end).trim()
    nodes.push(<Math key={`mi-${i}`} expression={expr} inline />)
    i = end + 1
  }
  return nodes
}
