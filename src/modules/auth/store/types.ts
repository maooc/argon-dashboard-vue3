export interface AuthState {
  isAuthenticated: boolean
  user?: any
}

export type ILogin = {
  email: string
  password: string
}

export interface AuthStore extends AuthState {
  actLogin: (credentials: ILogin) => Promise<void>
  actLogout: () => void
}
