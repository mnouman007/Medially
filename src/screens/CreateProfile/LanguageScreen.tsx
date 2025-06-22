import React, { useState, useEffect } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Header from '@src/components/Header';
import { useTheme } from '@src/theme/ThemeContext';
import CustomText from '@src/components/CustomText';
import { Fonts } from '@src/theme/GlobalStyle';
import images from '@src/assets/images';
import CustomButton from '@src/components/CustomButton';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useTranslation } from 'react-i18next';
import { STRINGS } from '@src/constants/Strings';
import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from '@src/Language/i18n';

const LanguageScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);

  const languages = [
    { name: 'en', label: t('English'), flag: images.English },
    { name: 'pt', label: t('Portuguese'), flag: images.Portuguese },
    { name: 'fr', label: t('French'), flag: images.French },
    { name: 'zh', label: t('Chinese'), flag: images.Chinese },
    { name: 'it', label: t('Italian'), flag: images.Italian },
    { name: 'de', label: t('German'), flag: images.German },
    { name: 'es', label: t('Spanish'), flag: images.Spanish },
    { name: 'ru', label: t('Russian'), flag: images.Russia },
    { name: 'ja', label: t('Japanese'), flag: images.Japanese },
    { name: 'tr', label: t('Turkish'), flag: images.Turkish },
  ];

  useEffect(() => {
    AsyncStorage.getItem('selectedLanguage').then(lang => {
      const langObj = languages.find(l => l.name === lang) || languages[0];
      setSelectedLanguage(langObj);
    });
  }, []);

  const changeLanguage = async lang => {
    await i18n.changeLanguage(lang);
    await AsyncStorage.setItem('selectedLanguage', lang);
  };

  const handleLanguageSelect = lang => {
    setSelectedLanguage(lang);
    setShowDropdown(false);
  };

  const handleNavigation = async () => {
    if (selectedLanguage) {
      await changeLanguage(selectedLanguage.name);
      navigation.navigate(STRINGS.ThemeScreen);
    }
  };

  return (
    <View style={[styles.Main, { backgroundColor: colors.background }]}>
      <Header leftTitle="1/5" progressBar={true} progress="20" />

      <View style={styles.Uppar}>
        <CustomText
          style={[Fonts.F247, { color: colors.text }]}
          stringKey="SelectLanguage"
        />

        <TouchableOpacity
          onPress={() => setShowDropdown(!showDropdown)}
          style={[styles.dropdown, { borderColor: colors.text }]}
        >
          {selectedLanguage && (
            <>
              <Image
                source={selectedLanguage.flag}
                style={styles.dropdownFlag}
              />
              <AntDesign
                name={showDropdown ? 'up' : 'down'}
                size={12}
                color={colors.text}
              />
              <Text
                style={[
                  Fonts.F147,
                  styles.dropdownText,
                  { color: colors.text },
                ]}
              >
                {selectedLanguage.label}
              </Text>
            </>
          )}
        </TouchableOpacity>

        {showDropdown && (
          <View style={styles.dropdownList}>
            {languages.map(item => (
              <TouchableOpacity
                key={item.name}
                style={styles.dropdownItem}
                onPress={() => handleLanguageSelect(item)}
              >
                <Image source={item.flag} style={styles.dropdownFlag} />
                <Text
                  style={[
                    Fonts.F147,
                    styles.dropdownText,
                    { color: colors.text },
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <CustomText
          style={[Fonts.heading, styles.quickText, { color: colors.text }]}
          stringKey="QuickSelection"
        />

        <FlatList
          data={languages.filter(lang => lang.name !== selectedLanguage?.name)}
          keyExtractor={item => item.name}
          numColumns={3}
          contentContainerStyle={styles.grid}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.languageItem}
              onPress={() => handleLanguageSelect(item)}
            >
              <Image source={item.flag} style={styles.flag} />
              <Text
                style={[
                  Fonts.F165,
                  styles.languageText,
                  { color: colors.text },
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      <View style={styles.Next}>
        <CustomButton
          onPress={handleNavigation}
          title={t('Next')}
          disabled={!selectedLanguage}
        />
      </View>
    </View>
  );
};

export default LanguageScreen;

const styles = StyleSheet.create({
  Main: {
    flex: 1,
    padding: 16,
  },
  Uppar: {
    alignItems: 'center',
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    width: '100%',
    marginVertical: 12,
    justifyContent: 'flex-start',
    borderBottomWidth: 2,
  },
  dropdownFlag: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
    marginRight: 12,
    borderRadius: 50,
  },
  dropdownText: {
    marginLeft: 10,
  },
  dropdownList: {
    width: '100%',
    borderRadius: 8,
    paddingVertical: 8,
    marginBottom: 12,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  quickText: {
    alignSelf: 'center',
    marginTop: 35,
    marginBottom: 12,
  },
  grid: {
    alignItems: 'center',
  },
  languageItem: {
    alignItems: 'center',
    margin: 14,
    width: 90,
  },
  flag: {
    width: 100,
    height: 70,
    resizeMode: 'cover',
    borderRadius: 6,
  },
  languageText: {
    marginTop: 5,
  },
  Next: {
    flex: 1,
    justifyContent: 'flex-end',
  },
});
