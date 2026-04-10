import { useDashboardState } from './state'

export const useDashboardActions = () => {
  const setWelcomeText = (value: string) => {
    useDashboardState.setState({ welcomeText: value })
  }

  const setIsSBPin = (value: boolean) => {
    useDashboardState.setState({ isSBPin: value })
  }

  const setIsSBOpen = (value: boolean) => {
    useDashboardState.setState({ isSBOpen: value })
  }

  const toggleMenu = () => {
    const { isSBPin, isSBOpen } = useDashboardState.getState()
    if (window.innerWidth < 1024) {
      setIsSBOpen(!isSBOpen)
    } else {
      setIsSBPin(!isSBPin)
    }
  }

  const showWelcomeText = () => {
    const { welcomeText } = useDashboardState.getState()
    if (welcomeText) {
      console.log(welcomeText)
    }
  }

  return {
    setWelcomeText,
    setIsSBPin,
    setIsSBOpen,
    toggleMenu,
    showWelcomeText,
  }
}
