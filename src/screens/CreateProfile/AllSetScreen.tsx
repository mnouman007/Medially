import { Image, StyleSheet, View } from 'react-native'
import React from 'react'
import { useTheme } from '@src/theme/ThemeContext'
import Header from '@src/components/Header';
import CustomText from '@src/components/CustomText';
import { Fonts } from '@src/theme/GlobalStyle';
import images from '@src/assets/images';
import CustomButton from '@src/components/CustomButton';
import localizedStrings, { STRINGS } from '@src/constants/Strings';


const AllSetScreen = ({navigation}) => {
    const {colors} = useTheme();

    const AllowNotifications= async()=>{
        try {
            // let fcmToken = await getFCMToken();

       navigation.navigate()
        } catch (error) {
            
        }

    }

  return (
    <View style={[styles.Main,{backgroundColor:colors.background}]}>
<View>
    <Header/>
</View>

<View style={styles.Mid}>
    <Image resizeMode='contain' style={styles.Logo} source={images.AllSet}/>
    <CustomText style={[Fonts.large,{color:colors.text}]} stringKey='YourAllSet'/>
    <CustomText style={[Fonts.medium,{color:colors.text, textAlign:'center', marginTop:20,}]} stringKey='EverythingReady'/>
    
</View>
 <View style={styles.ButtonContainer}>
        <CustomButton Buttonstyle={{marginTop:0,}} title='GetStarted' onPress={()=>{AllowNotifications()}}/>
    </View>

    </View>
  )
}

export default AllSetScreen;

const styles = StyleSheet.create({
    Main:{
        flex:1,
        padding:16,
    },
    Logo:{
        height:155,
        width:155,
        marginBottom:30,
    },
    Mid:{
        flex:0.6,
        justifyContent:'flex-end',
        alignItems:'center',
         paddingBottom:25,
        //  backgroundColor:'red'
    },
    ButtonContainer:{
        flex:0.4,
        justifyContent:'flex-start',

    }
 
})