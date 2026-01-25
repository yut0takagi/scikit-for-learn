import React from 'react';
import { Link } from 'react-router-dom';
import { Book, Github, Twitter, Mail } from 'lucide-react';

export function Footer() {
  const isExternal = (href: string) => href.startsWith('http');

  const links = {
    resources: [
      { name: '公式ドキュメント', href: 'https://scikit-learn.org/stable/' },
      { name: 'チュートリアル', href: '#tutorial' },
      //{ name: 'API リファレンス', href: '#api-reference' },
      { name: 'よくある質問', href: '#faq' },
    ],
    community: [
      { name: 'GitHub', href: 'https://github.com/scikit-learn/scikit-learn' },
      { name: 'ディスカッション', href: 'https://github.com/scikit-learn/scikit-learn/discussions' },
      { name: '貢献する', href: 'https://scikit-learn.org/stable/developers/contributing.html' },
    ],
    about: [
      { name: 'このサイトについて', href: '/about' },
      { name: 'ライセンス', href: '/license' },
      { name: 'プライバシー', href: '/privacy' },
      { name: 'お問い合わせ', href: '/contact' },
    ],
  };

  return (
    <footer className="bg-slate-900 text-slate-300 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Book className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-white">scikit-learn ガイド</h3>
                <p className="text-xs text-slate-400">機械学習を始めよう</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 mb-4">
              Python機械学習ライブラリscikit-learnの使い方を日本語で分かりやすく解説します。
            </p>
            <div className="flex gap-3">
              <a
                href="https://github.com/yut0takagi/scikit-for-learn"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">リソース</h4>
            <ul className="space-y-2">
              {links.resources.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target={isExternal(link.href) ? "_blank" : undefined}
                    rel={isExternal(link.href) ? "noopener noreferrer" : undefined}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">コミュニティ</h4>
            <ul className="space-y-2">
              {links.community.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target={isExternal(link.href) ? "_blank" : undefined}
                    rel={isExternal(link.href) ? "noopener noreferrer" : undefined}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">About</h4>
            <ul className="space-y-2">
              {links.about.map((link) => (
                <li key={link.name}>
                  {isExternal(link.href) ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm hover:text-white transition-colors"
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link to={link.href} className="text-sm hover:text-white transition-colors">
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-400">
              © 2026 scikit-learn ガイド. All rights reserved.
            </p>
            <p className="text-sm text-slate-400">
              scikit-learnは BSD ライセンスの下で公開されています
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
