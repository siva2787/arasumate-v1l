import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('kamply_admin_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const isLogin = err.config?.url?.includes('/admin/login')
    if (err.response?.status === 401 && !isLogin) {
      localStorage.removeItem('kamply_admin_token')
      window.location.href = '/admin'
    }
    return Promise.reject(err)
  }
)

export default api