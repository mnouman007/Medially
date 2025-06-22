import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

import localizedStrings from './Strings';
import AsyncStorage from '@react-native-async-storage/async-storage';

type LocalizationContextType = {
    currentLanguage: string;
    setLanguage: (lang: string) => void;
    localizedStrings: typeof localizedStrings;
};

const LocalizationConstants = createContext<LocalizationContextType>({
    currentLanguage: 'en',
    setLanguage: () => {},
    localizedStrings,
});

export const LocalizationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [currentLanguage, setCurrentLanguage] = useState('en');

    useEffect(() => {
        const loadLanguage = async () => {
            const savedLanguage = await AsyncStorage.getItem('selectedLanguage');
            const languageToUse = savedLanguage || 'en';
            setCurrentLanguage(languageToUse);
            localizedStrings.setLanguage(languageToUse);
        };
        loadLanguage();
    }, []);

    const setLanguage = async (lang: string) => {
        try {
            await AsyncStorage.setItem('selectedLanguage', lang);
            setCurrentLanguage(lang);
            localizedStrings.setLanguage(lang);
        } catch (error) {
            console.error('Failed to save the language selection:', error);
        }
    };

    return (
        <LocalizationConstants.Provider
            value={{
                currentLanguage,
                setLanguage,
                localizedStrings,
            }}
        >
            {children}
        </LocalizationConstants.Provider>
    );
};

export const useLocalization = () => useContext(LocalizationConstants);
