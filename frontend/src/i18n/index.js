import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import am from './am.json';

const STORAGE_KEY = 'wp_lang';
const SUPPORTED_LANGS = ['en', 'am'];

function readSavedLanguage() {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED_LANGS.includes(saved)) return saved;
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return 'en';
}

function applyDocumentLang(lang) {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
  }
}

const initialLang = readSavedLanguage();

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    am: { translation: am },
  },
  lng: initialLang,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

applyDocumentLang(initialLang);

i18n.on('languageChanged', (lng) => {
  const normalized = SUPPORTED_LANGS.includes(lng) ? lng : 'en';
  applyDocumentLang(normalized);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, normalized);
    } catch {
      // Ignore storage write errors
    }
  }
});

export { STORAGE_KEY };
export default i18n;
