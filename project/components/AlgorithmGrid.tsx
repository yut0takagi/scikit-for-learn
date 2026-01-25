import React, { useMemo, useState } from 'react';
import { Brain, Search } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { algorithmArticles } from '../data/articles-md';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Input } from './ui/input';

interface AlgorithmGridProps {
  onArticleSelect: (id: string) => void;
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

export function AlgorithmGrid({ onArticleSelect }: AlgorithmGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [query, setQuery] = useState('');

  const filteredArticles = useMemo(() => {
    const base = selectedCategory === 'all'
      ? algorithmArticles
      : algorithmArticles.filter(article => article.category === selectedCategory);
    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter((a) =>
      a.title.toLowerCase().includes(q) ||
      a.description.toLowerCase().includes(q) ||
      (a.overview ?? '').toLowerCase().includes(q)
    );
  }, [selectedCategory, query]);

  const sortedArticles = useMemo(() => {
    const rank: Record<string, number> = { '初級': 0, '中級': 1, '上級': 2 };
    return [...filteredArticles].sort((a, b) => {
      const da = rank[a.difficulty] ?? 99;
      const db = rank[b.difficulty] ?? 99;
      if (da !== db) return da - db;
      // tie-breaker: title (locale compare for Japanese)
      return a.title.localeCompare(b.title, 'ja');
    });
  }, [filteredArticles]);

  return (
    <section id="algorithms" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-50 rounded-full mb-4">
            <Brain className="w-4 h-4 text-purple-600" />
            <span className="text-sm text-purple-700">学習ライブラリ</span>
          </div>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            手法別ガイド
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            各機械学習手法の詳しい解説、使い方、実践例を確認できます
          </p>
        </div>

        {/* Search */}
        <div className="max-w-3xl mx-auto mb-10">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="アルゴリズムを検索（タイトル・説明）"
              aria-label="アルゴリズムを検索"
              className="pl-11 h-12 text-base"
            />
          </div>
        </div>

        <Tabs defaultValue="all" className="w-full" onValueChange={setSelectedCategory}>
          <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-4 mb-12">
            <TabsTrigger value="all">すべて</TabsTrigger>
            <TabsTrigger value="classification">分類</TabsTrigger>
            <TabsTrigger value="regression">回帰</TabsTrigger>
            <TabsTrigger value="clustering">クラスタリング</TabsTrigger>
          </TabsList>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedArticles.map((article) => (
              <Card
                key={article.id}
                className="cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden group"
                onClick={() => onArticleSelect(article.id)}
              >
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <ImageWithFallback
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3">
                    <Badge className={difficultyColors[article.difficulty]}>
                      {article.difficulty}
                    </Badge>
                  </div>
                </div>
                
                <CardHeader>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <CardTitle className="text-xl">{article.title}</CardTitle>
                    <Badge variant="outline" className="text-xs">
                      {categoryLabels[article.category]}
                    </Badge>
                  </div>
                  <CardDescription className="line-clamp-2">
                    {article.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-slate-500">
                    <span>📖 {article.readTime}</span>
                    <span className="text-blue-600 group-hover:text-blue-700 font-medium">
                      詳しく見る →
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Tabs>

        {filteredArticles.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-500">該当する記事がありません</p>
          </div>
        )}
      </div>
    </section>
  );
}
