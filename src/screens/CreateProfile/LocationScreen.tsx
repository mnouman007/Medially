import { Alert, Image, StyleSheet, View } from 'react-native';
import React from 'react';
import { useTheme } from '@src/theme/ThemeContext';
import Header from '@src/components/Header';
import CustomText from '@src/components/CustomText';
import { Fonts } from '@src/theme/GlobalStyle';
import images from '@src/assets/images';
import CustomButton from '@src/components/CustomButton';
import localizedStrings, { STRINGS } from '@src/constants/Strings';
import { getLocationPermissions } from '@src/permissions';
import Geolocation from '@react-native-community/geolocation';

const LocationScreen = ({ navigation }) => {
  const { colors } = useTheme();

  const handleLocationPermission = async () => {
    // getLocationPermissions(async value => {
    //   if (value) {
    //     Geolocation.getCurrentPosition(
    //       async info => {
    //         const lat = await info?.coords?.latitude;
    //         const long = await info?.coords?.longitude;
    //         try {
    //           let formData = new FormData();
    //           formData.append('lat', lat);
    //           formData.append('long', long);

    //           navigation.navigate(STRINGS.NotificationScreen);
    //         } catch (error) {
    //           Alert.alert(error?.response?.data?.message);
    //         }
    //       },
    //       error => {
    //         Alert.alert(error.message);
    //       },
    //     );
    //   }
    // });

    navigation.navigate(STRINGS.NotificationScreen);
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
          source={images.Location}
        />
        <CustomText
          style={[Fonts.large, { color: colors.text }]}
          stringKey="EnableLocation"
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
          title={localizedStrings.Enable}
          onPress={() => {
            handleLocationPermission();
          }}
        />
        <CustomButton
          title={localizedStrings.NotRightNow}
          onPress={() => {
            navigation.navigate(STRINGS.NotificationScreen);
          }}
          type="primary"
        />
      </View>
    </View>
  );
};

export default LocationScreen;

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
    paddingBottom: 60,
  },
  ButtonContainer: {
    flex: 0.2,
    justifyContent: 'flex-end',
  },
});
