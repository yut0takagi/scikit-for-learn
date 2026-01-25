import React from 'react'

export default function ContactPage() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-4xl font-bold text-slate-900">お問い合わせ</h1>
        <p className="text-slate-700 leading-relaxed">
          ご意見・ご要望・不具合報告は GitHub Issues またはメールでお寄せください。
        </p>
        <ul className="list-disc pl-6 space-y-2 text-slate-700">
          <li>
            GitHub: <a className="text-blue-600 underline" href="https://github.com/yut0takagi/scikit-for-learn/issues" target="_blank" rel="noopener noreferrer">Issues</a>
          </li>
          <li>
            メール: <a className="text-blue-600 underline" href="mailto:yutotakagi.for.business@gmail.com">yutotakagi.for.business@gmail.com</a>
          </li>
        </ul>
      </div>
    </section>
  )
}

