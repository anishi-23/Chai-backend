import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  clearStoredSession,
  getActivityLog,
  getStoredTokens,
  getStoredUser,
  pushActivityLog,
  setStoredTokens,
  setStoredUser,
  userApi,
} from '../lib/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser())
  const [tokens, setTokens] = useState(() => getStoredTokens())
  const [activity, setActivity] = useState(() => getActivityLog())
  const [initializing, setInitializing] = useState(true)
  const [toast, setToast] = useState(null)

  const notify = useCallback((message, tone = 'success') => {
    const id = Date.now()
    setToast({ id, message, tone })
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev))
    }, 3800)
  }, [])

  const recordActivity = useCallback((entry) => {
    const next = pushActivityLog(entry)
    setActivity(next)
  }, [])

  const syncUser = useCallback((nextUser) => {
    setUser(nextUser)
    setStoredUser(nextUser)
  }, [])

  const fetchCurrentUser = useCallback(async () => {
    const stored = getStoredTokens()
    if (!stored.accessToken) return null
    try {
      const res = await userApi.getCurrentUser()
      // Backend quirk: getCurrentUser calls res.json(200, req.user, ...).
      // Handle both normal ApiResponse { data: user } and plain user object.
      const candidate =
        res && typeof res === 'object'
          ? res.data?._id
            ? res.data
            : res._id
              ? res
              : null
          : null
      if (candidate) {
        syncUser(candidate)
        return candidate
      }
      return getStoredUser()
    } catch {
      return getStoredUser()
    }
  }, [syncUser])

  useEffect(() => {
    let active = true
    const boot = async () => {
      if (getStoredTokens().accessToken) {
        await fetchCurrentUser()
      }
      if (active) setInitializing(false)
    }
    boot()
    return () => {
      active = false
    }
  }, [fetchCurrentUser])

  const login = useCallback(
    async ({ identifier, password }) => {
      const payload = identifier.includes('@')
        ? { email: identifier.trim(), password }
        : { username: identifier.trim().toLowerCase(), password }
      const res = await userApi.login(payload)
      const data = res?.data || {}
      const nextTokens = {
        accessToken: data.accessToken || '',
        refreshToken: data.refreshToken || '',
      }
      setStoredTokens(nextTokens)
      setTokens(nextTokens)
      if (data.user) {
        syncUser(data.user)
      }
      recordActivity({
        kind: 'auth',
        color: '#34d399',
        title: 'Signed in to ProfileHub workspace',
        meta: 'POST /api/v1/users/login',
      })
      notify(`Welcome back, ${data.user?.fullname || data.user?.username || 'creator'}!`)
      return data
    },
    [notify, recordActivity, syncUser]
  )

  const register = useCallback(
    async (formData) => {
      const res = await userApi.register(formData)
      recordActivity({
        kind: 'register',
        color: '#60a5fa',
        title: 'Created a new ProfileHub account',
        meta: 'POST /api/v1/users/register',
      })
      notify('Account created successfully. Please sign in.')
      return res?.data
    },
    [notify, recordActivity]
  )

  const logout = useCallback(async () => {
    try {
      if (getStoredTokens().accessToken) {
        await userApi.logout()
      }
    } catch {
      // Clear local session regardless so the user is never stuck logged in
    } finally {
      clearStoredSession()
      setUser(null)
      setTokens({ accessToken: '', refreshToken: '' })
      recordActivity({
        kind: 'logout',
        color: '#f87171',
        title: 'Signed out and revoked session',
        meta: 'POST /api/v1/users/logout',
      })
      notify('Signed out cleanly.', 'info')
    }
  }, [notify, recordActivity])

  const refreshSession = useCallback(async () => {
    const rt = getStoredTokens().refreshToken
    if (!rt) {
      throw new Error('No refresh token available. Please sign in again.')
    }
    const res = await userApi.refreshToken(rt)
    const data = res?.data || {}
    const nextTokens = {
      accessToken: data.accessToken || getStoredTokens().accessToken,
      refreshToken: data.refreshToken || rt,
    }
    setStoredTokens(nextTokens)
    setTokens(nextTokens)
    recordActivity({
      kind: 'token',
      color: '#f59e0b',
      title: 'Refreshed access token',
      meta: 'POST /api/v1/users/refresh-token',
    })
    notify('Access token refreshed.')
    return data
  }, [notify, recordActivity])

  const value = useMemo(
    () => ({
      user,
      tokens,
      activity,
      initializing,
      isAuthenticated: Boolean(tokens.accessToken && user),
      toast,
      setToast,
      notify,
      recordActivity,
      syncUser,
      fetchCurrentUser,
      login,
      register,
      logout,
      refreshSession,
    }),
    [
      user,
      tokens,
      activity,
      initializing,
      toast,
      notify,
      recordActivity,
      syncUser,
      fetchCurrentUser,
      login,
      register,
      logout,
      refreshSession,
    ]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used inside <AuthProvider>')
  }
  return ctx
}
