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
import  { STRINGS } from '@src/constants/Strings';
import PasswordInput from '@src/components/PasswordInput';
import CustomButton from '@src/components/CustomButton';
import PhoneInput from 'react-native-phone-input';
import { Fonts } from '@src/theme/GlobalStyle';
import { useSnackbar } from '@src/components/SnackbarProvider';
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
  const [phone, setPhone] = useState({
    name: 'United Kingdom',
    dialCode: '+44',
    flag: '🇬🇧',
    iso2: 'gb',
  });
  const [pass, setPass] = useState('');
  const [password, setPassword] = useState('');
  const [formattedValue, setFormattedValue] = useState('');
  const [countryCode, setCountryCode] = useState('US');
  const maxLength = countryPhoneLengths[countryCode] || 10;
  const [value, setValue] = useState('');
  const{show}= useSnackbar();
  const LastNameRef = useRef(null);
  const emailRef = useRef(null);
  const usernameRef = useRef(null);
  const phoneRef = useRef(null);
  const passRef = useRef(null);
  const passwordRef = useRef(null);
  const phoneInput = useRef<PhoneInput>(null);


 const handlePhoneChange = text => {
    const localNumber = text.replace(/\D/g, '').slice(-10);
    if (localNumber.length <= maxLength) {
      setFormattedValue(text);
    }
  };
  const handleSignUp=()=>{
    if (!firstName){
    show("First Name Is Required")
    }
    else if (!lastName){
      show("Last Name Is Required")
    }else if (!username){
      show("UserName Is Required")
    }
    else if (!email){
      show("Email Is Required")
    }
    else if (!phone){
      show("Phone Number Is Required")
    }
    else if (!pass){
      show("Password Is Required")
    }
    else if (!password){
      show("Confirm your Password")
    }
    else{
      navigation.navigate(STRINGS.OTPScreen,{email:email})
    }
  }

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
                { textAlign: 'center', marginTop: 20, color: colors.text },
              ]}
            />
          </View>

          <View style={{ paddingTop: 20 }}>
            <View style={styles.row}>
              <View style={styles.halfWidth}>
                <CustomInput
                  placeholder='FirstName'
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
                  placeholder='LastName'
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
              placeholder='EnterUsername'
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
              placeholder='EnterEmailAddress'
              Value={email}
              type="email"
              keyboardtype="email-address"
              returnkeytype="next"
              onChange={value => setEmail(value)}
              onsubmitediting={() => phoneRef.current?.focus()}
              title="Email"
            />

            <CustomText
                stringKey="PhoneNumber"
                style={[
                  Fonts.heading,
                  ,
                  {
                    color: colors.text,
                    marginLeft: 10,
                  },
                ]}
              />
            <View style={[styles.container, { marginBottom: 25 }]}>
<PhoneInput
  ref={phoneInput}
  initialCountry="gb"
  value={value}
  onChangePhoneNumber={handlePhoneChange}
  style={{
    marginTop: 4,
    padding: 12,
    borderBottomWidth: 1,
    borderColor: colors.text,
    borderRadius: 8,
  }}
  textStyle={{
    fontSize: 16,
    color: colors.text,
    fontFamily: 'Nunito-Regular',
  }}
  textProps={{
    returnKeyType: 'next',
    onSubmitEditing: () => passRef.current?.focus(),
    keyboardType: 'phone-pad',
  }}
/>
            </View>

            <PasswordInput
              value={pass}
              placeholder='EnterPassword'
              onChangeText={value => setPass(value)}
              reference={passRef}
              returnKeyType="next"
              onSubmitEditing={() => passwordRef.current?.focus()}
              title="Password"
            />

            <PasswordInput
              value={password}
              placeholder='EnterPassword'
              onChangeText={value => setPassword(value)}
              reference={passwordRef}
              returnKeyType="done"
              onSubmitEditing={() => {}}
              title="ConfirmPassword"
            />
          </View>

          <View style={styles.buttonContainer}>
            <CustomButton
              onPress={() => {handleSignUp()}}
              title='SignUp'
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
                  Fonts.heading,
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
                  Fonts.heading,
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
    marginTop:10,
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
