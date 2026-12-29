import { createContext } from 'react'
import type { AuthSession } from './authApi'

export interface AuthContextValue {
  session: AuthSession | null
  signIn: (email: string, password: string) => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)
