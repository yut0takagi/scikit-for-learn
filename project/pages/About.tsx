import React from 'react'

export default function AboutPage() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-4xl font-bold text-slate-900">このサイトについて</h1>
        <p className="text-slate-700 leading-relaxed">
          このサイトは、scikit-learn をこれから学ぶ人・使いこなしたい人向けに、
          基礎から実践まで日本語でわかりやすくまとめたガイドです。手法の解説、
          使い方、実践例、ヒントを一貫したデザインで提供します。
        </p>
        <p className="text-slate-700 leading-relaxed">
          記事は Markdown で管理され、サイト内のデザインコンポーネントに
          自動で整形・反映されます。
        </p>
      </div>
    </section>
  )
}

