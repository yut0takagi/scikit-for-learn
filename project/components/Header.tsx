import React, { useState } from 'react';
import { Book, Menu, X, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';

export function Header({ onBackToGrid }: { onBackToGrid?: () => void }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: '手法ガイド', href: '#algorithms' },
  ];

  const isHashLink = (href: string) => href.startsWith('#');
  const base = (import.meta as any).env?.BASE_URL ?? '/';

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center gap-4">
            {onBackToGrid && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onBackToGrid}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">一覧に戻る</span>
              </Button>
            )}

            <a href={base}>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Book className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="font-bold text-xl text-slate-900">scikit-for-learn</h1>
                  <p className="text-xs text-slate-500">scikit-learnをLearnする。</p>
                </div>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {!onBackToGrid && navItems.map((item) => (
              isHashLink(item.href) ? (
                <a
                  key={item.name}
                  href={`${base}${item.href}`}
                  className="text-slate-600 hover:text-slate-900 transition-colors"
                >
                  {item.name}
                </a>
              ) : (
                <Link
                  key={item.name}
                  to={item.href}
                  className="text-slate-600 hover:text-slate-900 transition-colors"
                >
                  {item.name}
                </Link>
              )
            ))}
            <Button asChild className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
              <a href="https://github.com/yut0takagi/scikit-for-learn" target="_blank" rel="noopener noreferrer">GitHub</a>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-slate-900" />
            ) : (
              <Menu className="w-6 h-6 text-slate-900" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-200">
            <nav className="flex flex-col gap-4">
              {!onBackToGrid && navItems.map((item) => (
                isHashLink(item.href) ? (
                  <a
                    key={item.name}
                    href={`${base}${item.href}`}
                    className="text-slate-600 hover:text-slate-900 transition-colors px-2 py-1"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                ) : (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="text-slate-600 hover:text-slate-900 transition-colors px-2 py-1"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                )
              ))}
              <Button asChild className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 w-full">
                <a href="https://github.com/yut0takagi/scikit-for-learn" target="_blank" rel="noopener noreferrer">GitHub</a>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
