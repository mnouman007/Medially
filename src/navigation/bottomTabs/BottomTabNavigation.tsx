/* eslint-disable react/no-unstable-nested-components */
import React, {useEffect} from 'react';
import {
  StyleSheet,
  Image,
  View,
  Dimensions,
  Platform,
  StatusBar,
} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import HomeScreen from '@src/screens/home/HomeScreen';
import ExploreScreen from '@src/screens/explore/ExploreScreen';
import MessageScreen from '@src/screens/message/MessageScreen';
import ProfileScreen from '@src/screens/main Profile/ProfileScreen';
import {colors} from '@src/theme';
import notifee, { EventType } from '@notifee/react-native';
import { onMessageReceived } from '@src/fcm/Notifications';
import messaging from '@react-native-firebase/messaging';
import images from '@src/assets/images/Index';
import {API} from '@src/services/Api';
import {getLocationPermissions} from '@src/permissions';
import Geolocation from '@react-native-community/geolocation';
import NavigationService from '@src/navigation/NavigationService';
import { useDispatch } from 'react-redux';
import { getExploreData} from '@src/redux/slices/exploreSlice';
import { getNotificationsData } from '@src/redux/slices/notificationsSlice';
import { useSnackbar } from '@src/components/SnackbarProvider';


const GOOGLE_API_KEY = 'AIzaSyDagmCyFZpgVYXeaLN_w4qlkjYmNBhSTi8';
const Tab = createBottomTabNavigator();
const {width} = Dimensions.get('window');

const BottomTabNavigation = () => {
  const {show} = useSnackbar();
  const dispatch= useDispatch();
  useEffect(() => {
    messaging().onMessage(async (remoteMessage: any) => {
      if (remoteMessage) {
        onMessageReceived(remoteMessage);
      }
    });
    messaging().setBackgroundMessageHandler(async remoteMessage => {
      console.log('Message handled in the background!', remoteMessage);
    });
  }, []);



  // For Tap Moving While App is in Forground State
  useEffect(() => {
    return notifee.onForegroundEvent(({type, detail}) => {
      if (detail?.notification?.title =='Someone liked your profile!' || detail?.notification?.title =='Someone visited your profile!' ){
        dispatch(getExploreData());
        dispatch(getNotificationsData());
      }
      else{
        dispatch(getNotificationsData());
      }
      switch (type) {
        case EventType.PRESS:
          NavigationService.navigate('NotificationsScreen', {
         
          });
          break;
      }
    });
  }, []);
  const insets = useSafeAreaInsets();
  const getAddressFromCoordinates = async (lat: number, long: number) => {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${long}&key=${GOOGLE_API_KEY}`;
    try {
      const response = await fetch(url);
      const data = await response.json();
      const getComponent = (type) => {
        const component = data.results[0]?.address_components?.find(comp => comp.types.includes(type));
        return component?.long_name || '';
      };
      const plusCode = getComponent("plus_code");
      const cityName = getComponent("administrative_area_level_2");
      const provinceName = getComponent("administrative_area_level_1");
      const postalCode = getComponent("postal_code");
      const country = getComponent("country");
      if (data?.results?.length > 0) {
        return {
          formattedAddress:data.results[0]?.formatted_address,
          plusCode,
          cityName,
          provinceName,
          postalCode,
          country
        };
      } else {
        console.log('No address found');
        return null;
      }
    } catch (error) {
      console.error('Geocoding error:', error);
      return null;
    }
  };
  const updateLocation = async () => {
    try {
      getLocationPermissions(async value => {

        if (value) {
          Geolocation.getCurrentPosition(async info => {
            const lat =  await info?.coords?.latitude;
            const long = await info?.coords?.longitude;
            try {
              const address = await getAddressFromCoordinates(lat,long);
              let formData = new FormData();
              formData.append('lat', lat);
              formData.append('long',long);
              formData.append('location', `${address?.cityName}, ${address?.provinceName}, ${address?.country}`);
 
              let response = await API.updateUserData(formData);
            } catch (error) {
             show(error?.response?.data?.message);
            }
          });
        }
      });
    } catch (error) {
     show(error?.response?.data?.message);
    }
  };

  useEffect(() => {
    // Run immediately
    updateLocation();

    // Set interval to run every 10 seconds
    const interval = setInterval(() => {
      updateLocation();
    }, 1000000); // 10000ms = 10 seconds

    // Cleanup on unmount
    return () => clearInterval(interval);
  }, []);

  return (
    <>
    <StatusBar
      barStyle="dark-content"
      backgroundColor={'white'}
      translucent={true} />
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarHideOnKeyboard: true,
          tabBarShowLabel: false,
          tabBarStyle: [
            styles.tabBarStyle,
            {
              height: Platform.OS === 'ios' ? 10 + insets.bottom : 65,
              paddingBottom: Platform.OS === 'ios' ? insets.bottom : 10,
            },
          ],
        }}>
        {[
          {
            name: 'Home',
            component: HomeScreen,
            icon: images.CardPink,
            inactiveIcon: images.CardGrey,
          },
          {
            name: 'Explore',
            component: ExploreScreen,
            icon: images.HeartPink,
            inactiveIcon: images.HeartGrey,
          },
          {
            name: 'Message',
            component: MessageScreen,
            icon: images.messagePinkIcon,
            inactiveIcon: images.messageGreyIcon,
          },
          {
            name: 'Profile',
            component: ProfileScreen,
            icon: images.AvatarPonk,
            inactiveIcon: images.AvatarGrey,
          },
        ].map(({ name, component, icon, inactiveIcon }) => (
          <Tab.Screen
            key={name}
            name={name}
            component={component}
            options={{
              tabBarIcon: ({ focused }) => (
                <View
                  style={[
                    styles.iconContainer,
                    focused && styles.iconContainerFocused,
                  ]}>
                  <Image
                    style={styles.icon}
                    source={focused ? icon : inactiveIcon}
                    resizeMode="contain" />
                </View>
              ),
            }} />
        ))}
      </Tab.Navigator></>
  );
};

export default BottomTabNavigation;

const styles = StyleSheet.create({
  tabBarStyle: {
    backgroundColor: 'white',
    // backgroundColor:'red',
    borderTopWidth: 0,
    justifyContent: 'space-evenly',
  },
  iconContainer: {
    width: width * 0.15,
    alignItems: 'center',
    paddingVertical: 13,
  },
  iconContainerFocused: {
    borderTopWidth: 3,
    borderColor: '#EB008B',
  },
  icon: {
    width: 26,
    height: 26,
  },
});

