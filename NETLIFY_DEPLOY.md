# Netlify 部署指南

本指南将帮助你一步步将博客系统部署到 Netlify。

## 前置要求

1. ✅ 已完成 Supabase 数据库设置
2. ✅ 代码已推送到 Git 仓库（GitHub/GitLab/Bitbucket）
3. ✅ 已获取 Supabase API 密钥

## 方法一：通过 Netlify Dashboard 部署（推荐）

### 步骤 1: 准备代码仓库

1. 如果还没有 Git 仓库，在项目根目录执行：
```bash
git init
git add .
git commit -m "Initial commit"
```

2. 在 GitHub/GitLab/Bitbucket 创建新仓库
3. 将代码推送到远程仓库：
```bash
git remote add origin <你的仓库URL>
git branch -M main
git push -u origin main
```

### 步骤 2: 在 Netlify 创建站点

1. 访问 [https://app.netlify.com](https://app.netlify.com)
2. 使用 GitHub/GitLab/Bitbucket 账号登录
3. 点击 "Add new site" -> "Import an existing project"
4. 选择你的 Git 提供商并授权
5. 选择你的代码仓库

### 步骤 3: 配置构建设置

在 "Configure your site" 页面：

- **Branch to deploy**: `main` (或你的主分支名)
- **Build command**: `npm run build`
- **Publish directory**: `dist`

点击 "Show advanced" 可以查看更多选项（通常不需要修改）

### 步骤 4: 配置环境变量

在部署之前，需要添加 Supabase 环境变量：

1. 点击 "Advanced build settings"
2. 点击 "New variable" 添加以下变量：

   - **Key**: `VITE_SUPABASE_URL`
   - **Value**: 你的 Supabase Project URL（例如：`https://xxxxx.supabase.co`）

3. 再次点击 "New variable" 添加：

   - **Key**: `VITE_SUPABASE_ANON_KEY`
   - **Value**: 你的 Supabase anon/public key

4. 点击 "Deploy site" 开始部署

### 步骤 5: 等待部署完成

- 部署过程通常需要 1-3 分钟
- 可以在 "Deploys" 标签页查看部署日志
- 部署成功后，你会看到一个随机生成的 URL，例如：`https://random-name-123.netlify.app`

### 步骤 6: 自定义域名（可选）

1. 在站点设置中，点击 "Domain settings"
2. 点击 "Add custom domain"
3. 输入你的域名并按照提示配置 DNS

## 方法二：使用 Netlify CLI 部署

### 步骤 1: 安装 Netlify CLI

```bash
npm install -g netlify-cli
```

### 步骤 2: 登录 Netlify

```bash
netlify login
```

这会在浏览器中打开登录页面，完成授权后返回终端。

### 步骤 3: 初始化项目

在项目根目录执行：

```bash
netlify init
```

按照提示：
1. 选择 "Create & configure a new site"
2. 输入站点名称（或按回车使用随机名称）
3. 选择团队（如果有多个）
4. 构建命令：`npm run build`
5. 发布目录：`dist`

### 步骤 4: 设置环境变量

```bash
netlify env:set VITE_SUPABASE_URL "你的_Supabase_URL"
netlify env:set VITE_SUPABASE_ANON_KEY "你的_Supabase_Anon_Key"
```

### 步骤 5: 部署

```bash
# 测试部署（预览）
netlify deploy

# 生产部署
netlify deploy --prod
```

## 验证部署

部署完成后：

1. 访问你的 Netlify URL
2. 检查首页是否能正常加载文章列表
3. 点击文章查看详情页是否正常
4. 测试分类页面功能
5. 检查浏览器控制台是否有错误

## 持续部署

配置完成后，每次你推送代码到 Git 仓库的主分支，Netlify 会自动重新部署。

### 触发重新部署

1. 修改代码
2. 提交并推送：
```bash
git add .
git commit -m "Update code"
git push
```
3. Netlify 会自动检测更改并开始部署

## 查看部署日志

1. 在 Netlify Dashboard 中，点击你的站点
2. 进入 "Deploys" 标签页
3. 点击任意部署查看详细日志

## 回滚到之前的版本

如果新部署有问题，可以回滚：

1. 在 "Deploys" 标签页
2. 找到之前的成功部署
3. 点击 "..." 菜单
4. 选择 "Publish deploy"

## 常见问题

### Q: 部署失败，显示构建错误
A: 
- 检查构建日志中的错误信息
- 确保 `package.json` 中的依赖都正确
- 确保环境变量已正确设置

### Q: 网站显示空白页面
A:
- 检查浏览器控制台的错误
- 确认环境变量已正确配置
- 检查 Supabase URL 和 Key 是否正确

### Q: 无法连接到 Supabase
A:
- 确认 Supabase 项目是否正常运行
- 检查 Supabase 的 API 密钥是否正确
- 确认 Supabase 项目的网络设置允许来自 Netlify 的请求

### Q: 路由不工作（刷新页面 404）
A:
- 检查 `netlify.toml` 文件是否存在
- 确认重定向规则已配置（项目已包含）

## 获取部署 URL

部署成功后，在 Netlify Dashboard 的站点概览页面可以看到：
- **Site URL**: 这是你的网站地址，用于作业提交

## 下一步

完成部署后：
1. ✅ 保存 Netlify 部署 URL
2. ✅ 在 Supabase 中截图数据库表
3. ✅ 提交作业

