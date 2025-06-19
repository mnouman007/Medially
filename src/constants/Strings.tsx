// Strings.ts
import LocalizedStrings from 'react-native-localization';

const localizedStrings = new LocalizedStrings({
  en: {
    SignIn: 'Sign In',
    Email: 'Email',
    Password: 'Password',
    EnterEmailAddress: 'Enter Email Address',
    EnterPassword: 'Enter Password',
    ForgotPassword: 'Forgot Password?',
    DontHaveAccount: 'Don’t have an account ?  ',
    SignUp: 'Sign Up',
    AgreeOur: 'By Signing in, you agree with our',
    TermsOfService: '  Terms of Service',
    PrivacyPolicy: 'Privacy Policy',
    PleaseEnterCredentialsSignUp: 'Please enter the credentials to Sign Up! ',
    FirstName: 'First Name',
    EnterYourFirstName: 'Enter Your First Name',
    LastName: 'Last Name',
    EnterYourLastName: 'Enter Your Last Name',
    Username: 'Username',
    EnterUsername: 'Enter username e.g. @Sabrina',
    PhoneNumber: 'Phone Number',
    ConfirmPassword: 'Confirm Password',
    AlreadyHaveAccount: 'Already have an account ? ',
  },
  ur: {
    SignIn: 'سائن ان کریں',
    Email: 'ای میل',
    Password: 'پاس ورڈ',
    EnterEmailAddress: 'ای میل ایڈریس درج کریں',
    EnterPassword: 'پاس ورڈ درج کریں',
    ForgotPassword: 'پاس ورڈ بھول گئے؟',
    DontHaveAccount: 'کیا آپ کا اکاؤنٹ نہیں ہے؟  ',
    SignUp: 'سائن اپ کریں',
    AgreeOur: 'سائن ان کر کے، آپ ہماری',
    TermsOfService: '  سروس کی شرائط',
    PrivacyPolicy: 'پرائیویسی پالیسی',
  },
});
export const STRINGS = {
  SplashScreen: 'SplashScreen',
  SigninScreen: 'SigninScreen',
  SignUpScreen: 'SignUpScreen',
  HomeScreen: 'HomeScreen',
};
export default localizedStrings;
