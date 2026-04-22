# 🚀 AI英读助理 - 完整设置指南

## ✅ 已完成的工作

### 1. 后端 API 开发
已在 `supabase/functions/server/index.tsx` 中创建完整的 RESTful API：

**文章管理**
- ✅ `GET /articles` - 获取所有文章列表
- ✅ `GET /articles/:id` - 获取单篇文章详情
- ✅ `POST /articles` - 创建新文章

**单词查询**
- ✅ `GET /words/:word` - 查询单词定义
- ✅ `POST /words` - 添加单词定义

**句子解析**
- ✅ `POST /sentences/analyze` - 获取句子语法解析
- ✅ `POST /sentences` - 添加句子解析

**数据初始化**
- ✅ `POST /init-data` - 批量导入初始数据

### 2. 前端开发
所有组件已替换为真实 API 调用，不再使用 mock 数据：

**核心组件**
- ✅ `ArticleList.tsx` - 文章列表（从 API 加载）
- ✅ `ArticleDetail.tsx` - 文章详情（动态查词、句子解析）
- ✅ `WordDrawer.tsx` - 单词查询弹窗
- ✅ `SentenceDrawer.tsx` - 句子解析弹窗
- ✅ `App.tsx` - 自动数据初始化流程

**API 客户端**
- ✅ `api/client.ts` - 完整的 API 调用封装
- ✅ `utils/initData.ts` - 数据初始化工具

### 3. 数据库设计
使用 Supabase KV Store，数据结构：

```
数据存储 Key 规范：
├── articles:list        → [1, 2, 3, 4, 5, 6]
├── article:1            → 文章1完整数据
├── article:2            → 文章2完整数据
├── ...
├── word:climate         → "climate"单词定义
├── word:pressing        → "pressing"单词定义
├── ...
└── sentence:{句子}      → 句子语法解析
```

### 4. 自动化流程
应用启动时的智能初始化：

```
用户打开应用
    ↓
检查数据库是否有数据
    ↓
如果为空 → 自动导入 6 篇文章 + 所有单词 + 句子解析
    ↓
加载完成，显示文章列表
```

---

## 🎯 下一步操作（重要！）

### ⚠️ 必须完成：部署后端 Edge Function

**当前状态**: 后端代码已写好，但尚未部署到 Supabase 服务器

**如何部署**:

1. **打开设置页面**
   - 在 Figma Make 界面中找到设置按钮
   - 或访问应用的设置/配置页面

2. **找到 Supabase 配置区域**
   - 寻找 "Supabase" 或 "Edge Functions" 相关选项

3. **点击部署按钮**
   - 按钮可能显示为 "Deploy Edge Function" 或 "部署"
   - 点击后等待部署完成（通常 1-2 分钟）

4. **等待部署成功提示**
   - 看到 "部署成功" 或 "Deployment successful" 即可

### ✅ 验证部署成功

部署完成后，刷新应用页面，您应该看到：

1. **初始化界面**（首次运行）
   - "检查数据库..." → "初始化数据库..." → 完成

2. **文章列表页面**
   - 双列显示 6 篇文章
   - 每篇文章显示标题、副标题、标签、词数

3. **测试核心功能**
   - 点击文章 → 进入阅读页面
   - 点击单词（如 "climate"）→ 弹出定义窗口
   - 长按句子（1秒）→ 弹出语法解析

---

## 📊 数据概览

应用包含以下初始数据：

### 文章数据（6篇）
| ID | 难度 | 标题 | 词数 |
|----|------|------|------|
| 1 | 四级 | The Impact of Climate Change on Marine Ecosystems | 350词 |
| 2 | 六级 | Artificial Intelligence in Modern Healthcare | 420词 |
| 3 | 考研 | The Psychology of Decision Making | 380词 |
| 4 | 雅思 | Sustainable Urban Development | 400词 |
| 5 | 托福 | The Evolution of Digital Communication | 365词 |
| 6 | 高中 | The Importance of Sleep | 330词 |

### 词汇数据（13个重点词汇）
- climate, pressing, significant, alarming
- revolutionizing, unprecedented, surpassing
- cognitive, phenomenon, sustainable
- fundamentally, essential, 等

### 句子解析（6个典型句型）
涵盖：
- 主系表结构 + 定语从句
- 现在进行时 + 方式状语
- 现在完成时 + 宾语从句
- 条件状语 + 不定式

---

## 🔧 故障排查

### 问题1: 应用一直显示"检查数据库..."

**原因**: Edge Function 未部署

**解决方案**:
1. 检查浏览器控制台（F12）是否有网络错误
2. 确认已在设置页面部署 Edge Function
3. 如果已部署，尝试重新部署

### 问题2: 点击单词没有弹出定义

**原因**: 数据未正确初始化

**解决方案**:
1. 刷新页面重新触发初始化
2. 检查浏览器控制台错误信息
3. 确认该单词在词汇表中（参考上方词汇列表）

### 问题3: API 请求失败（Network Error）

**原因**: CORS 或 Edge Function 问题

**解决方案**:
1. 确认 Edge Function 已成功部署
2. 检查 Supabase 项目状态
3. 查看浏览器控制台详细错误信息

---

## 📝 技术架构总结

```
┌─────────────────────────────────────────────┐
│           浏览器 (React 应用)                │
│  ┌─────────────────────────────────────┐   │
│  │  ArticleList / ArticleDetail        │   │
│  │  ↓                                   │   │
│  │  API Client (src/app/api/client.ts) │   │
│  └─────────────────────────────────────┘   │
└──────────────────┬──────────────────────────┘
                   │ HTTPS + Bearer Token
                   ↓
┌─────────────────────────────────────────────┐
│    Supabase Edge Function (Hono Server)    │
│  ┌─────────────────────────────────────┐   │
│  │  /articles, /words, /sentences      │   │
│  │  ↓                                   │   │
│  │  KV Store Client                     │   │
│  └─────────────────────────────────────┘   │
└──────────────────┬──────────────────────────┘
                   │
                   ↓
┌─────────────────────────────────────────────┐
│      Supabase KV Store (PostgreSQL)        │
│                                             │
│  articles:list, article:{id}                │
│  word:{word}, sentence:{sentence}           │
└─────────────────────────────────────────────┘
```

---

## 🎉 完成后您将拥有

✅ 完全可用的英语学习 Web 应用  
✅ 真实数据库支持，无需 mock 数据  
✅ 完整的前后端分离架构  
✅ 可扩展的数据结构（可添加更多文章/单词）  
✅ 响应式设计，支持各种屏幕尺寸  

---

## 📚 后续扩展建议

1. **添加更多文章**: 使用 `POST /articles` API
2. **扩展词汇库**: 使用 `POST /words` API
3. **添加用户认证**: 参考 Supabase Auth 文档
4. **实现学习进度追踪**: 添加新的 API 端点
5. **支持音频播放**: 集成真实的 TTS 服务

需要帮助？查看 `README.md` 和 `DEPLOYMENT.md` 获取更多信息。
