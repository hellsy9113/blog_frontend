import React, { useState, useEffect } from 'react'
import PostCard from './PostCard'
import { fetchPosts } from '../../api/posts'

const PostList = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const getPosts = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await fetchPosts()
        setPosts(data)
      } catch (err) {
        setError('Failed to load posts. Please try again later.')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    getPosts()
  }, [])

  if (loading) {
    return (
      <section className="latest-posts">
        <h2 style={{ marginBottom: '2rem', fontSize: '1.5rem', fontWeight: '600' }}>Latest Articles</h2>
        <p style={{ textAlign: 'center', color: '#666' }}>Loading articles...</p>
      </section>
    )
  }

  if (error) {
    return (
      <section className="latest-posts">
        <h2 style={{ marginBottom: '2rem', fontSize: '1.5rem', fontWeight: '600' }}>Latest Articles</h2>
        <p style={{ textAlign: 'center', color: '#d32f2f' }}>{error}</p>
      </section>
    )
  }

  return (
    <section className="latest-posts">
      <h2 style={{ marginBottom: '2rem', fontSize: '1.5rem', fontWeight: '600' }}>Latest Articles</h2>
      <div className="posts-grid">
        {posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  )
}

export default PostList
