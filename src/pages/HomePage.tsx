import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import { supabase, Article, Video, CATEGORIES } from "../lib/supabase";
import ArticleCard from "../components/ArticleCard";
import VideoCard from "../components/VideoCard";

interface HomePageProps {
  onArticleClick: (article: Article) => void;
  onVideoClick: (video: Video) => void;
}

export default function HomePage({ onArticleClick, onVideoClick }: HomePageProps) {
  const [topArticles, setTopArticles] = useState<Article[]>([]);
  const [popularArticles, setPopularArticles] = useState<Article[]>([]);
  const [videos, setVideos] = useState<Video[]>([]);
  const [categoryArticles, setCategoryArticles] = useState<Record<string, Article[]>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    loadContent();
  }, []);

  const loadContent = async () => {
    setLoading(true);

    const { data: articlesData } = await supabase
      .from("articles")
      .select("*")
      .lte("published_at", new Date().toISOString())
      .order("published_at", { ascending: false })
      .limit(20);

    const { data: videosData } = await supabase
      .from("videos")
      .select("*")
      .order("published_at", { ascending: false })
      .limit(4);

    if (articlesData) {
      setTopArticles(articlesData.slice(0, 3));
      setPopularArticles(articlesData.slice(3, 8));

      const grouped: Record<string, Article[]> = {};
      CATEGORIES.forEach((category) => {
        grouped[category] = articlesData
          .filter((a) => a.category === category)
          .slice(0, 3);
      });
      setCategoryArticles(grouped);
    }

    if (videosData) {
      setVideos(videosData);
    }

    setLoading(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-xl text-gray-600">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ✅ SECTION TOP HEADLINES */}
      <section className="bg-[#2785B2] text-white py-16 mt-10">
        <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8 items-start">
          {/* 📰 3 ARTICLES À GAUCHE */}
          <div className="md:col-span-2 grid md:grid-cols-2 gap-4">
            {topArticles[0] && (
              <div
                className="md:row-span-2 relative rounded-xl overflow-hidden shadow-lg cursor-pointer transform transition hover:scale-[1.02]"
                onClick={() => onArticleClick(topArticles[0])}
              >
                <img
                  src={topArticles[0].main_image}
                  alt={topArticles[0].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-4">
                  <span className="text-sm text-gray-200">
                    {topArticles[0].category}
                  </span>
                  <h3 className="text-lg font-bold leading-snug">
                    {topArticles[0].title}
                  </h3>
                  <p className="text-sm text-gray-300 mt-1">
                    {new Date(topArticles[0].created_at).toLocaleDateString("fr-FR", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            )}

            {topArticles.slice(1, 3).map((article) => (
              <div
                key={article.id}
                className="relative rounded-xl overflow-hidden shadow-md cursor-pointer hover:scale-[1.03] transition"
                onClick={() => onArticleClick(article)}
              >
                <img
                  src={article.main_image}
                  alt={article.title}
                  className="w-full h-40 object-cover"
                />
                <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-3">
                  <span className="text-xs text-gray-300">{article.category}</span>
                  <h3 className="text-sm font-semibold leading-tight">{article.title}</h3>
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(article.created_at).toLocaleDateString("fr-FR", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 📋 LISTE À DROITE */}
          <div>
            <h2 className="text-xl font-bold mb-4">Top Headlines</h2>
            <ul className="space-y-3 text-sm">
              {popularArticles.map((article) => (
                <li
                  key={article.id}
                  className="hover:underline hover:text-blue-100 cursor-pointer transition"
                  onClick={() => onArticleClick(article)}
                >
                  • {article.title}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ✅ DERNIÈRES ACTUALITÉS */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-gray-800">Dernières Actualités</h2>
          <button className="flex items-center gap-2 text-white bg-[#2785B2] hover:bg-[#1b6f8f] px-4 py-2 rounded-full transition">
            Voir Plus <ChevronRight size={20} />
          </button>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topArticles.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              onClick={() => onArticleClick(article)}
            />
          ))}
        </div>
      </section>

      {/* ✅ VIDÉOS */}
      {videos.length > 0 && (
        <section className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-800">Vidéos</h2>
            <button className="flex items-center gap-2 text-white bg-[#2785B2] hover:bg-[#1b6f8f] px-4 py-2 rounded-full transition">
              Voir Plus <ChevronRight size={20} />
            </button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {videos.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
                onClick={() => onVideoClick(video)}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
