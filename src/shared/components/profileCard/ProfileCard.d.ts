import type { ReactElement } from 'react'

export interface ProfileCardProps {
  avatarUrl?: string
  name?: string
  title?: string
  handle?: string
  theme?: 'dark' | 'light'
  radius?: number
  contactText?: string
  glare?: number
  tiltStrength?: number
  parallax?: number
  enableTilt?: boolean
  enableMobileTilt?: boolean
  showUserInfo?: boolean
  intro?: boolean
}

declare function ProfileCard(props: ProfileCardProps): ReactElement

export default ProfileCard
