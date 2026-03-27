import React from 'react'

const PostCard = ({ post }) => {
  return (
    <article className="card">
      <div className="card-img">
        {post.tag} Background
      </div>
      <div className="card-content">
        <span className="card-tag">{post.tag}</span>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <div style={{ marginTop: '1.5rem', fontSize: '0.8rem', color: '#64748b' }}>
          {post.date}
        </div>
      </div>
    </article>
  )
}

export default PostCard
