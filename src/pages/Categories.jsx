import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

function Categories() {
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchCategories()
  }, [])

  useEffect(() => {
    if (selectedCategory) {
      fetchPostsByCategory(selectedCategory)
    }
  }, [selectedCategory])

  async function fetchCategories() {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name')

      if (error) throw error
      setCategories(data || [])
      setError(null)
    } catch (err) {
      console.error('Error fetching categories:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function fetchPostsByCategory(categoryId) {
    try {
      setLoading(true)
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
        .eq('category_id', categoryId)
        .order('created_at', { ascending: false })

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

  if (loading && categories.length === 0) {
    return <div className="loading">加载中...</div>
  }

  if (error && categories.length === 0) {
    return <div className="error">错误: {error}</div>
  }

  return (
    <div className="categories">
      <h1 style={{ marginBottom: '2rem', fontSize: '2rem' }}>分类浏览</h1>
      
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2 style={{ marginBottom: '1rem' }}>所有分类</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className="btn"
              style={{
                backgroundColor: selectedCategory === category.id ? '#2980b9' : '#3498db'
              }}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {selectedCategory && (
        <div>
          <h2 style={{ marginBottom: '1rem' }}>
            {categories.find(c => c.id === selectedCategory)?.name} 下的文章
          </h2>
          {loading ? (
            <div className="loading">加载中...</div>
          ) : posts.length === 0 ? (
            <div className="card">
              <p>该分类下暂无文章</p>
            </div>
          ) : (
            posts.map((post) => (
              <div key={post.id} className="card">
                <h3 className="card-title">
                  <Link to={`/post/${post.id}`}>{post.title}</Link>
                </h3>
                <div className="card-meta">
                  作者: {post.users?.username || '未知'} | 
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
      )}

      {!selectedCategory && (
        <div className="card">
          <p style={{ color: '#7f8c8d' }}>请选择一个分类查看文章</p>
        </div>
      )}
    </div>
  )
}

export default Categories

