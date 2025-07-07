import React, { useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Animated,
  StatusBar,
  Image,
} from 'react-native';
import { TabView, SceneMap } from 'react-native-tab-view';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@src/theme/ThemeContext';
import {
  FacebookScreen,
  XScreen,
  RedditScreen,
  LinkedinScreen,
  YoutubeScreen,
  FilterScreen,
} from '@src/screens/Home';
import images from '@src/assets/images';

const HomeScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const layout = Dimensions.get('window');

  const position = useRef(new Animated.Value(0)).current;
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'first', icon: images.facebookIcon },
    { key: 'second', icon: images.XIcon },
    { key: 'third', icon: images.RedditIcon },
    { key: 'fourth', icon: images.LinkedinIcon },
    { key: 'fifth', icon: images.YoutubeIcon },
    { key: 'sixth', icon: images.FilterIcon },
  ]);

  const handleIndexChange = i => {
    Animated.timing(position, {
      toValue: i,
      duration: 200,
      useNativeDriver: false,
    }).start();
    setIndex(i);
  };

  const renderTabBar = props => {
    return (
      <View style={[styles.tabBar, { borderColor: colors.Grey }]}>
        {props.navigationState.routes.map((route, i) => {
          const isFocused = index === i;

          return (
            <TouchableOpacity
              key={route.key}
              style={styles.tabItem}
              onPress={() => handleIndexChange(i)}>
              <View style={styles.iconWrapper}>
                <Animated.Image
                  source={route.icon}
                  style={styles.tabIcon}
                  resizeMode="contain"
                />
                {isFocused && (
                  <View
                    style={[styles.focusUnderline, { backgroundColor: colors.accent }]}
                  />
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
      <StatusBar translucent backgroundColor="transparent" barStyle="default" />
      <TabView
        lazy
        navigationState={{ index, routes }}
        renderScene={SceneMap({
          first: FacebookScreen,
          second: XScreen,
          third: RedditScreen,
          fourth: LinkedinScreen,
          fifth: YoutubeScreen,
          sixth: FilterScreen,
        })}
        renderTabBar={renderTabBar}
        onIndexChange={handleIndexChange}
        initialLayout={{ width: layout.width }}
      />
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
 tabBar: {
  flexDirection: 'row',
  borderBottomWidth: 1,
  alignItems: 'flex-end',

},
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingVertical: 8,
  },
  iconWrapper: {
  alignItems: 'center',
  position: 'relative',
},
  tabIcon: {
    width: 48,
    height: 48,
  },
 focusUnderline: {
  position: 'absolute',
  bottom: -8,
  height: 3,
  width: 48,
  borderRadius: 2,
},
});
