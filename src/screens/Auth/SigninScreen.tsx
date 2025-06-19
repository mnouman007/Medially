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
import localizedStrings from '@src/constants/Strings';
import PasswordInput from '@src/components/PasswordInput';
import CustomButton from '@src/components/CustomButton';

const SigninScreen = ({navigation}) => {
  const { colors } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const passwordRef = useRef(null);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
      style={{ flex: 1 }}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.Main, { backgroundColor: colors.background }]}>
          <View style={styles.logoContainer}>
            <Image style={styles.logoStyle} resizeMode='contain' source={images.Logo} />
          </View>

          <View style={styles.SignContainer}>
            <CustomText stringKey="SignIn" type="large" style={{ textAlign: 'center' }} />
          </View>

          <View style={styles.InputContainers}>
            <View>
              <CustomText stringKey="Email" type="heading" style={{ marginLeft: 10 }} />
              <CustomInput
                placeholder={localizedStrings.EnterEmailAddress}
                Value={email}
                type="email"
                keyboardtype="email-address"
                returnkeytype="next"
                onChange={value => setEmail(value)}
                onsubmitediting={() => passwordRef.current?.focus()}
              />
            </View>

            <View style={styles.PasswordContainer}>
              <CustomText stringKey="Password" type="heading" style={{ marginLeft: 10 }} />
              <PasswordInput
                value={password}
                placeholder={localizedStrings.EnterPassword}
                onChangeText={value => setPassword(value)}
                reference={passwordRef}
                returnKeyType='done'
                onSubmitEditing={()=>{}}
              />
            </View>

            <TouchableOpacity
              style={styles.ForgotContainer}
              onPress={() => {}}
              hitSlop={styles.HitSlop}
            >
              <CustomText stringKey="ForgotPassword" type="small" />
            </TouchableOpacity>
          </View>

          <View style={styles.buttonContainer}>
            <CustomButton onPress={() => {navigation.navigate("SignUpScreen")}} title={localizedStrings.SignIn} type="primary" />
          </View>

          <View style={styles.DontHave}>
            <CustomText type="heading" stringKey="DontHaveAccount" />
            <TouchableOpacity hitSlop={styles.HitSlop} onPress={() => {}}>
              <CustomText
                type='custom'
                stringKey="SignUp"
                style={{color: colors.accent, fontSize: 18, fontFamily:'Nunito-Bold'}}
              />
            </TouchableOpacity>
          </View>

          <View
            style={styles.termsContainer} >
            <CustomText type="heading" stringKey="AgreeOur" />
            <TouchableOpacity hitSlop={styles.HitSlop} onPress={() => {}}>
              <CustomText
                type='custom'
                stringKey="TermsOfService"
                style={{ color: colors.accent ,fontSize:16, fontFamily:'Nunito-Bold'}}
              />
            </TouchableOpacity>
            <Text style={[styles.And, { color: colors.text }]}> & </Text>
            <TouchableOpacity hitSlop={styles.HitSlop} onPress={() => {}}>
              <CustomText
                type='custom'
                stringKey="PrivacyPolicy"
                style={{ color: colors.accent , fontSize:16, fontFamily:'Nunito-Bold'}}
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
    Main:{
        flex:1,
        padding:16,
    },
    logoStyle:{
        height:99.524658203125,
        width:162.200927734375,
    },
    logoContainer:{
        flex:0.3, 
        justifyContent:'flex-end', 
        alignItems:'center',

    },
    SignContainer:{
        flex:0.1,
    },
    InputContainers:{
        flex:0.1,
    },
    PasswordContainer:{
        marginTop:25,
    },
    ForgotContainer:{
        marginVertical:15,
       alignSelf:'flex-end',

    },
    HitSlop:{
        top:10,
        bottom:10,
        left:10,
        right:10,
    },
    DontHave:{
       flexDirection:'row',
       alignItems:'flex-start', 
       justifyContent:'center',
       flex:0.2,
    },
    buttonContainer:{
        flex:0.05,
    },
    And:{
        fontSize:16,
         fontFamily:'Nunito-Bold',
         
    },
    termsContainer:{
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
              paddingHorizontal: 20,
              flex:0.3,
            }
})