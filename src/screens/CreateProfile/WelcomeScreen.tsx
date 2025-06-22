import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useTheme } from '@src/theme/ThemeContext'
import images from '@src/assets/images';
import CustomText from '@src/components/CustomText';
import { Fonts } from '@src/theme/GlobalStyle';
import CustomButton from '@src/components/CustomButton';
import localizedStrings, { STRINGS } from '@src/constants/Strings';

const WelcomeScreen = ({navigation}) => {
    const {colors} = useTheme();
    const handleNavigation = async ()=>{
        navigation.navigate(STRINGS.ThemeScreen)
    }
  return (
    <View style={[styles.Main,{backgroundColor:colors.background}]}>
        <View style={styles.LogoContainer}>
            <Image resizeMode='contain' style={styles.Logo} source={images.Logo}/>
        </View>
        <View style={styles.Mid}>
            <CustomText style={[Fonts.F207,{color:colors.text, opacity:0.6}]} stringKey='WelcomeTo'/>
            <CustomText style={[Fonts.F367,{color:colors.text, marginVertical:5}]} stringKey='Medially'/>
            <CustomText style={[Fonts.F207,{color:colors.text, opacity:0.6,}]} stringKey='TrustNoCalm'/>
            <CustomText style={[Fonts.F207,{color:colors.text, opacity:0.6, }]} stringKey='WithoutProof'/>
        </View>
        <View style={styles.ButtonContainer}>
            <CustomButton title={localizedStrings.GetStarted}onPress={()=>{(handleNavigation())}}/>
        </View>


    </View>
  )
}

export default WelcomeScreen

const styles = StyleSheet.create({
    Main:{
        flex:1,
        padding:16,
    },
    Logo:{
        height:138.71,
        width:223.86,

    },
    Mid:{
        flex:0.27,
        alignItems:'center',
    },
    LogoContainer:{ flex:0.45, justifyContent:'flex-end', alignItems:'center', },
    ButtonContainer:{
        flex:0.38,
    }
})