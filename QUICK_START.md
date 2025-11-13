# 快速开始指南

本指南将帮助你快速完成作业的所有步骤。

## 📋 作业要求检查清单

- [x] ✅ 至少 3 个独立页面（首页、分类页、文章详情页）
- [x] ✅ 至少 3 个数据表（实际有 6 个表）
- [x] ✅ 使用 Supabase 作为数据库
- [x] ✅ 部署到 Netlify

## 🚀 完整步骤

### 第一步：设置 Supabase 数据库

1. **创建 Supabase 项目**
   - 访问 https://supabase.com
   - 注册/登录账号
   - 创建新项目（等待 2 分钟）

2. **执行 SQL 脚本**
   - 在 Supabase Dashboard 中打开 "SQL Editor"
   - 复制 `supabase/schema.sql` 的全部内容
   - 粘贴到 SQL Editor 并执行

3. **获取 API 密钥**
   - 进入 Settings > API
   - 复制 Project URL 和 anon public key

4. **截图数据库表**
   - 进入 Table Editor
   - 依次打开每个表（users, categories, tags, posts, post_tags, comments）
   - 截图保存（用于作业提交）

### 第二步：配置本地环境

1. **安装依赖**
   ```bash
   npm install
   ```

2. **创建环境变量文件**
   - 复制 `env.example` 为 `.env`
   - 填入你的 Supabase URL 和 Key：
   ```env
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...
   ```

3. **测试运行**
   ```bash
   npm run dev
   ```
   - 访问 http://localhost:5173
   - 检查是否能正常显示文章列表

### 第三步：部署到 Netlify

#### 方法 A：通过 GitHub（推荐）

1. **推送代码到 GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   # 在 GitHub 创建仓库后
   git remote add origin <你的仓库URL>
   git push -u origin main
   ```

2. **在 Netlify 部署**
   - 访问 https://app.netlify.com
   - 点击 "Add new site" > "Import an existing project"
   - 选择你的 GitHub 仓库
   - 配置：
     - Build command: `npm run build`
     - Publish directory: `dist`
   - 添加环境变量：
     - `VITE_SUPABASE_URL` = 你的 Supabase URL
     - `VITE_SUPABASE_ANON_KEY` = 你的 Supabase Key
   - 点击 "Deploy site"

#### 方法 B：使用 Netlify CLI

```bash
# 安装 CLI
npm install -g netlify-cli

# 登录
netlify login

# 初始化
netlify init

# 设置环境变量
netlify env:set VITE_SUPABASE_URL "你的URL"
netlify env:set VITE_SUPABASE_ANON_KEY "你的Key"

# 部署
netlify deploy --prod
```

### 第四步：验证部署

1. 访问你的 Netlify URL
2. 测试所有功能：
   - ✅ 首页显示文章列表
   - ✅ 点击文章进入详情页
   - ✅ 分类页面可以按分类浏览
   - ✅ 文章详情页显示评论

### 第五步：提交作业

需要提交的内容：
1. **Netlify 部署 URL** - 你的网站地址
2. **Supabase 数据库表截图** - 在 Table Editor 中截图所有表

## 📁 项目文件说明

```
bushu/
├── src/
│   ├── pages/
│   │   ├── Home.jsx          # 首页 - 文章列表
│   │   ├── Categories.jsx    # 分类页 - 按分类浏览
│   │   └── PostDetail.jsx    # 详情页 - 文章内容
│   ├── lib/
│   │   └── supabase.js       # Supabase 配置
│   └── App.jsx               # 主应用
├── supabase/
│   └── schema.sql            # 数据库表结构
├── netlify.toml              # Netlify 配置
├── README.md                 # 项目说明
├── SUPABASE_SETUP.md         # Supabase 详细设置
└── NETLIFY_DEPLOY.md         # Netlify 详细部署
```

## ⚠️ 常见问题

### 问题 1: 本地运行显示错误
**解决**: 检查 `.env` 文件是否正确配置，确保 Supabase URL 和 Key 正确。

### 问题 2: 部署后网站空白
**解决**: 
- 检查 Netlify 的环境变量是否设置
- 查看 Netlify 部署日志中的错误信息
- 确认 Supabase 项目正常运行

### 问题 3: 无法查询数据
**解决**: 
- 确认 SQL 脚本已成功执行
- 检查 Supabase 表的 RLS（Row Level Security）设置
- 查看浏览器控制台的错误信息

### 问题 4: 路由刷新后 404
**解决**: 确认 `netlify.toml` 文件存在且配置正确（项目已包含）。

## 📚 详细文档

- **完整设置**: 查看 `SUPABASE_SETUP.md`
- **部署指南**: 查看 `NETLIFY_DEPLOY.md`
- **项目说明**: 查看 `README.md`

## ✅ 完成检查

完成所有步骤后，确认：
- [ ] Supabase 数据库已创建并包含示例数据
- [ ] 本地开发环境可以正常运行
- [ ] 网站已成功部署到 Netlify
- [ ] 所有页面功能正常
- [ ] 已准备好提交材料（URL + 截图）

祝你好运！🎉

