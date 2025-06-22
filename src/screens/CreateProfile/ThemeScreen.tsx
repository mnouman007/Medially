import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import React from 'react';
import Header from '@src/components/Header';
import { useTheme } from '@src/theme/ThemeContext';
import CustomText from '@src/components/CustomText';
import { Fonts } from '@src/theme/GlobalStyle';
import images from '@src/assets/images';
import CustomButton from '@src/components/CustomButton';
import { STRINGS } from '@src/constants/Strings';

const ThemeScreen = ({ navigation }) => {
  const { colors, theme, setTheme } = useTheme();

  const handleNavigation = async () => {
    navigation.navigate(STRINGS.SocialScreen);
  };
  return (
    <View style={[styles.Main, { backgroundColor: colors.background }]}>
      <View>
        <Header leftTitle="2/5" progressBar={true} progress="40" />
      </View>
      <View style={styles.Uppar}>
        <CustomText
          style={[Fonts.F247, { color: colors.text }]}
          stringKey="SelectTheme"
        />
      </View>
      <View>
        <Image
          style={styles.Icon}
          resizeMode="contain"
          source={images.ThemeIcon}
        />
      </View>
      <View style={styles.ButtonContainer}>
        <TouchableOpacity
          style={[
            styles.Buttons,
            {
              borderColor: colors.text,
              borderWidth: theme === 'dark' ? 1 : 0,
              backgroundColor: colors.background,
            },
          ]}
          onPress={() => {
            setTheme('dark');
          }}
        >
          <CustomText
            stringKey="DarkTheme"
            style={[Fonts.F247, { color: colors.text, textAlign: 'center' }]}
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.Buttons,
            {
              borderColor: colors.text,
              borderWidth: theme === 'light' ? 1 : 0,
              backgroundColor: colors.background,
            },
          ]}
          onPress={() => {
            setTheme('light');
          }}
        >
          <CustomText
            stringKey="LightTheme"
            style={[Fonts.F247, { color: colors.text, textAlign: 'center' }]}
          />
        </TouchableOpacity>
      </View>
      <View style={styles.Next}>
        <CustomButton
          onPress={() => {
            handleNavigation();
          }}
          title="Next"
        />
      </View>
    </View>
  );
};

export default ThemeScreen;

const styles = StyleSheet.create({
  Main: {
    flex: 1,
    padding: 16,
  },
  Uppar: {
    alignItems: 'center',
  },
  Icon: {
    height: 362,
    width: '100%',
    marginTop: 20,
  },
  ButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    marginVertical: 20,
  },
  Buttons: {
    borderRadius: 20,
    height: 117,
    justifyContent: 'center',
    alignItems: 'center',
    width: 133,
  },
  Next: {
    flex: 1,
    justifyContent: 'flex-end',
  },
});
