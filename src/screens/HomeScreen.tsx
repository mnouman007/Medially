import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Strings from '@src/constants/Strings'
import { useTheme } from '@src/theme/ThemeContext'
import CustomButton from '@src/components/CustomButton'
import Header from '@src/components/Header'

const HomeScreen = () => {
  const {colors, setTheme} = useTheme();
  return (
    
    <View style={{ flex: 1, padding:16, backgroundColor:colors.background  }}>
       <View >
      <Header  progress='20' leftTitle='1/5' leftStyle={{color:colors.text}} IconColor={colors.text}/>
    </View>
      <Text style={{ fontFamily: 'Nunito-BlackItalic', color: colors.text }}>HomeScreen</Text>
      <Text style={{ fontFamily: 'Nunito-BlackItalic', color: colors.text }}>{Strings.SignIn}</Text>
    <CustomButton onPress={() => {setTheme('dark')} } title='Sign Up' Buttonstyle={{backgroundColor:colors.text}} TextStyle={{color:colors.white}}/>

    </View>


  )
}

export default HomeScreen

const styles = StyleSheet.create({})