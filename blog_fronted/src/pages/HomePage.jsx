import React from 'react'
import Navbar from '../components/Layout/Navbar'
import Footer from '../components/Layout/Footer'
import Hero from '../components/Home/Hero'
import PostList from '../components/Home/PostList'

const HomePage = () => {
  return (
    <div className="landing-page">
      <Navbar />
      <main className="container">
        <Hero />
        <PostList />
      </main>
      <Footer />
    </div>
  )
}

export default HomePage
