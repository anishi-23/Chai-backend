// Centralized API client wired to ALL 11 routes in src/routes/user.routes.js
// Base URL defaults to '' so Vite dev proxy (/api -> http://localhost:8000) works out of the box.

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')
const USERS_BASE = `${API_BASE}/api/v1/users`

const STORAGE_KEYS = {
  accessToken: 'profilehub_access_token',
  refreshToken: 'profilehub_refresh_token',
  user: 'profilehub_user',
  activity: 'profilehub_activity_log',
}

export function getStoredTokens() {
  return {
    accessToken: localStorage.getItem(STORAGE_KEYS.accessToken) || '',
    refreshToken: localStorage.getItem(STORAGE_KEYS.refreshToken) || '',
  }
}

export function setStoredTokens({ accessToken, refreshToken }) {
  if (accessToken) localStorage.setItem(STORAGE_KEYS.accessToken, accessToken)
  if (refreshToken) localStorage.setItem(STORAGE_KEYS.refreshToken, refreshToken)
}

export function clearStoredSession() {
  localStorage.removeItem(STORAGE_KEYS.accessToken)
  localStorage.removeItem(STORAGE_KEYS.refreshToken)
  localStorage.removeItem(STORAGE_KEYS.user)
}

export function getStoredUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.user)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function setStoredUser(user) {
  if (!user) {
    localStorage.removeItem(STORAGE_KEYS.user)
    return
  }
  localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user))
}

export function getActivityLog() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.activity)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function pushActivityLog(entry) {
  const current = getActivityLog()
  const next = [
    {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: new Date().toISOString(),
      ...entry,
    },
    ...current,
  ].slice(0, 24)
  localStorage.setItem(STORAGE_KEYS.activity, JSON.stringify(next))
  return next
}

async function parseErrorResponse(res) {
  const contentType = res.headers.get('content-type') || ''
  if (contentType.includes('application/json')) {
    try {
      const json = await res.json()
      return json?.message || json?.error || `Request failed (${res.status})`
    } catch {
      return `Request failed (${res.status})`
    }
  }
  const text = await res.text()
  // Express default HTML error pages carry the ApiError message in <pre>
  const preMatch = text.match(/<pre>([\s\S]*?)<\/pre>/i)
  if (preMatch) {
    const cleaned = preMatch[1].replace(/<br\s*\/?>/gi, '\n').split('\n')[0].trim()
    return cleaned.replace(/^Error:\s*/i, '') || `Request failed (${res.status})`
  }
  return text.slice(0, 180) || `Request failed (${res.status})`
}

export async function apiRequest(path, options = {}) {
  const { method = 'GET', body, isFormData = false, auth = true } = options
  const { accessToken } = getStoredTokens()

  const headers = {}
  if (!isFormData && body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }
  if (auth && accessToken) {
    headers.Authorization = `Bearer ${accessToken}`
  }

  let res
  try {
    res = await fetch(`${USERS_BASE}${path}`, {
      method,
      headers,
      credentials: 'include',
      body:
        body === undefined
          ? undefined
          : isFormData
            ? body
            : JSON.stringify(body),
    })
  } catch {
    const err = new Error('Cannot reach backend server at http://localhost:8000. Make sure the backend is running.')
    err.status = 0
    err.networkError = true
    throw err
  }

  if (!res.ok) {
    const message = await parseErrorResponse(res)
    const err = new Error(message)
    err.status = res.status
    throw err
  }

  const contentType = res.headers.get('content-type') || ''
  if (contentType.includes('application/json')) {
    return res.json()
  }
  const text = await res.text()
  return { statusCode: res.status, data: text, message: 'OK', success: true }
}

// ---------- All 11 Backend User Routes ----------

export const userApi = {
  // 1. POST /api/v1/users/register (multipart: fullname, email, username, password, avatar*, coverImage)
  register(formData) {
    return apiRequest('/register', {
      method: 'POST',
      body: formData,
      isFormData: true,
      auth: false,
    })
  },

  // 2. POST /api/v1/users/login ({ username | email, password })
  login(credentials) {
    return apiRequest('/login', {
      method: 'POST',
      body: credentials,
      auth: false,
    })
  },

  // 3. POST /api/v1/users/logout (verifyJWT)
  logout() {
    return apiRequest('/logout', {
      method: 'POST',
    })
  },

  // 4. POST /api/v1/users/refresh-token ({ refreshToken })
  refreshToken(refreshToken) {
    return apiRequest('/refresh-token', {
      method: 'POST',
      body: { refreshToken },
      auth: false,
    })
  },

  // 5. POST /api/v1/users/change-password ({ oldPassword, newPassword })
  changePassword(payload) {
    return apiRequest('/change-password', {
      method: 'POST',
      body: payload,
    })
  },

  // 6. GET /api/v1/users/current-user (verifyJWT)
  getCurrentUser() {
    return apiRequest('/current-user', {
      method: 'GET',
    })
  },

  // 7. PATCH /api/v1/users/update-account ({ fullName, email })
  updateAccountDetails(payload) {
    return apiRequest('/update-account', {
      method: 'PATCH',
      body: payload,
    })
  },

  // 8. PATCH /api/v1/users/avatar (multipart single: "avatar")
  updateAvatar(file) {
    const fd = new FormData()
    fd.append('avatar', file)
    return apiRequest('/avatar', {
      method: 'PATCH',
      body: fd,
      isFormData: true,
    })
  },

  // 9. PATCH /api/v1/users/cover-image (multipart single: "coverImage")
  updateCoverImage(file) {
    const fd = new FormData()
    fd.append('coverImage', file)
    return apiRequest('/cover-image', {
      method: 'PATCH',
      body: fd,
      isFormData: true,
    })
  },

  // 10. GET /api/v1/users/c/:username (verifyJWT)
  getChannelProfile(username) {
    return apiRequest(`/c/${encodeURIComponent(username.trim())}`, {
      method: 'GET',
    })
  },

  // 11. GET /api/v1/users/history (verifyJWT)
  getWatchHistory() {
    return apiRequest('/history', {
      method: 'GET',
    })
  },
}

// Metadata for the Route Explorer & sidebar quick navigation
export const BACKEND_ROUTES = [
  {
    id: 'register',
    method: 'POST',
    path: '/api/v1/users/register',
    uiRoute: '/register',
    label: 'Register Account',
    auth: false,
    contentType: 'multipart/form-data',
    description: 'Create a new creator profile with avatar & optional cover image.',
    category: 'Auth',
    dotColor: '#60a5fa',
  },
  {
    id: 'login',
    method: 'POST',
    path: '/api/v1/users/login',
    uiRoute: '/login',
    label: 'Sign In',
    auth: false,
    contentType: 'application/json',
    description: 'Authenticate using username or email and receive JWT tokens.',
    category: 'Auth',
    dotColor: '#60a5fa',
  },
  {
    id: 'logout',
    method: 'POST',
    path: '/api/v1/users/logout',
    uiRoute: '/settings/security',
    label: 'Sign Out',
    auth: true,
    contentType: 'application/json',
    description: 'Revoke refresh token in MongoDB and clear auth cookies.',
    category: 'Security',
    dotColor: '#f87171',
  },
  {
    id: 'refresh-token',
    method: 'POST',
    path: '/api/v1/users/refresh-token',
    uiRoute: '/settings/security',
    label: 'Refresh Token',
    auth: false,
    contentType: 'application/json',
    description: 'Mint a fresh access token using your stored refresh token.',
    category: 'Security',
    dotColor: '#f59e0b',
  },
  {
    id: 'change-password',
    method: 'POST',
    path: '/api/v1/users/change-password',
    uiRoute: '/settings/security',
    label: 'Change Password',
    auth: true,
    contentType: 'application/json',
    description: 'Verify current password and securely hash a new one.',
    category: 'Security',
    dotColor: '#f87171',
  },
  {
    id: 'current-user',
    method: 'GET',
    path: '/api/v1/users/current-user',
    uiRoute: '/dashboard',
    label: 'Current User',
    auth: true,
    contentType: 'application/json',
    description: 'Fetch the currently authenticated user profile from JWT.',
    category: 'Profile',
    dotColor: '#34d399',
  },
  {
    id: 'update-account',
    method: 'PATCH',
    path: '/api/v1/users/update-account',
    uiRoute: '/settings/account',
    label: 'Update Account Details',
    auth: true,
    contentType: 'application/json',
    description: 'Update your display fullName and email address.',
    category: 'Profile',
    dotColor: '#34d399',
  },
  {
    id: 'avatar',
    method: 'PATCH',
    path: '/api/v1/users/avatar',
    uiRoute: '/settings/media',
    label: 'Update Avatar',
    auth: true,
    contentType: 'multipart/form-data',
    description: 'Upload and replace your profile avatar via Cloudinary.',
    category: 'Media',
    dotColor: '#d9a066',
  },
  {
    id: 'cover-image',
    method: 'PATCH',
    path: '/api/v1/users/cover-image',
    uiRoute: '/settings/media',
    label: 'Update Cover Image',
    auth: true,
    contentType: 'multipart/form-data',
    description: 'Upload and replace your channel cover banner via Cloudinary.',
    category: 'Media',
    dotColor: '#d9a066',
  },
  {
    id: 'channel',
    method: 'GET',
    path: '/api/v1/users/c/:username',
    uiRoute: '/channel',
    label: 'Channel Profile',
    auth: true,
    contentType: 'application/json',
    description: 'Look up any channel with subscriber counts & follow state.',
    category: 'Network',
    dotColor: '#a78bfa',
  },
  {
    id: 'history',
    method: 'GET',
    path: '/api/v1/users/history',
    uiRoute: '/history',
    label: 'Watch History',
    auth: true,
    contentType: 'application/json',
    description: 'Retrieve videos watched with populated creator details.',
    category: 'Network',
    dotColor: '#a78bfa',
  },
]
