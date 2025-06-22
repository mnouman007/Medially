import { Image, StyleSheet, View } from 'react-native';
import React from 'react';
import { useTheme } from '@src/theme/ThemeContext';
import Header from '@src/components/Header';
import CustomText from '@src/components/CustomText';
import { Fonts } from '@src/theme/GlobalStyle';
import images from '@src/assets/images';
import CustomButton from '@src/components/CustomButton';
import localizedStrings, { STRINGS } from '@src/constants/Strings';

const NotificationScreen = ({ navigation }) => {
  const { colors } = useTheme();

  const AllowNotifications = async () => {
    try {
      // let fcmToken = await getFCMToken();

      navigation.navigate(STRINGS.HomeScreen);
    } catch (error) {}
  };

  return (
    <View style={[styles.Main, { backgroundColor: colors.background }]}>
      <View>
        <Header />
      </View>

      <View style={styles.Mid}>
        <Image
          resizeMode="contain"
          style={styles.Logo}
          source={images.Notification}
        />
        <CustomText
          style={[Fonts.large, { color: colors.text }]}
          stringKey="AllowNotifications"
        />
        <CustomText
          style={[
            Fonts.medium,
            {
              color: colors.text,
              textAlign: 'center',
              marginTop: 20,
              lineHeight: 30,
            },
          ]}
          stringKey="AllowLocation"
        />
      </View>
      <View style={styles.ButtonContainer}>
        <CustomButton
          title={localizedStrings.Allow}
          onPress={() => {
            AllowNotifications();
          }}
        />
        <CustomButton
          title={localizedStrings.NotRightNow}
          onPress={() => {}}
          type="primary"
        />
      </View>
    </View>
  );
};

export default NotificationScreen;

const styles = StyleSheet.create({
  Main: {
    flex: 1,
    padding: 16,
  },
  Logo: {
    height: 190,
    width: 190,
    marginBottom: 30,
  },
  Mid: {
    flex: 0.8,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 70,
  },
  ButtonContainer: {
    flex: 0.2,
    justifyContent: 'flex-end',
  },
});
