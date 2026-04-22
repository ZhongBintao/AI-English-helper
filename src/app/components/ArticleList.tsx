import { useState, useEffect } from 'react';
import { getArticles } from '../api/client';
import { difficultyColors } from '../data/mockData';

interface ArticleListProps {
  onArticleClick: (id: number) => void;
}

export default function ArticleList({ onArticleClick }: ArticleListProps) {
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getArticles();
      setArticles(data);
    } catch (err) {
      console.error('加载文章失败:', err);
      setError('加载失败');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">加载中...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-red-500">{error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-6">
        <h1 className="text-xl font-semibold mb-6">AI英读助理</h1>

        <div className="grid grid-cols-2 gap-4">
          {articles.map((article) => (
            <div
              key={article.id}
              onClick={() => onArticleClick(article.id)}
              className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            >
              <h3 className="text-sm font-medium mb-2 line-clamp-2 min-h-[2.5rem]">
                {article.title}
              </h3>

              <p className="text-xs text-gray-600 mb-3 line-clamp-2">
                {article.subtitle}
              </p>

              {article.tags.length > 0 && (
                <div className="flex gap-2 mb-3 overflow-x-auto no-scrollbar">
                  {article.tags.slice(0, 3).map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 rounded text-xs whitespace-nowrap flex-shrink-0"
                      style={{
                        backgroundColor: difficultyColors[tag as keyof typeof difficultyColors] || '#9E9E9E',
                        color: 'white',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="text-xs text-gray-500">
                {article.wordCount}词
              </div>
            </div>
          ))}
        </div>

        {articles.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            敬请期待
          </div>
        )}
      </div>
    </div>
  );
}
