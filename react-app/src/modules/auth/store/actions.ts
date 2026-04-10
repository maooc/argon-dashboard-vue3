import { ILogin } from './types'
import { AUTH_TOKEN } from 'core/constants'
import { useAuthState } from './state'

export const useAuthActions = () => {
  const setIsAuthenticated = (value: boolean) => {
    useAuthState.setState({ isAuthenticated: value })
  }

  const actLogin = async (_: ILogin) => {
    localStorage.setItem(AUTH_TOKEN, 'user')
    setIsAuthenticated(true)
    window.location.href = '/'
  }

  const actLogout = () => {
    localStorage.removeItem(AUTH_TOKEN)
    setIsAuthenticated(false)
    window.location.href = '/login'
  }

  return {
    actLogin,
    actLogout,
  }
}
