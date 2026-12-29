import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { appConfig } from '../config/appConfig'
import en from './locales/en'

void i18n.use(initReactI18next).init({
  resources: { en: { translation: en } },
  lng: appConfig.localization.defaultLocale,
  fallbackLng: appConfig.localization.fallbackLocale,
  supportedLngs: [...appConfig.localization.supportedLocales],
  interpolation: { escapeValue: false },
})

export default i18n
