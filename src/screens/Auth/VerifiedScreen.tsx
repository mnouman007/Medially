import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import images from '@src/assets/images';
import CustomText from '@src/components/CustomText';
import { Fonts } from '@src/theme/GlobalStyle';
import { useTheme } from '@src/theme/ThemeContext';
import CustomButton from '@src/components/CustomButton';
import localizedStrings, { STRINGS } from '@src/constants/Strings';

const VerifiedScreen = ({ navigation }) => {
  const { colors } = useTheme();
  return (
    <View style={[styles.Main, { backgroundColor: colors.background }]}>
      <View style={styles.Mid}>
        <Image
          resizeMode="contain"
          style={styles.Logo}
          source={images.Verification}
        />
        <CustomText
          style={[Fonts.large, styles.VerifiedText, { color: colors.text }]}
          stringKey="YourEmailVerifiedSuccessfully"
        />
      </View>
      <View>
        <CustomButton
          onPress={() => {
            navigation.navigate(STRINGS.WelcomeScreen);
          }}
          title={localizedStrings.GetStarted}
        />
      </View>
    </View>
  );
};

export default VerifiedScreen;

const styles = StyleSheet.create({
  Main: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
  },
  Logo: {
    height: 159.16,
    width: 150.58,
  },
  Mid: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  VerifiedText: {
    textAlign: 'center',
    marginVertical: 30,
  },
});
