// LocalizationProvider.tsx
import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import i18n from 'i18next';
import { useTranslation } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';

type LocalizationContextType = {
  currentLanguage: string;
  setLanguage: (lang: string) => void;
};

const LocalizationContext = createContext<LocalizationContextType>({
  currentLanguage: 'en',
  setLanguage: () => {},
});

export const LocalizationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const { i18n: i18next } = useTranslation();

  useEffect(() => {
    const loadLanguage = async () => {
      const savedLang = await AsyncStorage.getItem('selectedLanguage');
      const lang = savedLang || 'en';
      setCurrentLanguage(lang);
      i18next.changeLanguage(lang);
    };
    loadLanguage();
  }, []);

  const setLanguage = async (lang: string) => {
    await AsyncStorage.setItem('selectedLanguage', lang);
    setCurrentLanguage(lang);
    i18next.changeLanguage(lang);
  };

  return (
    <LocalizationContext.Provider value={{ currentLanguage, setLanguage }}>
      {children}
    </LocalizationContext.Provider>
  );
};

export const useLocalization = () => useContext(LocalizationContext);
