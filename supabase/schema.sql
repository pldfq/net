-- 创建用户表
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username VARCHAR(100) NOT NULL UNIQUE,
  email VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建分类表
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建标签表
CREATE TABLE IF NOT EXISTS tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建文章表
CREATE TABLE IF NOT EXISTS posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  excerpt TEXT,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建文章标签关联表（多对多关系）
CREATE TABLE IF NOT EXISTS post_tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  tag_id UUID REFERENCES tags(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(post_id, tag_id)
);

-- 创建评论表
CREATE TABLE IF NOT EXISTS comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content TEXT NOT NULL,
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建索引以提高查询性能
CREATE INDEX IF NOT EXISTS idx_posts_user_id ON posts(user_id);
CREATE INDEX IF NOT EXISTS idx_posts_category_id ON posts(category_id);
CREATE INDEX IF NOT EXISTS idx_posts_created_at ON posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_post_tags_post_id ON post_tags(post_id);
CREATE INDEX IF NOT EXISTS idx_post_tags_tag_id ON post_tags(tag_id);
CREATE INDEX IF NOT EXISTS idx_comments_post_id ON comments(post_id);
CREATE INDEX IF NOT EXISTS idx_comments_user_id ON comments(user_id);

-- 插入示例数据
-- 插入用户
INSERT INTO users (id, username, email) VALUES
  ('00000000-0000-0000-0000-000000000001', 'admin', 'admin@example.com'),
  ('00000000-0000-0000-0000-000000000002', 'user1', 'user1@example.com')
ON CONFLICT (id) DO NOTHING;

-- 插入分类
INSERT INTO categories (id, name, description) VALUES
  ('10000000-0000-0000-0000-000000000001', '技术', '技术相关文章'),
  ('10000000-0000-0000-0000-000000000002', '生活', '生活相关文章'),
  ('10000000-0000-0000-0000-000000000003', '学习', '学习相关文章')
ON CONFLICT (id) DO NOTHING;

-- 插入标签
INSERT INTO tags (id, name) VALUES
  ('20000000-0000-0000-0000-000000000001', 'Vue.js'),
  ('20000000-0000-0000-0000-000000000002', 'React'),
  ('20000000-0000-0000-0000-000000000003', '前端开发'),
  ('20000000-0000-0000-0000-000000000004', '技术')
ON CONFLICT (id) DO NOTHING;

-- 插入文章
INSERT INTO posts (id, title, content, excerpt, user_id, category_id) VALUES
  (
    '30000000-0000-0000-0000-000000000001',
    'Vue.js 入门教程',
    'Vue.js 是一套用于构建用户界面的渐进式框架。与其它大型框架不同的是，Vue 被设计为可以自底向上逐层应用。Vue 的核心库只关注视图层，不仅易于上手，还便于与第三方库或既有项目整合。',
    'Vue.js 入门教程，介绍 Vue.js 的基本概念和使用方法。',
    '00000000-0000-0000-0000-000000000001',
    '10000000-0000-0000-0000-000000000001'
  ),
  (
    '30000000-0000-0000-0000-000000000002',
    'React Hooks 详解',
    'React Hooks 是 React 16.8 引入的新特性，它可以让你在函数组件中使用状态和其他 React 特性。Hooks 让函数组件拥有类组件的能力，同时保持了函数组件的简洁性。',
    '深入了解 React Hooks，学习如何在函数组件中使用状态和生命周期。',
    '00000000-0000-0000-0000-000000000001',
    '10000000-0000-0000-0000-000000000001'
  )
ON CONFLICT (id) DO NOTHING;

-- 插入文章标签关联
INSERT INTO post_tags (post_id, tag_id) VALUES
  ('30000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001'),
  ('30000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000003'),
  ('30000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000004'),
  ('30000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000002'),
  ('30000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000003'),
  ('30000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000004')
ON CONFLICT DO NOTHING;

-- 插入评论
INSERT INTO comments (id, content, post_id, user_id) VALUES
  (
    '40000000-0000-0000-0000-000000000001',
    '很好的教程，对我很有帮助！',
    '30000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000002'
  ),
  (
    '40000000-0000-0000-0000-000000000002',
    'React Hooks 真的很强大，感谢分享！',
    '30000000-0000-0000-0000-000000000002',
    '00000000-0000-0000-0000-000000000002'
  )
ON CONFLICT (id) DO NOTHING;

