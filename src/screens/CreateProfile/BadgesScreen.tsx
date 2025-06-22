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

const BadgesScreen = ({navigation}) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);

  const fact = [
    {
      label: 'True',
      description: 'Fully supported by reliable, verifiable evidence',
      color: '#4ADE80',
      icon: images.True,
    },
    {
      label: 'Mostly True',
      description: 'Largely accurate, but with minor omissions or nuances missing.',
      color: '#60A5FA',
      icon: images.MostlyTrue,
    },
    {
      label: 'Partially True',
      description: 'Contains some correct elements alongside significant inaccuracies or gaps.',
      color: '#FB923C',
      icon: images.PartiallyTrue,
    },
    {
      label: 'Mostly False',
      description: 'A kernel of truth buried in largely incorrect or misleading claims.',
      color: '#F87171',
      icon: images.MostlyFalse,
    },
    {
      label: 'Pants on Fire',
      description: 'Blatantly and egregiously false—often sensational or malicious.',
      color: '#EF4444',
      icon: images.PantsOnFire,
    },
    {
      label: 'Unverified',
      description: 'Checked but lacking any credible sources to confirm or debunk.',
      color: '#C084FC',
      icon: images.Unverified,
    },
    {
      label: 'Unknown',
      description: 'No attempt to verify yet, or claim falls outside available expertise.',
      color: '#9CA3AF',
      icon: images.Unknown,
    },
    {
      label: 'Disputed',
      description: 'Credible sources conflict, no clear consensus on accuracy',
      color: '#FACC15',
      icon: images.Disputed,
    },
    {
      label: 'Misleading',
      description: 'Technically accurate but presented in a way that leads to false conclusions.',
      color: '#FBBF24',
      icon: images.Misleading,
    },
  ];
  const handleNavigation=()=>{
    navigation.navigate(STRINGS.SourceScreen)
  }

  return (
    <View style={[styles.Main, { backgroundColor: colors.background }]}>
      <Header />
      <ScrollView showsVerticalScrollIndicator={false}>

     
      <CustomText style={[Fonts.F307, { color: colors.text }]} stringKey='BadgesExplanation' />
      <CustomText style={[Fonts.F18, styles.Description, { color: colors.text,}]} stringKey='UnderStandingOurFact' />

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
        <CustomButton onPress={()=>{navigation.navigate(STRINGS.SourceScreen)}} title={t("Skip")} type='primary'/>
      </View>
       </ScrollView>
    </View>
  );
};

export default BadgesScreen;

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
