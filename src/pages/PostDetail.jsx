import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

function PostDetail() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (id) {
      fetchPost()
      fetchComments()
    }
  }, [id])

  async function fetchPost() {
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
        .eq('id', id)
        .single()

      if (error) throw error

      // 获取文章的标签
      const { data: postTags } = await supabase
        .from('post_tags')
        .select(`
          tags (
            id,
            name
          )
        `)
        .eq('post_id', id)

      setPost({
        ...data,
        tags: postTags?.map(pt => pt.tags).filter(Boolean) || []
      })
      setError(null)
    } catch (err) {
      console.error('Error fetching post:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function fetchComments() {
    try {
      const { data, error } = await supabase
        .from('comments')
        .select(`
          *,
          users!user_id (
            id,
            username
          )
        `)
        .eq('post_id', id)
        .order('created_at', { ascending: false })

      if (error) throw error
      setComments(data || [])
    } catch (err) {
      console.error('Error fetching comments:', err)
    }
  }

  if (loading) {
    return <div className="loading">加载中...</div>
  }

  if (error || !post) {
    return <div className="error">错误: {error || '文章不存在'}</div>
  }

  return (
    <div className="post-detail">
      <Link to="/" className="btn" style={{ marginBottom: '1rem' }}>
        ← 返回首页
      </Link>
      <div className="card">
        <h1 className="card-title">{post.title}</h1>
        <div className="card-meta">
          作者: {post.users?.username || '未知'} | 
          分类: {post.categories?.name || '未分类'} | 
          发布时间: {new Date(post.created_at).toLocaleDateString('zh-CN')}
        </div>
        {post.tags && post.tags.length > 0 && (
          <div className="card-tags" style={{ marginBottom: '1.5rem' }}>
            {post.tags.map((tag) => (
              <span key={tag.id} className="tag">
                {tag.name}
              </span>
            ))}
          </div>
        )}
        <div 
          className="post-content"
          style={{ 
            lineHeight: '1.8',
            fontSize: '1.1rem',
            color: '#444',
            whiteSpace: 'pre-wrap'
          }}
        >
          {post.content}
        </div>
      </div>

      <div className="card">
        <h2 style={{ marginBottom: '1rem' }}>评论 ({comments.length})</h2>
        {comments.length === 0 ? (
          <p style={{ color: '#7f8c8d' }}>暂无评论</p>
        ) : (
          comments.map((comment) => (
            <div 
              key={comment.id} 
              style={{ 
                padding: '1rem',
                borderBottom: '1px solid #ecf0f1',
                marginBottom: '1rem'
              }}
            >
              <div style={{ marginBottom: '0.5rem' }}>
                <strong>{comment.users?.username || '匿名'}</strong>
                <span style={{ color: '#7f8c8d', marginLeft: '1rem', fontSize: '0.9rem' }}>
                  {new Date(comment.created_at).toLocaleDateString('zh-CN')}
                </span>
              </div>
              <p>{comment.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default PostDetail

