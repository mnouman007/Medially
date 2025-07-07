/* eslint-disable react/no-unstable-nested-components */
import React from 'react';
import {
  StyleSheet,
  View,
  Dimensions,
  Platform,
  StatusBar,
  Image,
} from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { HomeScreen } from '@src/screens/Home';
import { MessageScreen } from '@src/screens/Message';
import { ExploreScreen } from '@src/screens/Explore';
import { SearchScreen } from '@src/screens/Search';
import { ProfileScreen } from '@src/screens/Profile';
import { useTheme } from '@src/theme/ThemeContext';
import images from '@src/assets/images';
import { Fonts } from '@src/theme/GlobalStyle';

const Tab = createBottomTabNavigator();
const { width } = Dimensions.get('window');

const BottomTabNavigation = () => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const tabs = [
    {
      key: 'Home',
      name: t("Home"),
      component: HomeScreen,
      icon:images.HomeIcon,
    },
    {
      key: 'Messages',
      name: t("Messages"),
      component: MessageScreen,
      icon: images.MessageIcon,
    },
    {
      key: 'Explore',
      name: t("Explore"),
      component: ExploreScreen,
      icon: images.ExploreIcon,
    },
    {
      key: 'Search',
      name: t("Search"),
      component: SearchScreen,
      icon: images.SearchIcon,
    },
    {
      key: 'Profile',
      name: t("Profile"),
      component: ProfileScreen,
      icon: images.AvatarIcon,
    },
  ];

  return (
    <>
     <StatusBar
                translucent
                backgroundColor="transparent"
                barStyle="default"
              />
      <Tab.Navigator
      screenOptions={{
  headerShown: false,
  tabBarHideOnKeyboard: true,
  tabBarShowLabel: true,
  tabBarActiveTintColor: colors.accent,
  tabBarInactiveTintColor: '#9ca3af',
  tabBarLabelStyle:[Fonts.F124, {
    
    marginBottom: 5,
  }],
  tabBarStyle: [
    styles.tabBarStyle,
    {
      height: Platform.OS === 'ios' ? 10 + insets.bottom + 10 : insets.bottom + 65,
      paddingBottom: Platform.OS === 'ios' ? insets.bottom : 0,
      backgroundColor: 'rgba(47, 47, 47, 1)',
    },
  ],
}}

      >
        {tabs.map(({ key, name, component, icon }) => (
  <Tab.Screen
    key={key}
    name={name}
    component={component}
    options={{
      tabBarLabel: name,
      tabBarIcon: ({ focused }) => (
        <View
          style={[
            styles.iconContainer,
          ]}
        >
          <Image
            source={icon}
            style={{
              height: 20,
              width: 20,
              tintColor: key !== 'Profile' ? (focused ? colors.accent : '#9ca3af') : undefined,
            }}
            resizeMode="center"
          />
        </View>
      ),
    }}
  />
))}

      </Tab.Navigator>
    </>
  );
};

export default BottomTabNavigation;

const styles = StyleSheet.create({
  tabBarStyle: {
     
    borderTopWidth: 0,
    justifyContent: 'space-evenly',
    elevation: 13,

  },
  iconContainer: {
    width: width * 0.15,
    alignItems: 'center',
    paddingVertical: 6,
  },
  iconContainerFocused: {
    borderTopWidth: 2,
  },
});
