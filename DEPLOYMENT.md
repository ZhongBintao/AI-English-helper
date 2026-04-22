# AI英读助理 - 部署说明

## 项目架构

本项目是一个完整的全栈应用：
- **前端**: React + Tailwind CSS
- **后端**: Supabase Edge Functions (Hono)
- **数据库**: Supabase KV Store

## 部署步骤

### 1. 部署后端 Edge Function

**重要**: 必须先部署后端API，前端才能正常工作。

1. 打开 Figma Make 设置页面
2. 找到 Supabase 设置区域
3. 点击 **"Deploy Edge Function"** 按钮
4. 等待部署完成（通常需要1-2分钟）

### 2. 数据初始化

前端应用会在首次加载时自动执行以下操作：
1. 检查数据库是否已有数据
2. 如果数据库为空，自动导入mock数据
3. 导入内容包括：
   - 6篇英语文章（涵盖高中/四六级/考研/雅思/托福）
   - 所有单词定义（含音标、释义、例句）
   - 所有句子语法解析

### 3. 验证部署

部署完成后，打开应用会看到：
1. 初始化界面（如果是首次运行）
2. 文章列表页面（双列布局）
3. 点击文章可查看详情
4. 点击单词可查看定义
5. 长按句子可查看语法解析

## API 端点

所有API端点都位于: `https://{projectId}.supabase.co/functions/v1/make-server-c19012d0`

### 文章相关
- `GET /articles` - 获取所有文章
- `GET /articles/:id` - 获取单篇文章
- `POST /articles` - 创建新文章

### 单词相关
- `GET /words/:word` - 获取单词定义
- `POST /words` - 创建单词定义

### 句子相关
- `POST /sentences/analyze` - 获取句子解析
- `POST /sentences` - 创建句子解析

### 数据初始化
- `POST /init-data` - 批量初始化数据

## 数据结构

### 文章 (Article)
```typescript
{
  id: number
  title: string
  subtitle: string
  wordCount: number
  tags: string[]
  difficulty: string
  content: string
  audioUrl: string
  highlightedWords: string[]
}
```

### 单词定义 (WordDefinition)
```typescript
{
  word: string
  phonetic: string
  definition: string
  englishDefinition: string
  collocations: string[]
  examples: string[]
  audioUrl: string
}
```

### 句子解析 (SentenceAnalysis)
```typescript
{
  sentence: string
  analysis: string
}
```

## 数据存储方式

使用 Supabase KV Store，Key 设计如下：
- `articles:list` - 存储所有文章ID列表
- `article:{id}` - 存储单篇文章数据
- `word:{word}` - 存储单词定义
- `sentence:{sentence}` - 存储句子解析

## 本地开发

1. 确保已连接 Supabase 项目
2. 部署 Edge Function
3. 运行前端开发服务器（已自动运行）
4. 在浏览器中打开应用

## 故障排查

### 问题：应用一直显示"检查数据库..."
**原因**: Edge Function 未部署或部署失败
**解决**: 在设置页面重新部署 Edge Function

### 问题：点击单词/句子没有反应
**原因**: 数据未正确初始化
**解决**: 刷新页面重新触发自动初始化

### 问题：API请求失败
**原因**: CORS 或认证问题
**解决**: 检查浏览器控制台错误日志，确认 Edge Function 已正确部署

## 注意事项

1. **不要修改自动生成的文件**:
   - `supabase/functions/server/kv_store.tsx`
   - `utils/supabase/info.tsx`

2. **修改 server/index.tsx 后需要重新部署**:
   - 任何后端代码修改都需要在设置页面重新部署

3. **数据安全**:
   - 本项目不适合存储敏感个人信息
   - 所有API调用都使用公开的 Anon Key
