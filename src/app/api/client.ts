import { projectId, publicAnonKey } from '/utils/supabase/info';

const BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-c19012d0`;

async function apiRequest(endpoint: string, options: RequestInit = {}) {
  const url = `${BASE_URL}${endpoint}`;

  const headers = {
    'Authorization': `Bearer ${publicAnonKey}`,
    'Content-Type': 'application/json',
    ...options.headers,
  };

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || `API请求失败: ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error(`API请求错误 [${endpoint}]:`, error);
    throw error;
  }
}

// ========== 文章相关API ==========

export async function getArticles() {
  const response = await apiRequest('/articles');
  return response.data;
}

export async function getArticleById(id: number) {
  const response = await apiRequest(`/articles/${id}`);
  return response.data;
}

export async function createArticle(article: any) {
  const response = await apiRequest('/articles', {
    method: 'POST',
    body: JSON.stringify(article),
  });
  return response.data;
}

// ========== 单词定义相关API ==========

export async function getWordDefinition(word: string) {
  const response = await apiRequest(`/words/${word.toLowerCase()}`);
  return response.data;
}

export async function createWordDefinition(wordData: any) {
  const response = await apiRequest('/words', {
    method: 'POST',
    body: JSON.stringify(wordData),
  });
  return response.data;
}

// ========== 句子解析相关API ==========

export async function getSentenceAnalysis(sentence: string) {
  const response = await apiRequest('/sentences/analyze', {
    method: 'POST',
    body: JSON.stringify({ sentence }),
  });
  return response.data;
}

export async function createSentenceAnalysis(sentence: string, analysis: string) {
  const response = await apiRequest('/sentences', {
    method: 'POST',
    body: JSON.stringify({ sentence, analysis }),
  });
  return response.data;
}

// ========== 数据初始化API ==========

export async function initializeData(data: {
  articles?: any[];
  words?: Record<string, any>;
  sentences?: Record<string, string>;
}) {
  const response = await apiRequest('/init-data', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  return response;
}
