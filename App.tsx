import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import NavigationService from './src/navigation/NavigationService';
import HomeScreen from './src/screens/HomeScreen';
import { ThemeProvider } from './src/theme/ThemeContext';
import { LocalizationProvider } from './src/constants/LocalizationContexts';
import SplashScreen from '@src/screens/SplashScreen';
import SigninScreen from '@src/screens/Auth/SigninScreen';
import SignUpScreen from '@src/screens/Auth/SignUpScreen';
import { STRINGS } from '@src/constants/Strings';

const Stack = createNativeStackNavigator();
// let codePushOptions = {
//   checkFrequency: codePush.CheckFrequency.ON_APP_START,
//   installMode: codePush.InstallMode.IMMEDIATE,
// };

const App = () => {
  // For Tap Moving While App is in Background State
  // useEffect(() => {
  //   messaging().onNotificationOpenedApp(remoteMessage => {
  //     NavigationService.navigate('NotificationsScreen', {});
  //   });
  // }, []);
  // For Tap Moving While App is in Kill State
  // useEffect(() => {
  //   messaging()
  //     .getInitialNotification()
  //     .then(async remoteMessage => {
  //       if (!remoteMessage || !remoteMessage?.data) {
  //         return;
  //       }
  //       setTimeout(async () => {
  //         let lastInitialNotificationId = await AsyncStorage.getItem(
  //           '@LastNotificationId',
  //         );
  //         if (lastInitialNotificationId === remoteMessage.messageId) {
  //           console.log('Duplicate notification tap detected, ignoring...');
  //           return;
  //         }
  //         // Store the new notification ID
  //         await AsyncStorage.setItem(
  //           '@LastNotificationId',
  //           remoteMessage.messageId,
  //         );
  //         NavigationService.navigate('NotificationsScreen', { });
  //       }, 500);
  //     });
  // }, []);

  return (
    <LocalizationProvider>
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
              <Stack.Screen name={STRINGS.HomeScreen} component={HomeScreen} />
            </Stack.Navigator>
          </NavigationContainer>
        </GestureHandlerRootView>
      </ThemeProvider>
    </LocalizationProvider>
  );
};

// export default codePush(codePushOptions)(App);
export default App;
