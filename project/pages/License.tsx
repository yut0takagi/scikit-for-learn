import React from 'react'

export default function LicensePage() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-4xl font-bold text-slate-900">ライセンス</h1>
        <p className="text-slate-700 leading-relaxed">
          本サイトのコンテンツは、特に断りがない限り、オープンな利用を意図して公開されています。
          scikit-learn 自体は BSD ライセンスで配布されています。
        </p>
        <div className="bg-slate-50 border rounded-lg p-4">
          <p className="text-sm text-slate-600">
            注意: 本サイトに含まれる外部の引用・画像・コードは、それぞれのライセンスに従います。
          </p>
        </div>
      </div>
    </section>
  )
}

