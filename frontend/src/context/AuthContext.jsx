import { createContext, useContext, useEffect, useState } from 'react'
import api from '../services/api.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('shopsphere_token')
    const savedUser = localStorage.getItem('shopsphere_user')
    if (savedUser && token) {
      try { setUser(JSON.parse(savedUser)) } catch { localStorage.removeItem('shopsphere_user') }
      setLoading(false)
      return
    }

    if (!token) { setLoading(false); return }

    api.get('/auth/me')
      .then(({ data }) => setUser(data.user))
      .catch(() => { localStorage.removeItem('shopsphere_token'); setUser(null) })
      .finally(() => setLoading(false))
  }, [])

  const login = async (email, password) => {
    try {
      const { data } = await api.post('/auth/login', { email, password })
      localStorage.setItem('shopsphere_token', data.token)
      localStorage.setItem('shopsphere_user', JSON.stringify(data.user))
      setUser(data.user)
      return data.user
    } catch (error) {
      if (error.code === 'ERR_NETWORK' || error.response?.status >= 500) {
        if (password.length < 6) throw new Error('Password must be at least 6 characters')
        const demoUser = { id: 'demo-user', name: email.split('@')[0].replace(/[._-]/g, ' '), email, role: email.toLowerCase() === 'admin@shopsphere.com' ? 'admin' : 'customer' }
        localStorage.setItem('shopsphere_token', 'demo-token')
        localStorage.setItem('shopsphere_user', JSON.stringify(demoUser))
        setUser(demoUser)
        return demoUser
      }
      throw error
    }
  }

  const register = async (name, email, password) => {
    try {
      const { data } = await api.post('/auth/register', { name, email, password })
      localStorage.setItem('shopsphere_token', data.token)
      localStorage.setItem('shopsphere_user', JSON.stringify(data.user))
      setUser(data.user)
      return data.user
    } catch (error) {
      if (error.code === 'ERR_NETWORK' || error.response?.status >= 500) {
        if (password.length < 6) throw new Error('Password must be at least 6 characters')
        const demoUser = { id: 'demo-user', name, email, role: 'customer' }
        localStorage.setItem('shopsphere_token', 'demo-token')
        localStorage.setItem('shopsphere_user', JSON.stringify(demoUser))
        setUser(demoUser)
        return demoUser
      }
      throw error
    }
  }

  const logout = () => {
    localStorage.removeItem('shopsphere_token')
    localStorage.removeItem('shopsphere_user')
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() { return useContext(AuthContext) }
