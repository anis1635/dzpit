import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ArticleDetail from './pages/ArticleDetail';
import VideoDetail from './pages/VideoDetail';
import AdminDashboard from './pages/AdminDashboard';
import { Article, Video } from './lib/supabase';

type Page = 'home' | 'actualites' | 'rubriques' | 'videos' | 'article' | 'video' | 'admin';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

 const handleNavigate = (page: string) => {
  if (page === 'admin') {
    setCurrentPage('admin');
    return; // ⛔ Empêche la suite de s'exécuter
  }

  setCurrentPage(page as Page);
  setSelectedArticle(null);
  setSelectedVideo(null);
};


  const handleArticleClick = (article: Article) => {
    setSelectedArticle(article);
    setCurrentPage('article');
  };

  const handleVideoClick = (video: Video) => {
    setSelectedVideo(video);
    setCurrentPage('video');
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setSelectedArticle(null);
    setSelectedVideo(null);
  };

  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col">
        {currentPage !== 'admin' && (
          <Header onNavigate={handleNavigate} currentPage={currentPage} />
        )}

        <main className="flex-1">
          {currentPage === 'admin' && (
            <AdminDashboard onBack={handleBackToHome} />
          )}

          {currentPage === 'home' && (
            <HomePage
              onArticleClick={handleArticleClick}
              onVideoClick={handleVideoClick}
            />
          )}

          {currentPage === 'article' && selectedArticle && (
            <ArticleDetail
              article={selectedArticle}
              onBack={handleBackToHome}
            />
          )}

          {currentPage === 'video' && selectedVideo && (
            <VideoDetail
              video={selectedVideo}
              onBack={handleBackToHome}
            />
          )}

          {(currentPage === 'actualites' || currentPage === 'rubriques' || currentPage === 'videos') && (
            <div className="container mx-auto px-4 py-12">
              <h1 className="text-3xl font-bold text-gray-800 mb-6">
                {currentPage === 'actualites' && 'Dernières actualités'}
                {currentPage === 'rubriques' && 'Rubriques'}
                {currentPage === 'videos' && 'Vidéos'}
              </h1>
              <p className="text-gray-600">Cette page sera bientôt disponible.</p>
              <button
                onClick={handleBackToHome}
                className="mt-4 text-blue-600 hover:text-blue-800 font-semibold"
              >
                ← Retour à l'accueil
              </button>
            </div>
          )}
        </main>

        {currentPage !== 'admin' && <Footer />}
      </div>
    </AuthProvider>
  );
}

export default App;
