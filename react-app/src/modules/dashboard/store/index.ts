import { useDashboardState } from './state'
import { useDashboardActions } from './actions'

export const useDashboardStore = () => {
  const state = useDashboardState()
  const actions = useDashboardActions()

  return {
    ...state,
    ...actions,
  }
}
