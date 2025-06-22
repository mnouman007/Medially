import { Image, StyleSheet, View } from 'react-native';
import { useTheme } from '@src/theme/ThemeContext';
import { STRINGS } from '@src/constants/Strings';
import images from '@src/assets/images';
import { useEffect } from 'react';
import * as React from 'react';

const SplashScreen = ({ navigation }) => {
  const { colors } = useTheme();
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate(STRINGS.SigninScreen);
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={[styles.Main, { backgroundColor: colors.background }]}>
      <Image style={styles.Logo} source={images.SplashLogo} />
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  Main: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  Logo: {
    height: 223,
    width: 223,
  },
});
