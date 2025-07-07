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
import {
  FacebookScreen, 
  XScreen, 
  RedditScreen, 
  LinkedinScreen, 
  YoutubeScreen, 
  FilterScreen,
  PostDetailScreen
} from '@src/screens/Home'
import './src/Language/i18n';
import * as React from 'react';
import BottomTabNavigation from '@src/navigation/bottomTabs/BottomTabNavigation';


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
                name={STRINGS.BottomTabBar}
                component={BottomTabNavigation}
              />
               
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
               <Stack.Screen
                name={STRINGS.FacebookScreen}
                component={FacebookScreen}
              />
               <Stack.Screen
                name={STRINGS.XScreen}
                component={XScreen}
              />
               <Stack.Screen
                name={STRINGS.RedditScreen}
                component={RedditScreen}
              />
              <Stack.Screen
                name={STRINGS.LinkedinScreen}
                component={LinkedinScreen}
              />
              <Stack.Screen
                name={STRINGS.YoutubeScreen}
                component={YoutubeScreen}
              />
              <Stack.Screen
                name={STRINGS.FilterScreen}
                component={FilterScreen}
              />
              <Stack.Screen
                name={STRINGS.PostDetailScreen}
                component={PostDetailScreen}
              />
              
            </Stack.Navigator>
          </NavigationContainer>
        </GestureHandlerRootView>
      </ThemeProvider>
    </SnackbarProvider>
  );
};

export default App;
