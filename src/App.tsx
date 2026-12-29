import './i18n'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import HomePage from './components/home/HomePage'
import { appConfig } from './config/appConfig'
import { AuthProvider } from './features/auth/AuthProvider'
import LoginPage from './features/auth/LoginPage'

function FeatureUnavailable() {
  const { t } = useTranslation()

  return (
    <main className="feature-unavailable">
      <p>{t('common.featureUnavailable')}</p>
    </main>
  )
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={appConfig.features.home ? <HomePage /> : <FeatureUnavailable />}
          />
          <Route
            path="/login"
            element={appConfig.features.login ? <LoginPage /> : <FeatureUnavailable />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
