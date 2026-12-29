export interface AuthenticatedUser {
  id: number
  email: string
}

export interface AuthSession {
  accessToken: string
  expiresAt: number
  user: AuthenticatedUser
}

interface LoginResponse {
  access_token: string
  token_type: 'bearer'
  expires_in: number
}

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/+$/, '')

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

async function requestJson(path: string, init?: RequestInit): Promise<unknown> {
  let response: Response

  try {
    response = await fetch(`${apiBaseUrl}${path}`, init)
  } catch {
    throw new Error(
      'Could not reach the authentication API. Check that the backend is running and VITE_API_BASE_URL is set correctly.',
    )
  }

  let payload: unknown

  try {
    payload = await response.json()
  } catch {
    throw new Error('The authentication API returned an invalid response.')
  }

  if (!response.ok) {
    const error = isRecord(payload) && isRecord(payload.error) ? payload.error : null
    const message = error && typeof error.message === 'string' ? error.message : null
    throw new Error(message ?? `Authentication request failed (${response.status}).`)
  }

  return payload
}

function parseLoginResponse(payload: unknown): LoginResponse {
  if (!isRecord(payload)) {
    throw new Error('The login API response is missing required fields.')
  }

  const { access_token, token_type, expires_in } = payload
  if (
    typeof access_token !== 'string' ||
    access_token.length === 0 ||
    token_type !== 'bearer' ||
    typeof expires_in !== 'number' ||
    !Number.isFinite(expires_in) ||
    expires_in <= 0
  ) {
    throw new Error('The login API response is missing required fields.')
  }

  return { access_token, token_type, expires_in }
}

function parseUser(payload: unknown): AuthenticatedUser {
  if (
    !isRecord(payload) ||
    typeof payload.id !== 'number' ||
    typeof payload.email !== 'string'
  ) {
    throw new Error('The current-user API response is missing required fields.')
  }

  return { id: payload.id, email: payload.email }
}

export async function signIn(email: string, password: string): Promise<AuthSession> {
  const loginPayload = await requestJson('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  const loginResponse = parseLoginResponse(loginPayload)

  const userPayload = await requestJson('/auth/me', {
    headers: { Authorization: `Bearer ${loginResponse.access_token}` },
  })

  return {
    accessToken: loginResponse.access_token,
    expiresAt: Date.now() + loginResponse.expires_in * 1000,
    user: parseUser(userPayload),
  }
}
