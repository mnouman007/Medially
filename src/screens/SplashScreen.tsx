import { Image, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import images from '@src/assets/images'

const SplashScreen = ({navigation}) => {

      useEffect(() => {
    const timer = setTimeout(() => {
navigation.navigate("HomeScreen")
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.Main}>
     <Image style={styles.Logo} source={images.SplashLogo}/>
    </View>
  )
}

export default SplashScreen

const styles = StyleSheet.create({
    Main:{
     flex:1,
     justifyContent:'center',
     alignItems:'center',
    },
    Logo:{
        height:223.863037109375,
        width:223.863037109375,
    }
})