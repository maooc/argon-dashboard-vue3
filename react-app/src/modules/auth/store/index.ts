import { useAuthState } from './state'
import { useAuthActions } from './actions'

export const useAuthStore = () => {
  const state = useAuthState()
  const actions = useAuthActions()

  return {
    ...state,
    ...actions,
  }
}
