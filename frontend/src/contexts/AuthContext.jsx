import React, { createContext, useContext, useState, useEffect } from 'react'
import { API_ENDPOINTS, createApiRequest, handleApiResponse } from '../config/api'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('adminToken')
    if (token) {
      // Verify token with backend
      createApiRequest(API_ENDPOINTS.AUTH.VERIFY, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(response => {
        if (response.ok) {
          return response.json()
        } else {
          throw new Error('Token verification failed')
        }
      })
      .then(data => {
        if (data.success) {
          setIsAuthenticated(true)
          setUser(data.user)
        } else {
          localStorage.removeItem('adminToken')
        }
      })
      .catch((error) => {
        console.error('Token verification error:', error)
        localStorage.removeItem('adminToken')
      })
      .finally(() => {
        setLoading(false)
      })
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (email, password) => {
    try {
      const response = await createApiRequest(API_ENDPOINTS.AUTH.LOGIN, {
        method: 'POST',
        body: JSON.stringify({ email, password })
      })
      
      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          // Store both token and session ID
          localStorage.setItem('adminToken', data.token)
          localStorage.setItem('sessionId', data.sessionId)
          setIsAuthenticated(true)
          setUser(data.user)
          return { success: true }
        } else {
          return { success: false, message: data.message }
        }
      } else {
        const errorData = await response.json()
        return { success: false, message: errorData.message || 'Login failed' }
      }
    } catch (error) {
      console.error('Login error:', error)
      return { success: false, message: 'Login failed. Please try again.' }
    }
  }

  const logout = async () => {
    try {
      const token = localStorage.getItem('adminToken')
      if (token) {
        // Call server-side logout
        await createApiRequest(API_ENDPOINTS.AUTH.LOGOUT, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` }
        })
      }
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      // Clear local storage regardless of server response
      localStorage.removeItem('adminToken')
      localStorage.removeItem('sessionId')
      setIsAuthenticated(false)
      setUser(null)
    }
  }

  return (
    <AuthContext.Provider value={{
      isAuthenticated,
      user,
      loading,
      login,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  )
}