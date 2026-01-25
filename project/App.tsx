import React from 'react';
import { Routes, Route, useLocation, useNavigate, useParams } from 'react-router-dom';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AlgorithmGrid } from './components/AlgorithmGrid';
import { ArticleView } from './components/ArticleView';
import { colabLinks } from './data/colab';
import { Footer } from './components/Footer';
import { algorithmArticles } from './data/articles-md';
import AboutPage from './pages/About';
import LicensePage from './pages/License';
import PrivacyPage from './pages/Privacy';
import ContactPage from './pages/Contact';

function HomePage() {
  const navigate = useNavigate();
  return (
    <>
      <Hero />
      <AlgorithmGrid onArticleSelect={(id) => {
        navigate(`/algorithms/${id}`);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }} />
    </>
  );
}

function ArticlePage() {
  const { id } = useParams<{ id: string }>();
  const article = algorithmArticles.find((a) => a.id === id);
  if (!article) {
    return (
      <div className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">記事が見つかりません</h2>
          <p className="text-slate-600">URL が正しいかご確認ください。</p>
        </div>
      </div>
    );
  }
  const colabUrl = id ? colabLinks[id] : undefined;
  return <ArticleView article={article} colabUrl={colabUrl} />;
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const onDetail = location.pathname.startsWith('/algorithms/');

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Header onBackToGrid={onDetail ? () => navigate('/') : undefined} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/algorithms/:id" element={<ArticlePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/license" element={<LicensePage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
    </div>
  );
}
