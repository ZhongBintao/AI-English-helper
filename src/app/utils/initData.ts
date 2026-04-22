import { articles, wordDefinitions, sentenceAnalysis } from '../data/mockData';
import { initializeData } from '../api/client';

export async function initializeDatabaseWithMockData() {
  try {
    console.log('开始初始化数据库...');

    const result = await initializeData({
      articles: articles,
      words: wordDefinitions,
      sentences: sentenceAnalysis,
    });

    console.log('数据库初始化成功:', result);
    return result;
  } catch (error) {
    console.error('数据库初始化失败:', error);
    throw error;
  }
}
