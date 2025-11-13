import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

function Home() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchPosts()
  }, [])

  async function fetchPosts() {
    try {
      setLoading(true)
      // 从 posts 表获取文章，同时关联 users 和 categories
      const { data, error } = await supabase
        .from('posts')
        .select(`
          *,
          users!user_id (
            id,
            username
          ),
          categories!category_id (
            id,
            name
          )
        `)
        .order('created_at', { ascending: false })
        .limit(10)

      if (error) throw error

      // 获取每篇文章的标签
      const postsWithTags = await Promise.all(
        (data || []).map(async (post) => {
          const { data: postTags } = await supabase
            .from('post_tags')
            .select(`
              tags (
                id,
                name
              )
            `)
            .eq('post_id', post.id)

          return {
            ...post,
            tags: postTags?.map(pt => pt.tags).filter(Boolean) || []
          }
        })
      )

      setPosts(postsWithTags)
      setError(null)
    } catch (err) {
      console.error('Error fetching posts:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="loading">加载中...</div>
  }

  if (error) {
    return <div className="error">错误: {error}</div>
  }

  return (
    <div className="home">
      <h1 style={{ marginBottom: '2rem', fontSize: '2rem' }}>最新文章</h1>
      {posts.length === 0 ? (
        <div className="card">
          <p>暂无文章</p>
        </div>
      ) : (
        posts.map((post) => (
          <div key={post.id} className="card">
            <h2 className="card-title">
              <Link to={`/post/${post.id}`}>{post.title}</Link>
            </h2>
            <div className="card-meta">
              作者: {post.users?.username || '未知'} | 
              分类: {post.categories?.name || '未分类'} | 
              发布时间: {new Date(post.created_at).toLocaleDateString('zh-CN')}
            </div>
            <p className="card-excerpt">
              {post.excerpt || post.content?.substring(0, 200) + '...'}
            </p>
            {post.tags && post.tags.length > 0 && (
              <div className="card-tags">
                {post.tags.map((tag) => (
                  <span key={tag.id} className="tag">
                    {tag.name}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  )
}

export default Home

