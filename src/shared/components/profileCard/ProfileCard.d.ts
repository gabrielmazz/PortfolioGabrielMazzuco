import type { ReactElement } from 'react'

export interface ProfileCardProps {
  avatarUrl?: string
  name?: string
  title?: string
  theme?: 'dark' | 'light'
  radius?: number
  contactText?: string
  showUserInfo?: boolean
  intro?: boolean
}

declare function ProfileCard(props: ProfileCardProps): ReactElement

export default ProfileCard
