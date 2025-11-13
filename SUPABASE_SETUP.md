# Supabase 数据库设置指南

本指南将帮助你一步步在 Supabase 中设置数据库表结构。

## 步骤 1: 创建 Supabase 项目

1. 访问 [https://supabase.com](https://supabase.com)
2. 注册/登录账号
3. 点击 "New Project" 创建新项目
4. 填写项目信息：
   - Project Name: 你的项目名称
   - Database Password: 设置数据库密码（请妥善保存）
   - Region: 选择离你最近的区域
5. 点击 "Create new project" 等待项目创建完成（约 2 分钟）

## 步骤 2: 获取 API 密钥

1. 在项目 Dashboard 中，点击左侧菜单的 "Settings"（设置图标）
2. 选择 "API"
3. 找到以下信息：
   - **Project URL**: 例如 `https://xxxxx.supabase.co`
   - **anon public key**: 以 `eyJ...` 开头的长字符串
4. 复制这两个值，稍后需要在 `.env` 文件中使用

## 步骤 3: 创建数据库表

1. 在 Supabase Dashboard 中，点击左侧菜单的 "SQL Editor"
2. 点击 "New query"
3. 打开项目中的 `supabase/schema.sql` 文件
4. 复制整个 SQL 文件内容
5. 粘贴到 SQL Editor 中
6. 点击 "Run" 或按 `Ctrl+Enter` (Windows) / `Cmd+Enter` (Mac) 执行

## 步骤 4: 验证表创建成功

1. 点击左侧菜单的 "Table Editor"
2. 你应该能看到以下表：
   - ✅ users
   - ✅ categories
   - ✅ tags
   - ✅ posts
   - ✅ post_tags
   - ✅ comments
3. 点击每个表查看数据，确认示例数据已插入

## 步骤 5: 配置 Row Level Security (可选)

为了安全起见，建议配置 RLS：

1. 在 Table Editor 中，选择任意表
2. 点击 "RLS disabled" 旁边的 "Enable Realtime" 按钮上方的安全设置
3. 或者直接在 SQL Editor 中执行：

```sql
-- 允许匿名用户读取所有表
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

-- 创建策略允许所有人读取
CREATE POLICY "Allow public read access" ON users FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON categories FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON tags FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON posts FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON post_tags FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON comments FOR SELECT USING (true);
```

## 步骤 6: 截图数据库表

1. 在 Table Editor 中，依次打开每个表
2. 确保能看到表的结构和数据
3. 截图保存，用于作业提交

## 常见问题

### Q: 执行 SQL 时出现错误
A: 检查 SQL 语法，确保没有复制错误。如果表已存在，可以忽略相关错误。

### Q: 找不到 API 密钥
A: 在 Settings > API 页面，确保查看的是 "Project API keys" 部分，使用 "anon" 或 "public" 密钥。

### Q: 数据没有显示
A: 检查 SQL 是否成功执行，可以在 Table Editor 中手动插入一些测试数据。

## 下一步

完成 Supabase 设置后，继续配置本地开发环境：
1. 创建 `.env` 文件
2. 填入 Supabase URL 和 API Key
3. 运行 `npm run dev` 启动开发服务器

