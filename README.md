# AI英读助理

一个基于 React + Supabase 的英语学习应用，提供精选文章阅读、智能查词和句子语法解析功能。

## 功能特点

### 📚 文章阅读
- 双列网格布局，支持上下左右滑动
- 按难度分类（高中/四六级/考研/雅思/托福）
- 显示文章标签、词数统计
- 生词高亮显示

### 📖 智能查词
- 点击任意单词即可查询
- 显示音标、中英文释义
- 提供常用搭配和例句
- 支持单词发音

### 🔍 句子解析
- 长按句子（1秒）触发解析
- 详细语法结构说明
- 句型、时态分析
- 固定搭配解释

### 🎧 全文听读
- 支持音频播放/暂停
- 断点续播功能
- 音频加载失败提示

## 技术栈

- **前端**: React 18 + TypeScript
- **样式**: Tailwind CSS v4
- **后端**: Supabase Edge Functions (Hono)
- **数据库**: Supabase KV Store
- **图标**: Lucide React

## 快速开始

### 1. 部署后端

⚠️ **必须先部署后端才能使用应用**

1. 打开 **Figma Make 设置页面**
2. 找到 **Supabase 设置**
3. 点击 **"Deploy Edge Function"**
4. 等待部署完成

### 2. 初始化数据

应用会在首次启动时自动：
- 检查数据库状态
- 导入示例文章和词汇
- 准备学习环境

### 3. 开始使用

- 浏览文章列表，选择感兴趣的文章
- 点击文章卡片进入阅读页面
- 点击单词查看定义
- 长按句子查看语法解析
- 点击耳机图标听读全文

## 项目结构

```
src/
├── app/
│   ├── api/
│   │   └── client.ts          # API 客户端
│   ├── components/
│   │   ├── ArticleList.tsx    # 文章列表
│   │   ├── ArticleDetail.tsx  # 文章详情
│   │   ├── WordDrawer.tsx     # 查词弹窗
│   │   └── SentenceDrawer.tsx # 句子解析弹窗
│   ├── data/
│   │   └── mockData.ts        # 初始数据
│   ├── utils/
│   │   └── initData.ts        # 数据初始化
│   └── App.tsx                # 主应用
├── styles/
│   └── theme.css              # 主题样式
└── utils/
    └── supabase/
        └── info.tsx           # Supabase 配置

supabase/
└── functions/
    └── server/
        ├── index.tsx          # API 路由
        └── kv_store.tsx       # 数据库客户端
```

## API 文档

详细的 API 文档请参考 [DEPLOYMENT.md](./DEPLOYMENT.md)

## 数据说明

### 内置文章
应用包含 6 篇不同难度的英语文章：
- 高中: The Importance of Sleep
- 四级: The Impact of Climate Change on Marine Ecosystems
- 六级: Artificial Intelligence in Modern Healthcare
- 考研: The Psychology of Decision Making
- 雅思: Sustainable Urban Development
- 托福: The Evolution of Digital Communication

### 词汇库
包含常见学术词汇的完整定义，支持：
- 音标标注
- 中英双语释义
- 常用搭配
- 例句展示

### 语法解析
针对文章中的重点句子提供：
- 句型结构分析
- 语法成分说明
- 时态解释
- 固定搭配

## 部署说明

完整的部署指南请查看 [DEPLOYMENT.md](./DEPLOYMENT.md)

## 注意事项

1. 修改后端代码后需要重新部署 Edge Function
2. 不要编辑自动生成的配置文件
3. 应用不适合存储敏感个人信息

## 许可证

MIT License
