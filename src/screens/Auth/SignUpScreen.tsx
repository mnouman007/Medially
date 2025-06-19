import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import React, { useRef, useState } from 'react';
import CustomText from '@src/components/CustomText';
import { useTheme } from '@src/theme/ThemeContext';
import images from '@src/assets/images';
import CustomInput from '@src/components/CustomInput';
import localizedStrings from '@src/constants/Strings';
import PasswordInput from '@src/components/PasswordInput';
import CustomButton from '@src/components/CustomButton';
import PhoneInput from 'react-native-phone-input';
import { Fonts } from '@src/theme/GlobalStyle';
const countryPhoneLengths = {
  US: 10, // USA: 10 digits
  IN: 10, // India: 10 digits
  UK: 10, // UK: 10 digits
  PK: 10, // Pakistan: 11 digits
  AU: 9,
  // Australia: 9 digits
};

const SignUpScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [pass, setPass] = useState('');
  const [password, setPassword] = useState('');
  const [formattedValue, setFormattedValue] = useState('');
  const [error, setError] = useState({ name: '', phone: '' });
  const [countryCode, setCountryCode] = useState('US');
  const maxLength = countryPhoneLengths[countryCode] || 10;
  const [value, setValue] = useState('');

  const LastNameRef = useRef(null);
  const emailRef = useRef(null);
  const usernameRef = useRef(null);
  const phoneRef = useRef(null);
  const passRef = useRef(null);
  const passwordRef = useRef(null);
  const phoneInput = useRef<PhoneInput>(null);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1 }}
    >
      <View style={[styles.Main, { backgroundColor: colors.background }]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.logoContainer}>
            <Image
              style={styles.logoStyle}
              resizeMode="contain"
              source={images.Logo}
            />
          </View>

          <View style={styles.SignContainer}>
            <CustomText
              stringKey="SignUp"
              style={[Fonts.large, { textAlign: 'center', color: colors.text }]}
            />
            <CustomText
              stringKey="PleaseEnterCredentialsSignUp"
              style={[
                Fonts.medium,
                { textAlign: 'center', marginTop: 15, color: colors.text },
              ]}
            />
          </View>

          <View style={{ paddingTop: 20 }}>
            <View style={styles.row}>
              <View style={styles.halfWidth}>
                <CustomInput
                  placeholder={localizedStrings.FirstName}
                  Value={firstName}
                  type="email"
                  keyboardtype="default"
                  returnkeytype="next"
                  onChange={value => setFirstName(value)}
                  onsubmitediting={() => LastNameRef.current?.focus()}
                  title="FirstName"
                />
              </View>

              <View style={styles.halfWidth}>
                <CustomInput
                  reference={LastNameRef}
                  placeholder={localizedStrings.LastName}
                  Value={lastName}
                  type="email"
                  keyboardtype="default"
                  returnkeytype="next"
                  onChange={value => setLastName(value)}
                  onsubmitediting={() => usernameRef.current?.focus()}
                  title="LastName"
                />
              </View>
            </View>

            <CustomInput
              reference={usernameRef}
              placeholder={localizedStrings.EnterUsername}
              Value={username}
              type="email"
              keyboardtype="default"
              returnkeytype="next"
              onChange={value => setUsername(value)}
              onsubmitediting={() => emailRef.current?.focus()}
              title="Username"
            />

            <CustomInput
              reference={emailRef}
              placeholder={localizedStrings.EnterEmailAddress}
              Value={email}
              type="email"
              keyboardtype="email-address"
              returnkeytype="next"
              onChange={value => setEmail(value)}
              onsubmitediting={() => phoneRef.current?.focus()}
              title="Email"
            />

            {/* <CustomText
              stringKey="PhoneNumber"
              type="heading"
              style={styles.inputLabel}
            /> */}
            {/* <PhoneInput
                
                    ref={phoneInput}
                    containerStyle={[styles.phoneContainer,{borderColor: colors.text,}]}
                    textContainerStyle={[styles.phoneNumber,{borderBottomWidth:1, borderColor:'red', width:'100%'}]}
                    defaultValue={value}
                    defaultCode="US"
                    layout="first"
                    onChangeText={text => setValue(text)}
                    onChangeFormattedText={text => setFormattedValue(text)}
                    onChangeCountry={country => {
                      setCountryCode(country.cca2);
                      setValue('');
                      setFormattedValue('');
                    }}
                    textInputProps={{
                      maxLength: maxLength || 15,
                      keyboardType: 'numeric',
                    }}
                  /> */}
            {/* <View style={[styles.container, { marginBottom: 25 }]}>
              <PhoneInput
                ref={phoneRef}
                initialCountry="uk"
                textStyle={{
                  fontSize: 16,
                  color: colors.text,
                  fontFamily: 'Nunito-Regular',
                }}
                value={phone}
                onChangePhoneNumber={number => setPhone(number)}
                style={{
                  marginHorizontal: 10,
                  marginTop: 4,
                  padding: 12,
                  borderBottomWidth: 1,
                  borderColor: colors.text,
                  borderRadius: 8,
                }}
                textProps={{
                  returnKeyType: 'next',
                  onSubmitEditing: () => passRef.current?.focus(),
                  keyboardType: 'phone-pad',
                }}
              />
            </View> */}

            <PasswordInput
              value={pass}
              placeholder={localizedStrings.EnterPassword}
              onChangeText={value => setPass(value)}
              reference={passRef}
              returnKeyType="next"
              onSubmitEditing={() => passwordRef.current?.focus()}
              title="Password"
            />

            <PasswordInput
              value={password}
              placeholder={localizedStrings.EnterPassword}
              onChangeText={value => setPassword(value)}
              reference={passwordRef}
              returnKeyType="done"
              onSubmitEditing={() => {}}
              title="ConfirmPassword"
            />
          </View>

          <View style={styles.buttonContainer}>
            <CustomButton
              onPress={() => {}}
              title={localizedStrings.SignUp}
              type="primary"
            />
          </View>

          <View style={styles.DontHave}>
            <CustomText
              style={[Fonts.heading, { color: colors.text }]}
              stringKey="AlreadyHaveAccount"
            />
            <TouchableOpacity
              activeOpacity={0.7}
              hitSlop={styles.HitSlop}
              onPress={() => navigation.goBack()}
            >
              <CustomText
                stringKey="SignIn"
                style={StyleSheet.flatten([
                  Fonts.F18,
                  {
                    color: colors.accent,
                  },
                ])}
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
                  Fonts.F18,
                  ,
                  {
                    color: colors.accent,
                    marginTop: 5,
                  },
                ]}
              />
            </TouchableOpacity>
            <Text style={[styles.And, { color: colors.text }]}> & </Text>
            <TouchableOpacity hitSlop={styles.HitSlop} onPress={() => {}}>
              <CustomText
                stringKey="PrivacyPolicy"
                style={[
                  Fonts.F18,
                  ,
                  {
                    color: colors.accent,
                    marginTop: 5,
                  },
                ]}
              />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
};

export default SignUpScreen;

const styles = StyleSheet.create({
  Main: {
    flex: 1,
    padding: 16,
  },
  logoStyle: {
    height: 100,
    width: 160,
  },
  logoContainer: {
    marginTop: 77,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  SignContainer: {
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfWidth: {
    width: '48%',
  },
  inputLabel: {
    marginLeft: 10,
    marginTop: 15,
  },
  buttonContainer: {
    marginTop: 30,
  },
  DontHave: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 20,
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
    marginVertical: 30,
  },
  terms: { fontSize: 16, fontFamily: 'Nunito-Bold' },
  HitSlop: {
    top: 10,
    bottom: 10,
    left: 10,
    right: 10,
  },
  phoneContainer: {
    // backgroundColor:'red',
  },
  phoneNumber: {
    // backgroundColor:'orange',
  },
});
