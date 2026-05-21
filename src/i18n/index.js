import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: { translation: { dashboard: 'Dashboard', users: 'Users', reports: 'Reports', settings: 'Settings' } },
  hi: { translation: { dashboard: 'डैशबोर्ड', users: 'उपयोगकर्ता', reports: 'रिपोर्ट', settings: 'सेटिंग्स' } },
  te: { translation: { dashboard: 'డాష్ బోర్డ్', users: 'వినియోగదారులు', reports: 'నివేదికలు', settings: 'సెట్టింగులు' } },
}

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

export default i18n
