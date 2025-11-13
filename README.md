# 博客系统 - 作业项目

这是一个使用 React + Vite + Supabase 构建的现代化博客系统，满足作业要求：
- ✅ 至少 3 个独立页面（首页、分类页、文章详情页）
- ✅ 至少 3 个数据表（实际包含 6 个表：users, categories, tags, posts, post_tags, comments）
- ✅ 使用 Supabase 作为后端数据库
- ✅ 部署到 Netlify

## 项目结构

```
bushu/
├── src/
│   ├── pages/          # 页面组件
│   │   ├── Home.jsx    # 首页 - 显示最新文章列表
│   │   ├── Categories.jsx  # 分类页 - 按分类浏览文章
│   │   └── PostDetail.jsx  # 文章详情页 - 显示文章内容和评论
│   ├── lib/
│   │   └── supabase.js # Supabase 客户端配置
│   ├── App.jsx         # 主应用组件
│   └── main.jsx        # 应用入口
├── supabase/
│   └── schema.sql      # 数据库表结构定义
├── netlify.toml        # Netlify 部署配置
└── package.json        # 项目依赖
```

## 功能特性

1. **首页** - 展示最新发布的文章列表，包含标题、摘要、作者、分类、标签等信息
2. **分类页** - 按分类浏览文章，支持点击分类查看该分类下的所有文章
3. **文章详情页** - 显示完整文章内容、标签和评论

## 数据库设计

项目包含以下数据表：

1. **users** - 用户表
   - id (UUID)
   - username (用户名)
   - email (邮箱)
   - created_at, updated_at

2. **categories** - 分类表
   - id (UUID)
   - name (分类名称)
   - description (描述)
   - created_at, updated_at

3. **tags** - 标签表
   - id (UUID)
   - name (标签名称)
   - created_at, updated_at

4. **posts** - 文章表
   - id (UUID)
   - title (标题)
   - content (内容)
   - excerpt (摘要)
   - user_id (作者ID，外键)
   - category_id (分类ID，外键)
   - created_at, updated_at

5. **post_tags** - 文章标签关联表（多对多关系）
   - id (UUID)
   - post_id (文章ID，外键)
   - tag_id (标签ID，外键)
   - created_at

6. **comments** - 评论表
   - id (UUID)
   - content (评论内容)
   - post_id (文章ID，外键)
   - user_id (用户ID，外键)
   - created_at, updated_at

## 环境配置

### 1. 安装依赖

```bash
npm install
```

### 2. 配置 Supabase

1. 访问 [Supabase](https://supabase.com/) 并创建新项目
2. 在项目设置中找到 API 密钥：
   - Project URL
   - anon/public key
3. 在 Supabase SQL Editor 中执行 `supabase/schema.sql` 文件中的 SQL 语句来创建表结构
4. 创建 `.env` 文件（参考 `env.example`）：

```env
VITE_SUPABASE_URL=你的_Supabase_项目_URL
VITE_SUPABASE_ANON_KEY=你的_Supabase_匿名密钥
```

### 3. 运行开发服务器

```bash
npm run dev
```

访问 http://localhost:5173 查看应用

### 4. 构建生产版本

```bash
npm run build
```

## 部署到 Netlify

### 方法一：通过 Netlify Dashboard 部署

1. 将代码推送到 GitHub/GitLab/Bitbucket
2. 访问 [Netlify](https://app.netlify.com/)
3. 点击 "Add new site" -> "Import an existing project"
4. 选择你的代码仓库
5. 配置构建设置：
   - Build command: `npm run build`
   - Publish directory: `dist`
6. 在 "Environment variables" 中添加：
   - `VITE_SUPABASE_URL` = 你的 Supabase URL
   - `VITE_SUPABASE_ANON_KEY` = 你的 Supabase Anon Key
7. 点击 "Deploy site"

### 方法二：使用 Netlify CLI

```bash
# 安装 Netlify CLI
npm install -g netlify-cli

# 登录 Netlify
netlify login

# 初始化并部署
netlify init
netlify deploy --prod
```

## 提交要求

1. **Netlify 部署 URL** - 部署完成后获取的网站地址
2. **Supabase 数据库表截图** - 在 Supabase Dashboard 的 Table Editor 中截图所有表

## 技术栈

- **前端框架**: React 18
- **构建工具**: Vite
- **路由**: React Router v6
- **后端/数据库**: Supabase
- **部署平台**: Netlify

## 开发说明

- 项目使用 React Hooks 进行状态管理
- 使用 Supabase JavaScript 客户端进行数据查询
- 支持响应式设计，适配移动端和桌面端
- 使用现代 CSS 样式，包含卡片式布局和悬停效果

## 许可证

MIT License

