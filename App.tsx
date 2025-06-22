import NotificationScreen from '@src/screens/CreateProfile/NotificationScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {
  LocationScreen,
  LanguageScreen,
  WelcomeScreen,
  HobbiesScreen,
  SocialScreen,
  AllSetScreen,
  BadgesScreen,
  SourceScreen,
  ThemeScreen,
} from '@src/screens/CreateProfile';
import NavigationService from './src/navigation/NavigationService';
import { NavigationContainer } from '@react-navigation/native';
import { ThemeProvider } from './src/theme/ThemeContext';
import { SnackbarProvider } from '@src/components';
import { STRINGS } from '@src/constants/Strings';
import { StatusBar } from 'react-native';
import {
  SplashScreen,
  SigninScreen,
  SignUpScreen,
  VerifiedScreen,
  OTPScreen,
} from '@src/screens/Auth';
import './src/Language/i18n';
import * as React from 'react';

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <SnackbarProvider>
      <ThemeProvider>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <StatusBar
            translucent
            backgroundColor="transparent"
            barStyle="default"
          />
          <NavigationContainer
            ref={ref => NavigationService.setTopLevelNavigator(ref)}
          >
            <Stack.Navigator screenOptions={{ headerShown: false }}>
              <Stack.Screen
                name={STRINGS.SplashScreen}
                component={SplashScreen}
              />
              <Stack.Screen
                name={STRINGS.SigninScreen}
                component={SigninScreen}
              />
              <Stack.Screen
                name={STRINGS.SignUpScreen}
                component={SignUpScreen}
              />
              <Stack.Screen 
              name={STRINGS.OTPScreen} 
              component={OTPScreen} />
              <Stack.Screen
                name={STRINGS.ThemeScreen}
                component={ThemeScreen}
              />
              <Stack.Screen
                name={STRINGS.SocialScreen}
                component={SocialScreen}
              />
              <Stack.Screen
                name={STRINGS.HobbiesScreen}
                component={HobbiesScreen}
              />
              <Stack.Screen
                name={STRINGS.LocationScreen}
                component={LocationScreen}
              />
              <Stack.Screen
                name={STRINGS.NotificationScreen}
                component={NotificationScreen}
              />
              <Stack.Screen
                name={STRINGS.VerifiedScreen}
                component={VerifiedScreen}
              />
              <Stack.Screen
                name={STRINGS.AllSetScreen}
                component={AllSetScreen}
              />
              <Stack.Screen
                name={STRINGS.WelcomeScreen}
                component={WelcomeScreen}
              />
              <Stack.Screen
                name={STRINGS.LanguageScreen}
                component={LanguageScreen}
              />
              <Stack.Screen
                name={STRINGS.SourceScreen}
                component={SourceScreen}
              />
              <Stack.Screen
                name={STRINGS.BadgesScreen}
                component={BadgesScreen}
              />
            </Stack.Navigator>
          </NavigationContainer>
        </GestureHandlerRootView>
      </ThemeProvider>
    </SnackbarProvider>
  );
};

export default App;
