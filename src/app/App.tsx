import { useState, useEffect } from 'react';
import ArticleList from './components/ArticleList';
import ArticleDetail from './components/ArticleDetail';
import { initializeDatabaseWithMockData } from './utils/initData';
import { getArticles } from './api/client';

export default function App() {
  const [currentView, setCurrentView] = useState<'list' | 'detail' | 'init'>('init');
  const [selectedArticleId, setSelectedArticleId] = useState<number | null>(null);
  const [initStatus, setInitStatus] = useState<'checking' | 'initializing' | 'ready' | 'error'>('checking');
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    checkAndInitializeData();
  }, []);

  const checkAndInitializeData = async () => {
    try {
      setInitStatus('checking');

      const articles = await getArticles();

      if (articles.length === 0) {
        setInitStatus('initializing');
        await initializeDatabaseWithMockData();
      }

      setInitStatus('ready');
      setCurrentView('list');
    } catch (error) {
      console.error('数据初始化检查失败:', error);
      setInitStatus('error');
      setErrorMessage(error instanceof Error ? error.message : '数据初始化失败');
    }
  };

  const handleArticleClick = (id: number) => {
    setSelectedArticleId(id);
    setCurrentView('detail');
  };

  const handleBack = () => {
    setCurrentView('list');
    setSelectedArticleId(null);
  };

  if (currentView === 'init') {
    return (
      <div className="size-full overflow-auto flex items-center justify-center bg-gray-50">
        <div className="text-center">
          {initStatus === 'checking' && (
            <div>
              <div className="text-lg text-gray-600 mb-2">检查数据库...</div>
              <div className="text-sm text-gray-400">正在验证数据完整性</div>
            </div>
          )}
          {initStatus === 'initializing' && (
            <div>
              <div className="text-lg text-blue-600 mb-2">初始化数据库...</div>
              <div className="text-sm text-gray-400">正在导入文章和词汇数据</div>
            </div>
          )}
          {initStatus === 'error' && (
            <div>
              <div className="text-lg text-red-600 mb-4">初始化失败</div>
              <div className="text-sm text-gray-600 mb-4">{errorMessage}</div>
              <button
                onClick={checkAndInitializeData}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                重试
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="size-full overflow-auto">
      {currentView === 'list' ? (
        <ArticleList onArticleClick={handleArticleClick} />
      ) : (
        selectedArticleId && (
          <ArticleDetail articleId={selectedArticleId} onBack={handleBack} />
        )
      )}
    </div>
  );
}