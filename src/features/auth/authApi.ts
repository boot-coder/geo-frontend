import { appConfig } from '../../config/appConfig'
import i18n from '../../i18n'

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

const apiBaseUrl = appConfig.urls.apiBaseUrl

function getRequestLocale(): string {
  return i18n.resolvedLanguage ?? appConfig.localization.defaultLocale
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

async function requestJson(
  path: string,
  init?: RequestInit,
  expectedStatus = 200,
): Promise<unknown> {
  let response: Response

  try {
    response = await fetch(`${apiBaseUrl}${path}`, init)
  } catch {
    throw new Error(i18n.t('errors.apiUnavailable'))
  }

  let payload: unknown

  try {
    payload = await response.json()
  } catch {
    throw new Error(i18n.t('errors.invalidApiResponse'))
  }

  if (!response.ok) {
    const error = isRecord(payload) && isRecord(payload.error) ? payload.error : null
    const message = error && typeof error.message === 'string' ? error.message : null
    throw new Error(
      message ?? i18n.t('errors.requestFailed', { status: response.status }),
    )
  }

  if (response.status !== expectedStatus) {
    throw new Error(
      i18n.t('errors.unexpectedStatus', { status: response.status }),
    )
  }

  return payload
}

function parseLoginResponse(payload: unknown): LoginResponse {
  if (!isRecord(payload)) {
    throw new Error(i18n.t('errors.loginResponseInvalid'))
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
    throw new Error(i18n.t('errors.loginResponseInvalid'))
  }

  return { access_token, token_type, expires_in }
}

function parseUser(payload: unknown): AuthenticatedUser {
  if (
    !isRecord(payload) ||
    typeof payload.id !== 'number' ||
    typeof payload.email !== 'string'
  ) {
    throw new Error(i18n.t('errors.currentUserResponseInvalid'))
  }

  return { id: payload.id, email: payload.email }
}

export async function register(
  email: string,
  password: string,
): Promise<AuthenticatedUser> {
  const payload = await requestJson(
    '/auth/register',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept-Language': getRequestLocale(),
      },
      body: JSON.stringify({ email, password }),
    },
    201,
  )

  return parseUser(payload)
}

export async function signIn(email: string, password: string): Promise<AuthSession> {
  const loginPayload = await requestJson('/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept-Language': getRequestLocale(),
    },
    body: JSON.stringify({ email, password }),
  })
  const loginResponse = parseLoginResponse(loginPayload)

  const userPayload = await requestJson('/auth/me', {
    headers: {
      Authorization: `Bearer ${loginResponse.access_token}`,
      'Accept-Language': getRequestLocale(),
    },
  })

  return {
    accessToken: loginResponse.access_token,
    expiresAt: Date.now() + loginResponse.expires_in * 1000,
    user: parseUser(userPayload),
  }
}
