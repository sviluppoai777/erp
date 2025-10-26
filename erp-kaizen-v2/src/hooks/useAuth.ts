import { useEffect } from 'react'
import { AuthService } from '@services/authService'
import { useAuthStore } from '@stores/authStore'
import type { User as AppUser } from '../types'

export const useAuth = () => {
  const { appUser, loading, setUser, setAppUser, setLoading } = useAuthStore()

  useEffect(() => {
    const unsubscribe = AuthService.onAuthStateChanged((user: AppUser | null) => {
      setAppUser(user)
      setUser(user as any) // Temporary cast
      setLoading(false)
    })

    return unsubscribe
  }, [setUser, setAppUser, setLoading])

  const login = async (email: string, password: string) => {
    setLoading(true)
    try {
      const appUser = await AuthService.login(email, password)
      setAppUser(appUser)
      setUser(appUser as any)
      return appUser
    } catch (error) {
      throw error
    } finally {
      setLoading(false)
    }
  }

  const register = async (
    email: string,
    password: string,
    userData: {
      firstName: string
      lastName: string
      displayName: string
      role: 'admin' | 'manager' | 'developer' | 'designer'
      department: string
      position: string
    }
  ) => {
    setLoading(true)
    try {
      const appUser = await AuthService.register(email, password, userData)
      setAppUser(appUser)
      setUser(appUser as any)
      return appUser
    } catch (error) {
      throw error
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    setLoading(true)
    try {
      await AuthService.logout()
      setAppUser(null)
      setUser(null)
    } catch (error) {
      throw error
    } finally {
      setLoading(false)
    }
  }

  const resetPassword = async (email: string) => {
    try {
      await AuthService.resetPassword(email)
    } catch (error) {
      throw error
    }
  }

  return {
    user: appUser,
    loading,
    login,
    register,
    logout,
    resetPassword,
    isAuthenticated: !!appUser,
    isAdmin: appUser ? AuthService.isAdmin(appUser) : false,
    isManager: appUser ? AuthService.isManager(appUser) : false,
    hasPermission: (permission: string) => 
      appUser ? AuthService.hasPermission(appUser, permission) : false
  }
}
