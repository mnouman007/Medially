import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import Header from '@src/components/Header'
import { useTheme } from '@src/theme/ThemeContext'
import CustomText from '@src/components/CustomText'
import { Fonts } from '@src/theme/GlobalStyle'
import images from '@src/assets/images'
import { STRINGS } from '@src/constants/Strings'
import CustomButton from '@src/components/CustomButton'
import { useTranslation } from 'react-i18next'



const HobbiesScreen = ({navigation}) => {
    const {colors} = useTheme();
    const {t} = useTranslation();
     const [selectedTags, setSelectedTags] = useState([]);

  const toggleTag = (id:string) => {
    setSelectedTags((prev) =>
      prev.includes(id) ? prev.filter((tag) => tag !== id) : [...prev, id]
    );
  };
  const interestData = [
  { id: 'photography', label: t('Photography'), icon: images.Photography },
  { id: 'travel', label: t('Travel'), icon: images.travel },
  { id: 'music', label: t('Music'), icon: images.Music },
  { id: 'business', label: t('Business'), icon: images.Business },
  { id: 'movies', label: t('Movies'), icon: images.Movies },
  { id: 'reading', label: t('Reading'), icon: images.Reading },
  { id: 'gym', label: t('Gym'), icon: images.Gym },
  { id: 'finance', label: t('Finance'), icon: images.Finance },
  { id: 'art', label: t('Art'), icon: images.Art },
  { id: 'animal', label: t('Animal'), icon: images.Animal },
  { id: 'fashion', label: t('Fashion'), icon: images.Fashion },
];

 const handleNavigation = async () => {
  if (selectedTags.length === 0) {
    Alert.alert("Error", "Please select your Hobbies");
  } else {
    navigation.navigate(STRINGS.LocationScreen);
  }
};
  return (
  <View style={[styles.Main,{backgroundColor:colors.background}]}>
     <View>
        <Header leftTitle='5/5' progressBar={true} progress='100'/>
    </View>
     <View style={styles.Uppar}>
        <CustomText style={[Fonts.F247,{color:colors.text}]} stringKey='WhatsYourHobbies'/>
    </View>
    <View style={styles.container}>
      {interestData.map((item) => {
        const isSelected = selectedTags.includes(item.id);
        return (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.tag,
              { backgroundColor: isSelected ? colors.accent : 'rgba(244, 245, 249, 0.2)' },
            ]}
            onPress={() => toggleTag(item.id)}
          >
           
            <Image resizeMode='contain' style={styles.Icon} source={item?.icon}/>
            <Text style={[Fonts.medium, {color:colors.text, marginLeft:7}]}>{item.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
     <View style={styles.ButtonContainer}>
        <CustomButton title='Next' onPress={()=>{handleNavigation()}}/>
        <CustomButton title='skip' onPress={()=>{navigation.navigate(STRINGS.LocationScreen)}} type='primary' />
    </View>
    </View>
  )
}

export default HobbiesScreen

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
    gap: 10,
    marginTop:20,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 14,
    borderRadius: 100,

  },
  tagText: {
    color: '#fff',
    fontSize: 14,
  },
  Icon:{
    height:30,
    width:30,
  },
  ButtonContainer:{
   flex:1,
   justifyContent:'flex-end'
}
})