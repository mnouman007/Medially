import React, { useState } from 'react';
import { FlatList, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/theme/ThemeContext';
import Header from '@src/components/Header';
import CustomText from '@src/components/CustomText';
import { Fonts } from '@src/theme/GlobalStyle';
import images from '@src/assets/images';
import { useTranslation } from 'react-i18next';
import CustomButton from '@src/components/CustomButton';
import { STRINGS } from '@src/constants/Strings';

const SourceScreen = ({navigation}) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);

  const fact = [
    {
      label: 'Very Low',
      description: 'FrequentlyUseSensational',
      color: '#EF4444',
      icon: images.VeryLow,
    },
    {
      label: 'Low',
      description: 'These publications struggle',
      color: '#FB923C',
      icon: images.PartiallyTrue,
    },
    {
      label: 'Mixed',
      description: 'A blend of reliable reporting',
      color: '#FACC15',
      icon: images.Mixed,
    },
    {
      label: 'Very High',
      description: 'Top-tier publications',
      color: '#4ADE80',
      icon: images.VeryHigh,
    },
   
  
  ];
  const handleNavigation = async ()=>{
    navigation.navigate(STRINGS.AllSetScreen)
  };

  return (
    <View style={[styles.Main, { backgroundColor: colors.background }]}>
      <Header />
      <ScrollView showsVerticalScrollIndicator={false}>

     
      <CustomText style={[Fonts.F307, { color: colors.text }]} stringKey='Source Reliability Score' />
      <CustomText style={[Fonts.F18, styles.Description, { color: colors.text,}]} stringKey='Understanding how we evaluate' />

      <FlatList
        data={fact}
        keyExtractor={(item) => item.label}
        contentContainerStyle={styles.container}
        renderItem={({ item }) => {
          const isSelected = selectedLabel === item.label;
          return (
            <TouchableOpacity
              onPress={() => setSelectedLabel(item.label)}
              style={[
                styles.card,
                {
                  borderColor: isSelected ? colors.accent : colors.text,
                  borderWidth: isSelected ? 2 : 1,
                },
              ]}
            >
              <Image resizeMode='center' style={styles.icon} source={item.icon} />
              <View style={styles.textContainer}>
                <Text style={[Fonts.F18, styles.label, { color: item.color }]}>{t(item.label)}</Text>
                <Text style={[Fonts.small, styles.description, { color: colors.text,  }]}>{t(item.description)}</Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />

      <View>
        <CustomButton onPress={()=>{handleNavigation()}} title={t("Next")}/>
        <CustomButton onPress={()=>{}} title={t("Skip")} type='primary'/>
      </View>
       </ScrollView>
    </View>
  );
};

export default SourceScreen;

const styles = StyleSheet.create({
  Main: {
    flex: 1,
    padding: 16,
  },
  Description: {
    lineHeight: 29.25,
    marginVertical: 20,
    opacity:0.6,
  },
  container: {
    paddingBottom: 32,
  },
  card: {
    borderRadius: 8,
    padding: 17,
    marginVertical:10,
    flexDirection: 'row',

  },
  icon: {
    height: 48,
    width: 48,
    marginRight: 16,
    resizeMode: 'contain',
  },
  textContainer: {
    flex: 1,
  },
  label: {
    marginBottom: 4,
  },
  description: {
    opacity:0.6,
  },
});
