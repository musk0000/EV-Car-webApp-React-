import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './components/features/localization/translations/en.json';
// import de from '../localization/translatsions/de.json'; // if you have German
import fr from './components/features/localization/translations/fr.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    debug: true,
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: { translation: en },
      fr: { translation: fr }, // optional
    },
  });

export default i18n;
