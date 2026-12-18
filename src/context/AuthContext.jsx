import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { apiRequest, setAccessToken } from '../api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    apiRequest('/api/auth/me/')
      .then(result => { if (active) setUser(result.user) })
      .catch(() => { if (active) setUser(null) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const loginWithGoogle = useCallback(async credential => {
    const result = await apiRequest('/api/auth/google', { method: 'POST', body: JSON.stringify({ credential }) })
    setAccessToken(result.accessToken)
    setUser(result.user)
    return result.user
  }, [])

  async function logout() {
    try { await apiRequest('/api/auth/logout/', { method: 'POST' }) } finally { setAccessToken(null); setUser(null) }
  }

  return <AuthContext.Provider value={{ user, loading, loginWithGoogle, logout }}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() { return useContext(AuthContext) }
