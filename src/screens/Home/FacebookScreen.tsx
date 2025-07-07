import { FlatList, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { useTheme } from '@src/theme/ThemeContext'
import images from '@src/assets/images';
import { Fonts } from '@src/theme/GlobalStyle';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather'
import { CustomText } from '@src/components';
import { STRINGS } from '@src/constants/Strings';
import { useNavigation } from '@react-navigation/native';


const FacebookScreen = () => {
  const {colors} = useTheme();
  const navigation = useNavigation();

  const initialData = [
    { id :'1', ProfileImage :images.ProfileOne , name:"John Doe" , Verified:true, source:'LOW', badge:'MOSTLY FALSE', description:'What a beautiful sunset this evening!', Image:images.postOne, liked:20, comments:2, time : '2 hours ago', likedByUser: false,},
    { id :'2', ProfileImage :images.ProfileOne , name:"John Doe" , Verified:true, source:'MIXED', badge:'TRUE', description:'What a beautiful sunset this evening!', Image:images.postTwo, liked:4, comments:2,time : '2 hours ago',likedByUser: false,},
    { id :'3', ProfileImage :images.ProfileOne , name:"John Doe" , Verified:true, source:'VERY HIGH', badge:'MOSTLY TRUE', description:'What a beautiful sunset this evening!', Image:images.postThree, liked:8, comments:0,time : '2 hours ago',likedByUser: false,},
    {  id :'4', ProfileImage :images.ProfileOne , name:"John Doe" , Verified:true, source:'VERY LOW', badge:'PARTIALLY TRUE', description:'What a beautiful sunset this evening!', Image:images.postFour, liked:80, comments:20,time : '2 hours ago', likedByUser: false,},
  ];
const handleLike = (id) => {
  const updated = data.map((item) =>
    item.id === id
      ? {
          ...item,
          liked: item.liked + (item.likedByUser ? -1 : 1),
          likedByUser: !item.likedByUser,
        }
      : item
  );
  setData(updated);
};
   const [data, setData] = useState(initialData);


  return (
    <ScrollView showsVerticalScrollIndicator={false}>
    <View style={[styles.Main,{backgroundColor:colors.background}]}>
     <FlatList
             data={data}
             keyExtractor={(item) => item.id}
             contentContainerStyle={{flex:1,}}
             renderItem={({ item }) => {
               return (
             <TouchableOpacity onPress={()=>{navigation.navigate(STRINGS.PostDetailScreen,{postData:item})}} style={[styles.cardContainer,{backgroundColor: '#1c1c1e',}]}>
      <View style={styles.headerRow}>
        <View style={{borderRadius:50, borderWidth:1, borderColor:'rgba(0, 140, 255, 0.2)', height:48, width:48, justifyContent:'center', alignItems:'center',  }}>
          <Image source={item?.ProfileImage} style={styles.avatar} />
          </View>
        <View style={{ flex: 1, marginLeft: 10 }}>
         <View style={styles.nameContainer}>
           <CustomText style={[Fonts.F166,{ color:colors.text}]} stringKey={item.name}/>
           {
            item.Verified == true &&(
              <Image style={styles.verify} resizeMode='contain' source={images.VerifiedIcon}/>
            )
           }
         </View>
          <CustomText style={[Fonts.small, {color:colors.text, opacity:0.6}]} stringKey={item.time}/>
        </View>
        <View
  style={[
    styles.lowTag,
    {
      backgroundColor:
        item?.source === 'LOW'
          ? 'rgba(251, 146, 60, 1)'
          : item?.source === 'MIXED'
          ? 'rgba(250, 204, 21, 1)'
          : item?.source === 'VERY HIGH'
          ? 'rgba(74, 222, 128, 1)'
          : 'rgba(239, 68, 68, 1)',
    },
  ]}
>
  <CustomText style={[Fonts.f126,styles.lowText, {color:colors.text}]} stringKey={item.source} />
</View>

      </View>


      <View
  style={[
    styles.badgeContainer,
    {
      backgroundColor:
        item?.badge === 'MOSTLY FALSE'
          ? 'rgba(248, 113, 113, 1)'
          : item?.badge === 'TRUE'
          ? 'rgba(74, 222, 128, 1)'
          : item?.badge === 'MOSTLY TRUE'
          ? 'rgba(96, 165, 250, 1)'
          : item?.badge === 'PARTIALLY TRUE'
          ? 'rgba(251, 146, 60, 1)'
          : item?.badge === 'UNVERIFIED'
          ? 'rgba(192, 132, 252, 1)'
          : item?.badge === 'PANTS ON FIRE'
          ? 'rgba(239, 68, 68, 1)'
          : item?.badge === 'DISPUTED'
          ? 'rgba(250, 204, 21, 1)'
          : item?.badge === 'UNKNOWN'
          ? 'rgba(156, 163, 175, 1)'
          : 'rgba(251, 191, 36, 1)',
    },
  ]}
>
  <CustomText style={[Fonts.f126, {color:colors.text}]} stringKey={item?.badge}/>
</View>



      <CustomText style={[Fonts.medium, styles.caption ,{color:colors.text}]}stringKey={item.description} />


      <Image source={item?.Image} style={styles.mainImage} />


      <View style={styles.footer}>
        <View style={styles.iconGroup}>
          <TouchableOpacity onPress={()=>{handleLike(item.id) }} style={[styles.iconButton,{borderColor:'rgba(55, 65, 81, 0.5)',backgroundColor:'rgba(31, 41, 55, 0.5)'}]}>
            <FontAwesome name={ item?.likedByUser == false ? "heart-o" :'heart'} size={16} color={colors.text} />
            <CustomText style={[Fonts.f146,styles.iconText,{color:colors.text}]} stringKey={item.liked}/>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.iconButton,{borderColor:'rgba(55, 65, 81, 0.5)',backgroundColor:'rgba(31, 41, 55, 0.5)'}]}>
            <Feather name="message-circle" size={16} color={colors.text}/>
            <CustomText style={[Fonts.f146,styles.iconText,{color:colors.text}]} stringKey={item.comments}/>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.iconButton,{borderColor:'rgba(55, 65, 81, 0.5)',backgroundColor:'rgba(31, 41, 55, 0.5)'}]}>
            <Feather name="share" size={16} color={colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.confidenceBox}>
          <TouchableOpacity onPress={()=>{}} style={[styles.percentBox, { backgroundColor: '#22C55E' }]}>
            <CustomText  style={[Fonts.F127, {color:colors.text}] } stringKey='Ten'/>
          </TouchableOpacity>
          <TouchableOpacity onPress={()=>{}} style={[styles.percentBox, { backgroundColor: '#FACC15' }]}>
            <CustomText  style={[Fonts.F127, {color:colors.text}] } stringKey='Twenty'/>
          </TouchableOpacity>
          <TouchableOpacity onPress={()=>{}} style={[styles.percentBox, { backgroundColor: '#EF4444' }]}>
           <CustomText  style={[Fonts.F127, {color:colors.text}] } stringKey='Seventy'/>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
               );
             }}
           />

    </View>
    </ScrollView>
  )
}

export default FacebookScreen

const styles = StyleSheet.create({
  Main:{
    flex:1,
    padding:8,
  },
  cardContainer: {
    borderRadius: 16,
    marginVertical: 6,
    padding: 10,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 21,
  },

  lowTag: {
    borderRadius: 9999,
    height:46,
    width:46,
    justifyContent:'center',

    
  },
  lowText: {
    textAlign:'center',
  },
  badgeContainer: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginVertical: 15,
 
  },
  nameContainer:{
    flexDirection:'row',
    alignItems:'center',
  },
  verify:{
    height:16, 
    width:16, 
    marginLeft:8,
  },

  caption: {
   
    marginBottom: 15,
  },
  mainImage: {
    width: '100%',
    height: 200,
    borderRadius: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    alignItems: 'center',
  },
  iconGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 4,
    borderWidth:1,
    paddingVertical:8.8,
    paddingHorizontal:16.8,
    borderRadius:999,
  },
  iconText: {
    marginLeft: 4,
  },
  confidenceBox: {
    flexDirection: 'row',
    gap: 6,
  },
  percentBox: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },

})