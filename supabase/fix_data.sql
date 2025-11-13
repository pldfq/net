-- 修复数据脚本
-- 如果数据有问题，先删除现有数据，然后重新插入

-- 删除现有数据（注意：会删除所有数据）
DELETE FROM comments;
DELETE FROM post_tags;
DELETE FROM posts;
DELETE FROM tags;
DELETE FROM categories;
DELETE FROM users;

-- 重新插入用户
INSERT INTO users (id, username, email) VALUES
  ('00000000-0000-0000-0000-000000000001', 'admin', 'admin@example.com'),
  ('00000000-0000-0000-0000-000000000002', 'user1', 'user1@example.com')
ON CONFLICT (id) DO NOTHING;

-- 重新插入分类
INSERT INTO categories (id, name, description) VALUES
  ('10000000-0000-0000-0000-000000000001', '技术', '技术相关文章'),
  ('10000000-0000-0000-0000-000000000002', '生活', '生活相关文章'),
  ('10000000-0000-0000-0000-000000000003', '学习', '学习相关文章')
ON CONFLICT (id) DO NOTHING;

-- 重新插入标签（确保每个 ID 都是唯一的）
INSERT INTO tags (id, name) VALUES
  ('20000000-0000-0000-0000-000000000001', 'Vue.js'),
  ('20000000-0000-0000-0000-000000000002', 'React'),
  ('20000000-0000-0000-0000-000000000003', '前端开发'),
  ('20000000-0000-0000-0000-000000000004', '技术')
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name;

-- 重新插入文章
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
ON CONFLICT (id) DO UPDATE SET 
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  excerpt = EXCLUDED.excerpt,
  user_id = EXCLUDED.user_id,
  category_id = EXCLUDED.category_id;

-- 重新插入文章标签关联
INSERT INTO post_tags (post_id, tag_id) VALUES
  ('30000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001'),
  ('30000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000003'),
  ('30000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000004'),
  ('30000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000002'),
  ('30000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000003'),
  ('30000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000004')
ON CONFLICT (post_id, tag_id) DO NOTHING;

-- 重新插入评论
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
ON CONFLICT (id) DO UPDATE SET 
  content = EXCLUDED.content,
  post_id = EXCLUDED.post_id,
  user_id = EXCLUDED.user_id;

