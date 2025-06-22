import { Alert, Image, StyleSheet, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { useTheme } from '@src/theme/ThemeContext'
import Header from '@src/components/Header';
import CustomText from '@src/components/CustomText';
import { Fonts } from '@src/theme/GlobalStyle';
import images from '@src/assets/images';
import CustomButton from '@src/components/CustomButton';
import { STRINGS } from '@src/constants/Strings';
import { useSnackbar } from '@src/components/SnackbarProvider';

const SocialScreen = ({navigation}) => {
    const {colors} = useTheme();
    const [selected, setSelected] = useState('');
    const {show} = useSnackbar();


    const socialIcons = [
  { id :'1', name: 'pinterest', Image: images.pinterest },
  { id :'2', name: 'facebook', Image: images.facebook },
  { id :'3', name: 'instagram', Image:images.instagram },
  { id :'4', name: 'tiktok', Image: images.TikTok },
  { id :'5', name: 'x', Image: images.X },
  { id :'6', name: 'reddit', Image: images.Reddit },
  { id :'7', name: 'linkedin', Image: images.Linkedin},
  { id :'8', name: 'youtube', Image: images.Youtube },
];

const handleNavigation = async()=>{
     if (selected !== '' ){
        navigation.navigate(STRINGS.HobbiesScreen)
     }
     else {
         show('Please Connect an Account' )
     }
}
  return (
    <View style={[styles.Main,{backgroundColor:colors.background}]}>
     <View>
        <Header leftTitle={selected ? '4/5' :'3/5'} progressBar={true} progress={selected ? '80' :'60'}/>
    </View>
     <View style={styles.Uppar}>
        <CustomText style={[Fonts.F247,{color:colors.text}]} stringKey='ConnectSocialMedia'/>
    </View>
     <View style={styles.container}>
      {socialIcons.map((icon) => (
       <TouchableOpacity
  key={icon.id}
  style={styles.iconContainer}
  onPress={() => setSelected(icon.name)}
>
  <View style={styles.iconWrapper}>
    {selected === icon.name && (
      <Image
        source={images.check}
        style={styles.checkIcon}
        resizeMode="contain"
      />
    )}
    <Image style={styles.Icon} source={icon.Image} resizeMode="contain" />
  </View>
</TouchableOpacity>
      ))}
    </View>
    <View style={styles.ButtonContainer}>
        <CustomButton title='Next' onPress={()=>{handleNavigation()}}/>
        <CustomButton title='skip' onPress={()=>{navigation.navigate(STRINGS.HobbiesScreen)}} type='primary' />
    </View>

    </View>
  )
}

export default SocialScreen

const styles = StyleSheet.create({
    Main:{
        flex:1,
        padding:16,

    },
    Uppar:{
        alignItems:'center',
    },
    container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
    justifyContent: 'center',
    marginTop:25,
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  selected: {
    borderWidth: 1,

  },
  Icon:{
    height:80,
    width:81,
  },

iconWrapper: {
  width: 80,
  height: 80,
  borderRadius: 10,
  overflow: 'hidden',
  position: 'relative',
  justifyContent: 'center',
  alignItems: 'center',
},

checkIcon: {
  position: 'absolute',
  top: 3,
  right: 7,
  width: 20,
  height: 20,
  zIndex: 1,
},
ButtonContainer:{
   flex:1,
   justifyContent:'flex-end'
}
})