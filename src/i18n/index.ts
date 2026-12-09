import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import de from './locales/de.json';
import ru from './locales/ru.json';

/** Add a language: create locales/<code>.json and register it here. */
export const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'de', label: 'Deutsch', short: 'DE' },
  { code: 'ru', label: 'Русский', short: 'RU' },
] as const;
export type LanguageCode = (typeof LANGUAGES)[number]['code'];

const STORAGE_KEY = 'kavkaz.lang';
const supported = LANGUAGES.map((l) => l.code) as string[];

function initialLanguage(): LanguageCode {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && supported.includes(stored)) return stored as LanguageCode;
  } catch { /* storage unavailable */ }
  return 'en'; // brand default language
}

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, de: { translation: de }, ru: { translation: ru } },
  lng: initialLanguage(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  returnObjects: true,
});

i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng;
  try { localStorage.setItem(STORAGE_KEY, lng); } catch { /* ignore */ }
});
document.documentElement.lang = i18n.language;

export default i18n;
