let accessToken = null
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')

export function setAccessToken(token) {
  accessToken = token
}

export async function apiRequest(url, options = {}, retryUnauthorized = true) {
  const apiUrl = `${API_BASE_URL}${url}`
  const headers = { 'Content-Type': 'application/json', ...options.headers }
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`
  const response = await fetch(apiUrl, { ...options, credentials: 'include', headers })
  const contentType = response.headers.get('content-type') || ''
  if (!contentType.toLowerCase().includes('application/json')) {
    throw new Error(`The API returned a non-JSON response (${response.status}). Check Vercel API routing and VITE_API_BASE_URL.`)
  }
  const data = await response.json()
  if (response.status === 401 && retryUnauthorized && !url.includes('/token/refresh') && !url.includes('/logout') && !url.includes('/google')) {
    try {
      const refreshed = await apiRequest('/api/auth/token/refresh/', { method: 'POST' }, false)
      setAccessToken(refreshed.accessToken)
      return apiRequest(url, options, false)
    } catch { setAccessToken(null) }
  }
  if (!response.ok) throw new Error(data.message || `Request failed (${response.status}).`)
  return data
}
