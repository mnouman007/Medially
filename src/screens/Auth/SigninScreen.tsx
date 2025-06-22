import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useRef, useState } from 'react';
import images from '@src/assets/images';
import CustomText from '@src/components/CustomText';
import { useTheme } from '@src/theme/ThemeContext';
import CustomInput from '@src/components/CustomInput';
import { STRINGS } from '@src/constants/Strings';
import PasswordInput from '@src/components/PasswordInput';
import CustomButton from '@src/components/CustomButton';
import { Fonts } from '@src/theme/GlobalStyle';
import { useTranslation } from 'react-i18next';
import { useSnackbar } from '@src/components/SnackbarProvider';

const SigninScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const passwordRef = useRef(null);
  const {show}= useSnackbar();
  const handleSignIn=()=>{
    if (!email){
      show("Email Is Required")
    }
    else if (!password){
      show("Password Is Required")
    }
    else {
      show("Sign In Done")
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      style={{ flex: 1 }}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.Main, { backgroundColor: colors.background }]}>
          <View style={styles.logoContainer}>
            <Image
              style={styles.logoStyle}
              resizeMode="contain"
              source={images.Logo}
            />
          </View>

          <View style={styles.SignContainer}>
            <CustomText
              stringKey="SignIn"
              style={[Fonts.large, { textAlign: 'center', color: colors.text }]}
            />
          </View>

          <View style={styles.InputContainers}>
            <View>
              <CustomInput
                placeholder={t('EnterEmailAddress')}
                Value={email}
                type="email"
                keyboardtype="email-address"
                returnkeytype="next"
                onChange={value => setEmail(value)}
                onsubmitediting={() => passwordRef.current?.focus()}
                title="Email"
              />
            </View>

            <PasswordInput
              value={password}
              placeholder={t('EnterPassword')}
              onChangeText={value => setPassword(value)}
              reference={passwordRef}
              returnKeyType="done"
              onSubmitEditing={() => {}}
              title="Password"
            />

            <TouchableOpacity
              style={styles.ForgotContainer}
              onPress={() => {}}
              hitSlop={styles.HitSlop}
            >
              <CustomText
                stringKey="ForgotPassword"
                style={[Fonts.small, { marginTop: 0, color: colors.text }]}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.buttonContainer}>
            <CustomButton
              onPress={() => {
                handleSignIn();
              }}
              title='SignIn'
              type="primary"
            />
          </View>

          <View style={styles.DontHave}>
            <CustomText
              style={[Fonts.heading, { color: colors.text, marginRight:5, }]}
              stringKey="DontHaveAccount"
            />
            <TouchableOpacity
              activeOpacity={0.7}
              hitSlop={styles.HitSlop}
              onPress={() => {
                navigation.navigate(STRINGS.SignUpScreen);
              }}
            >
              <CustomText
                stringKey="SignUp"
                style={[
                  Fonts.F18,
                  {
                    color: colors.accent,
                  },
                ]}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.termsContainer}>
            <CustomText
              style={[Fonts.heading, { color: colors.text }]}
              stringKey="AgreeOur"
            />
            <TouchableOpacity hitSlop={styles.HitSlop} onPress={() => {}}>
              <CustomText
                stringKey="TermsOfService"
                style={[
                  Fonts.heading,
                  ,
                  {
                    color: colors.accent,
                    marginTop: 5,
                  },
                ]}
              />
            </TouchableOpacity>
            <Text style={[styles.And, { color: colors.text }]}> {t("And")} </Text>
            <TouchableOpacity hitSlop={styles.HitSlop} onPress={() => {}}>
              <CustomText
                stringKey="PrivacyPolicy"
                style={[
                  Fonts.heading,

                  {
                    color: colors.accent,
                    marginTop: 5,
                  },
                ]}
              />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default SigninScreen;

const styles = StyleSheet.create({
  Main: {
    flex: 1,
    padding: 16,
  },
  logoStyle: {
    height: 99,
    width: 162,
  },
  logoContainer: {
    flex: 0.3,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  SignContainer: {
    flex: 0.1,
    marginTop:10,
  },
  InputContainers: {
    flex: 0.1,

  },
  PasswordContainer: {
    marginTop: 25,
  },
  ForgotContainer: {
    marginTop: -10,
    // backgroundColor:'red',
    alignSelf: 'flex-end',
  },
  HitSlop: {
    top: 10,
    bottom: 10,
    left: 10,
    right: 10,
  },
  DontHave: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'center',
    flex: 0.2,
  },
  buttonContainer: {
    flex: 0.05,
  },
  And: {
    fontSize: 16,
    fontFamily: 'Nunito-Bold',
  },
  termsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    flex: 0.3,
  },
  signupText: { fontSize: 18, fontFamily: 'Nunito-Bold' },
});
