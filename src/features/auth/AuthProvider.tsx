import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react'
import { AuthContext } from './AuthContext'
import { signIn as signInWithApi, type AuthSession } from './authApi'

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<AuthSession | null>(null)

  useEffect(() => {
    if (!session) {
      return
    }

    const timeout = window.setTimeout(
      () => setSession(null),
      Math.max(0, session.expiresAt - Date.now()),
    )

    return () => window.clearTimeout(timeout)
  }, [session])

  const signIn = useCallback(async (email: string, password: string) => {
    const nextSession = await signInWithApi(email, password)
    setSession(nextSession)
  }, [])

  const value = useMemo(() => ({ session, signIn }), [session, signIn])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
