import React from 'react'

const Navbar = () => {
  return (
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
  )
}

export default Navbar
