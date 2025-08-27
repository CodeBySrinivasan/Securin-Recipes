import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

export async function getRecipes(page=1, limit=15) {
  const { data } = await axios.get(`${API_URL}/api/recipes`, { params: { page, limit } })
  return data
}

export async function searchRecipes(params) {
  const { data } = await axios.get(`${API_URL}/api/recipes/search`, { params })
  return data
}
