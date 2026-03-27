import React from 'react'

const posts = [
  {
    id: 1,
    title: 'The Future of AI in Web Development',
    excerpt: 'How artificial intelligence is reshaping the way we build systems and user experiences.',
    tag: 'Technology',
    date: 'Mar 15, 2024'
  },
  {
    id: 2,
    title: 'Mastering Minimalist Design',
    excerpt: 'Less is more. Discover the principles of creating space and clarity in your layouts.',
    tag: 'Design',
    date: 'Mar 12, 2024'
  },
  {
    id: 3,
    title: 'Productivity Hacks for Modern Teams',
    excerpt: 'Streamline your workflow with these essential tools and mindset shifts.',
    tag: 'Lifestyle',
    date: 'Mar 10, 2024'
  }
]

function App() {
  return (
    <div className="landing-page">
      <nav className="navbar">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
          <a href="/" className="logo">Lumina</a>
          <div className="nav-links">
            <a href="#">Articles</a>
            <a href="#">About</a>
            <a href="#">Newsletter</a>
          </div>
        </div>
      </nav>

      <main className="container">
        <section className="hero">
          <h1>Modern Ideas. Minimal Design.</h1>
          <p>
            Exploring the intersection of technology, culture, and design. 
            Join our community of 10,000+ subscribers for weekly insights.
          </p>
          <button className="btn">Subscribe Now</button>
        </section>

        <section className="latest-posts">
          <h2 style={{ marginBottom: '2rem', fontSize: '1.5rem', fontWeight: '600' }}>Latest Articles</h2>
          <div className="posts-grid">
            {posts.map(post => (
              <article key={post.id} className="card">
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
            ))}
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <p>&copy; 2024 Lumina Blog. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
