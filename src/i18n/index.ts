import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Localization from 'expo-localization';
import { en } from './en';
import { so } from './so';

const resources = { en: { translation: en }, so: { translation: so } };

const initI18n = async () => {
  let savedLang = await AsyncStorage.getItem('@emarket_language');
  const deviceLang = Localization.locale.split('-')[0];
  const lng = savedLang || (deviceLang === 'so' ? 'so' : 'en');

  i18n.use(initReactI18next).init({
    resources,
    lng,
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  });
};

initI18n();

export const changeLanguage = async (lang: 'en' | 'so') => {
  await AsyncStorage.setItem('@emarket_language', lang);
  await i18n.changeLanguage(lang);
};

export default i18n;
