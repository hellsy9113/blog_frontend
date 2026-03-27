const API_BASE_URL = 'http://localhost:5000'

export const fetchPosts = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/posts`)
    if (!response.ok) {
      throw new Error('Failed to fetch posts')
    }
    return await response.json()
  } catch (error) {
    console.error('Error fetching posts:', error)
    throw error
  }
}

export const fetchPostById = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/posts/${id}`)
    if (!response.ok) {
      throw new Error('Failed to fetch post')
    }
    return await response.json()
  } catch (error) {
    console.error('Error fetching post:', error)
    throw error
  }
}
