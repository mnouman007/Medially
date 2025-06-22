import { Image, StyleSheet, Text, View } from 'react-native';
import React, { useRef } from 'react';
import Header from '@src/components/Header';
import { useTheme } from '@src/theme/ThemeContext';
import images from '@src/assets/images';
import CustomText from '@src/components/CustomText';
import { Fonts } from '@src/theme/GlobalStyle';
import localizedStrings, { STRINGS } from '@src/constants/Strings';
import OTPInput from '@src/components/OTPInput';
import CustomButton from '@src/components/CustomButton';

const OTPScreen = ({ navigation, route }) => {
  const { colors } = useTheme();
  const otpRef = useRef(null);
  const email = route?.params?.email || 'example@gmail.com';

  const HandleOnComplete = async otp => {
    navigation.replace(STRINGS.VerifiedScreen);
    console.log(otp);
  };

  return (
    <View style={[styles.Main, { backgroundColor: colors.background }]}>
      <Header />
      <View style={styles.EmailContainer}>
        <Image style={styles.EmailIcon} source={images.EmailIcon} />
        <CustomText
          style={[
            Fonts.large,
            { color: colors.text, textAlign: 'center', marginVertical: 10 },
          ]}
          stringKey="VerifyYourEmail"
        />

        <View style={styles.messageWrapper}>
          <Text
            style={[
              Fonts.medium,
              { color: colors.text, textAlign: 'center', lineHeight: 25 },
            ]}
          >
            {localizedStrings.VerificationCodeSended}
            <Text style={{ color: colors.accent }}> ({email}).</Text>
          </Text>
          <CustomText
            style={[Fonts.medium, { color: colors.text, textAlign: 'center' }]}
            stringKey="PleaseVerifyYourEmailGetStarted"
          />
        </View>

        <CustomText
          stringKey="EnterTheCodeHere"
          style={[Fonts.heading, { color: colors.text, marginTop: 30 }]}
        />
      </View>
      <View>
        <OTPInput
          inputStyle={{ color: colors.text }}
          ref={otpRef}
          onOTPComplete={otp => {
            HandleOnComplete(otp);
          }}
        />
      </View>
      <View>
        <CustomText
          style={[
            Fonts.medium,
            styles.AskingAboutEmail,
            { color: colors.text },
          ]}
          stringKey="DidntReceiveAnEmail"
        />
        <CustomButton
          onPress={() => {
            navigation.navigate(STRINGS.VerifiedScreen);
          }}
          title={localizedStrings.ResendEmail}
        />
      </View>
    </View>
  );
};

export default OTPScreen;

const styles = StyleSheet.create({
  Main: {
    flex: 1,
    padding: 16,
  },
  EmailContainer: {
    alignItems: 'center',
    // paddingHorizontal: 20,
    // marginTop: 20,
  },
  EmailIcon: {
    height: 121,
    width: 121,
    marginBottom: 16,
  },
  messageWrapper: {
    marginTop: 10,
    // paddingHorizontal: 10,
  },
  borderStyleBase: {
    width: 30,
    height: 45,
  },

  borderStyleHighLighted: {
    borderColor: '#03DAC6',
  },

  underlineStyleBase: {
    width: 30,
    height: 45,
    borderWidth: 0,
    borderBottomWidth: 1,
  },

  underlineStyleHighLighted: {
    borderColor: '#03DAC6',
  },
  AskingAboutEmail: {
    marginVertical: 40,
    textAlign: 'center',
  },
});
