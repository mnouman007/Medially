import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import en from '@src/Language/en.json';
import de from '@src/Language/de.json';
import es from '@src/Language/es.json';
import fr from '@src/Language/fr.json';
import it from '@src/Language/it.json';
import ja from '@src/Language/ja.json';
import pt from '@src/Language/pt.json';
import ru from '@src/Language/ru.json';
import tr from '@src/Language/tr.json';
import zh from '@src/Language/zh.json';

const languageDetector = {
  type: 'languageDetector',
  async: true,
  detect: async (callback: (lang: string) => void) => {
    try {
      const savedLang = await AsyncStorage.getItem('selectedLanguage');
      const fallbackLang = savedLang || 'en';
      callback(fallbackLang);
    } catch (error) {
      console.warn('Language detection failed, defaulting to English.');
      callback('en');
    }
  },
  init: () => {},
  cacheUserLanguage: async (lang: string) => {
    try {
      await AsyncStorage.setItem('selectedLanguage', lang);
    } catch (error) {
      console.warn('Failed to cache language:', error);
    }
  },
};

i18n
  .use(languageDetector as any)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    debug: __DEV__,
    supportedLngs: ['en', 'fr', 'zh', 'pt', 'ru', 'ja', 'it', 'de', 'es', 'tr'],
    resources: {
      en: { translation: en },
      fr: { translation: fr },
      zh: { translation: zh },
      pt: { translation: pt },
      ru: { translation: ru },
      ja: { translation: ja },
      it: { translation: it },
      de: { translation: de },
      es: { translation: es },
      tr: { translation: tr },
    },
    interpolation: {
      escapeValue: false,
    },
    compatibilityJSON: 'v3',
  });

export default i18n;
