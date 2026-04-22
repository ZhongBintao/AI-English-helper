import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-c19012d0/health", (c) => {
  return c.json({ status: "ok" });
});

// ========== 文章相关接口 ==========

// 获取所有文章列表
app.get("/make-server-c19012d0/articles", async (c) => {
  try {
    const articleIds = await kv.get("articles:list") || [];
    const articles = [];

    for (const id of articleIds) {
      const article = await kv.get(`article:${id}`);
      if (article) {
        articles.push(article);
      }
    }

    return c.json({ success: true, data: articles });
  } catch (error) {
    console.log(`Error fetching articles list: ${error}`);
    return c.json({ success: false, error: error.message }, 500);
  }
});

// 获取单篇文章详情
app.get("/make-server-c19012d0/articles/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const article = await kv.get(`article:${id}`);

    if (!article) {
      return c.json({ success: false, error: "文章未找到" }, 404);
    }

    return c.json({ success: true, data: article });
  } catch (error) {
    console.log(`Error fetching article ${c.req.param("id")}: ${error}`);
    return c.json({ success: false, error: error.message }, 500);
  }
});

// 创建新文章
app.post("/make-server-c19012d0/articles", async (c) => {
  try {
    const article = await c.req.json();

    if (!article.id) {
      return c.json({ success: false, error: "文章ID不能为空" }, 400);
    }

    await kv.set(`article:${article.id}`, article);

    const articleIds = await kv.get("articles:list") || [];
    if (!articleIds.includes(article.id)) {
      articleIds.push(article.id);
      await kv.set("articles:list", articleIds);
    }

    return c.json({ success: true, data: article });
  } catch (error) {
    console.log(`Error creating article: ${error}`);
    return c.json({ success: false, error: error.message }, 500);
  }
});

// ========== 单词定义相关接口 ==========

// 获取单词定义
app.get("/make-server-c19012d0/words/:word", async (c) => {
  try {
    const word = c.req.param("word").toLowerCase();
    const definition = await kv.get(`word:${word}`);

    if (!definition) {
      return c.json({ success: false, error: "单词定义未找到" }, 404);
    }

    return c.json({ success: true, data: definition });
  } catch (error) {
    console.log(`Error fetching word definition for ${c.req.param("word")}: ${error}`);
    return c.json({ success: false, error: error.message }, 500);
  }
});

// 创建单词定义
app.post("/make-server-c19012d0/words", async (c) => {
  try {
    const wordData = await c.req.json();

    if (!wordData.word) {
      return c.json({ success: false, error: "单词不能为空" }, 400);
    }

    const word = wordData.word.toLowerCase();
    await kv.set(`word:${word}`, wordData);

    return c.json({ success: true, data: wordData });
  } catch (error) {
    console.log(`Error creating word definition: ${error}`);
    return c.json({ success: false, error: error.message }, 500);
  }
});

// ========== 句子解析相关接口 ==========

// 获取句子解析
app.post("/make-server-c19012d0/sentences/analyze", async (c) => {
  try {
    const { sentence } = await c.req.json();

    if (!sentence) {
      return c.json({ success: false, error: "句子不能为空" }, 400);
    }

    // 使用句子内容生成简单hash作为key
    const sentenceKey = `sentence:${sentence.trim()}`;
    const analysis = await kv.get(sentenceKey);

    if (!analysis) {
      return c.json({ success: false, error: "句子解析未找到" }, 404);
    }

    return c.json({ success: true, data: analysis });
  } catch (error) {
    console.log(`Error fetching sentence analysis: ${error}`);
    return c.json({ success: false, error: error.message }, 500);
  }
});

// 创建句子解析
app.post("/make-server-c19012d0/sentences", async (c) => {
  try {
    const { sentence, analysis } = await c.req.json();

    if (!sentence || !analysis) {
      return c.json({ success: false, error: "句子和解析不能为空" }, 400);
    }

    const sentenceKey = `sentence:${sentence.trim()}`;
    await kv.set(sentenceKey, analysis);

    return c.json({ success: true, data: { sentence, analysis } });
  } catch (error) {
    console.log(`Error creating sentence analysis: ${error}`);
    return c.json({ success: false, error: error.message }, 500);
  }
});

// ========== 数据初始化接口 ==========

// 批量初始化数据
app.post("/make-server-c19012d0/init-data", async (c) => {
  try {
    const { articles, words, sentences } = await c.req.json();

    // 初始化文章
    if (articles && Array.isArray(articles)) {
      const articleIds = articles.map((a: any) => a.id);
      await kv.set("articles:list", articleIds);

      for (const article of articles) {
        await kv.set(`article:${article.id}`, article);
      }
    }

    // 初始化单词定义
    if (words && typeof words === 'object') {
      for (const [word, definition] of Object.entries(words)) {
        await kv.set(`word:${word.toLowerCase()}`, definition);
      }
    }

    // 初始化句子解析
    if (sentences && typeof sentences === 'object') {
      for (const [sentence, analysis] of Object.entries(sentences)) {
        await kv.set(`sentence:${sentence.trim()}`, analysis);
      }
    }

    return c.json({
      success: true,
      message: "数据初始化成功",
      stats: {
        articles: articles?.length || 0,
        words: Object.keys(words || {}).length,
        sentences: Object.keys(sentences || {}).length
      }
    });
  } catch (error) {
    console.log(`Error initializing data: ${error}`);
    return c.json({ success: false, error: error.message }, 500);
  }
});

Deno.serve(app.fetch);