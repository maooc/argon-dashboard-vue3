export interface DashboardState {
  welcomeText: string
  isSBPin: boolean
  isSBOpen: boolean
}

export interface DashboardStore extends DashboardState {
  setIsSBPin: (value: boolean) => void
  setIsSBOpen: (value: boolean) => void
  toggleSBPin: () => void
}
