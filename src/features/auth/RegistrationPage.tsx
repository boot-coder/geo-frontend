import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { appConfig } from '../../config/appConfig'
import { register, type AuthenticatedUser } from './authApi'
import './AuthPages.css'

function RegistrationPage() {
  const { t } = useTranslation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [createdAccount, setCreatedAccount] = useState<AuthenticatedUser | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage(null)

    if (password !== confirmPassword) {
      setErrorMessage(t('registration.passwordMismatch'))
      return
    }

    setIsSubmitting(true)

    try {
      const account = await register(email.trim().toLowerCase(), password)
      setCreatedAccount(account)
      setPassword('')
      setConfirmPassword('')
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : t('registration.requestFailed'),
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="login-page register-page">
      <aside className="login-aside">
        <Link
          className="login-brand"
          to="/"
          aria-label={t('common.homeAriaLabel', { brand: t('common.brandName') })}
        >
          <span className="login-brand-mark" aria-hidden="true">G</span>
          <span>{t('common.brandName')}</span>
        </Link>
        <div className="login-aside-copy">
          <p className="login-eyebrow">{t('registration.eyebrow')}</p>
          <h1>{t('registration.asideTitle')}</h1>
          <p>{t('registration.asideDescription')}</p>
        </div>
        <div className="login-map-art" aria-hidden="true">
          <svg viewBox="0 0 480 320" fill="none">
            <path d="M-20 66c77-73 150-41 199 2 50 44 92 44 145 6 55-39 103-24 177 10" />
            <path d="M-20 94c73-69 145-42 193 2 52 47 99 53 154 18 57-36 104-18 174 14" />
            <path d="M-20 126c73-65 139-38 187 8 53 50 104 62 163 30 58-32 106-11 172 20" />
            <path d="M-20 160c70-59 132-30 181 17 56 53 111 71 174 42 60-27 108-3 167 26" />
            <path d="M-20 196c65-53 126-22 176 27 58 56 119 80 183 54 62-24 110 4 163 31" />
            <path d="M-20 234c61-48 119-14 171 36 61 59 125 89 193 67 62-20 109 10 158 35" />
            <path d="M-20 273c55-43 113-7 166 44 63 61 132 98 202 79 65-17 108 15 152 39" />
            <path d="M54-20c24 54 24 110 3 165-23 59-20 113 7 170" />
            <path d="M104-20c19 57 16 112-4 168-20 57-15 112 13 169" />
            <path d="M157-20c13 58 10 114-7 170-17 56-10 112 20 168" />
            <path d="M211-20c7 59 4 115-10 171-13 56-4 111 28 167" />
            <path d="M266-20c1 59-3 115-13 171-10 56 2 111 34 167" />
            <path d="M322-20c-5 59-9 115-16 171-7 56 8 111 40 167" />
            <path d="M379-20c-10 59-15 115-19 171-3 56 14 111 46 167" />
            <path d="M436-20c-15 59-21 115-22 171-1 56 20 111 51 167" />
          </svg>
          <span className="login-map-marker">⌖</span>
          <span className="login-map-label">{t('registration.mapLabel')}</span>
        </div>
        <p className="login-aside-foot">{t('registration.asideFoot')}</p>
      </aside>

      <section className="login-content" aria-labelledby="registration-heading">
        <div className="login-form-wrap">
          <Link className="login-back-link" to="/">
            {t('registration.backToHome')}
          </Link>

          {createdAccount ? (
            <div className="registration-success" role="status">
              <p className="login-eyebrow login-eyebrow-dark">
                {t('registration.successEyebrow')}
              </p>
              <h2 id="registration-heading">{t('registration.successTitle')}</h2>
              <p className="login-intro">
                {t('registration.successDescription', { email: createdAccount.email })}
              </p>
              <p className="registration-success-note">
                {t('registration.successNote')}
              </p>
              {appConfig.features.login ? (
                <Link className="login-submit registration-success-link" to="/login">
                  {t('registration.successSignIn')}
                  <span aria-hidden="true">→</span>
                </Link>
              ) : (
                <p className="registration-success-note">
                  {t('common.featureUnavailable')}
                </p>
              )}
            </div>
          ) : (
            <>
              <p className="login-eyebrow login-eyebrow-dark">
                {t('registration.welcome')}
              </p>
              <h2 id="registration-heading">{t('registration.title')}</h2>
              <p className="login-intro">{t('registration.description')}</p>

              <form className="login-form" onSubmit={handleSubmit}>
                <label htmlFor="register-email">{t('registration.email')}</label>
                <input
                  id="register-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder={t('registration.emailPlaceholder')}
                  required
                />

                <label htmlFor="register-password">{t('registration.password')}</label>
                <input
                  id="register-password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  minLength={12}
                  maxLength={128}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder={t('registration.passwordPlaceholder')}
                  aria-describedby="register-password-hint"
                  required
                />
                <p className="register-password-hint" id="register-password-hint">
                  {t('registration.passwordHint')}
                </p>

                <label htmlFor="register-confirm-password">
                  {t('registration.confirmPassword')}
                </label>
                <input
                  id="register-confirm-password"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  minLength={12}
                  maxLength={128}
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  placeholder={t('registration.confirmPasswordPlaceholder')}
                  required
                />

                {errorMessage && (
                  <p className="login-error" role="alert">{errorMessage}</p>
                )}

                <button className="login-submit" type="submit" disabled={isSubmitting}>
                  {isSubmitting
                    ? t('registration.submitting')
                    : t('registration.submit')}
                  {!isSubmitting && <span aria-hidden="true">→</span>}
                </button>
              </form>

              <p className="login-register-note">
                {appConfig.features.login ? (
                  <>
                    {t('registration.signInPrompt')}{' '}
                    <Link to="/login">{t('registration.signInAction')}</Link>
                  </>
                ) : (
                  t('common.featureUnavailable')
                )}
              </p>
            </>
          )}
        </div>
      </section>
    </main>
  )
}

export default RegistrationPage
