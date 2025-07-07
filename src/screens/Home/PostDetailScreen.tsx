import { useTheme } from '@src/theme/ThemeContext';
import React, {  useRef, useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, FlatList, Dimensions, NativeSyntheticEvent, NativeScrollEvent,} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';
import { CustomText } from '@src/components';
import { Fonts } from '@src/theme/GlobalStyle';
import { useTranslation } from 'react-i18next';
import images from '@src/assets/images';
const { width } = Dimensions.get('window');




const PostDetailScreen = ({navigation, route}) => {

  const {colors} = useTheme();
  const RouteData = route?.params?.postData;
  const {t} = useTranslation();

  const [isSelected, setIsSelected] = useState<"3 sources" | "Breakdown">("3 sources");
    const flatListRef = useRef<FlatList>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const imagesData = [
  { id: '1', uri: RouteData?.Image },
  { id: '2', uri: RouteData?.Image  },
  { id: '3', uri: RouteData?.Image  },
  { id: '4', uri: RouteData?.Image  },
  { id: '5', uri: RouteData?.Image  },
  { id: '6', uri: RouteData?.Image  },
];

const groupInPairs = (list: any[]) => {
  const grouped = [];
  for (let i = 0; i < list.length; i += 2) {
    grouped.push(list.slice(i, i + 2));
  }
  return grouped;
};
  const imagePairs = groupInPairs(imagesData);

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setActiveIndex(index);
  };

 



  return (
    <View style={[styles.container,{backgroundColor:colors.background}]}>
      <View style={{flexDirection:'row', alignItems:'center', justifyContent:'space-between', marginBottom:20, marginTop:40,}}>
        <TouchableOpacity
                hitSlop={{ top: 25, bottom: 25, left: 25, right: 25 }}
                style={{
                  flex:0.8,
                  borderRadius: 100,
                  justifyContent: 'center',
                  borderColor: 'rgba(255, 255, 255, 0.13)',
                }}
                onPress={() => {
                  navigation.goBack();
                }}
              >
                <Ionicons name="arrow-back-sharp" size={24} color={colors.text} />
              </TouchableOpacity>
              <View style={{flexDirection:'row', alignItems:'center', justifyContent:'space-between', flex:0.2,}}>
              <TouchableOpacity onPress={()=>{}}>
               <Ionicons name="share-outline" size={24} color={colors.text} />
              </TouchableOpacity>
              <TouchableOpacity onPress={()=>{}}>
               <Entypo name="dots-three-vertical" size={24} color={colors.text} />
              </TouchableOpacity>
              </View>
      </View>
    <ScrollView style={styles.Main}>
         <View
       style={[
         styles.badgeContainer,
         {
           backgroundColor:
             RouteData?.badge === 'MOSTLY FALSE'
               ? 'rgba(248, 113, 113, 1)'
               : RouteData?.badge === 'TRUE'
               ? 'rgba(74, 222, 128, 1)'
               : RouteData?.badge === 'MOSTLY TRUE'
               ? 'rgba(96, 165, 250, 1)'
               : RouteData?.badge === 'PARTIALLY TRUE'
               ? 'rgba(251, 146, 60, 1)'
               : RouteData?.badge === 'UNVERIFIED'
               ? 'rgba(192, 132, 252, 1)'
               : RouteData?.badge === 'PANTS ON FIRE'
               ? 'rgba(239, 68, 68, 1)'
               : RouteData?.badge === 'DISPUTED'
               ? 'rgba(250, 204, 21, 1)'
               : RouteData?.badge === 'UNKNOWN'
               ? 'rgba(156, 163, 175, 1)'
               : 'rgba(251, 191, 36, 1)',
         },
       ]}
     >
       <CustomText style={[Fonts.F147, {color:colors.text}]} stringKey={RouteData?.badge}/>
     </View>

      <CustomText style={[Fonts.F307, styles.summaryTitle,{color:colors.accent}]}stringKey='Summary'/>
      <Text style={[Fonts.heading, styles.politicsText,{color:colors.Grey}]}>{t('This New Story has')}<Text style={{color:'rgba(248, 113, 113, 1)'}}> 0% </Text>{t("lift political")} </Text>

      <CustomText style={styles.title} stringKey='Coffee Causes Weight gain'/>

      <Image
        source={RouteData?.Image}
        style={styles.image}
      />

      <CustomText style={[ Fonts.heading, styles.bodyText,{color:colors.text}]}stringKey=' Multiple peer-reviewed studies have found that coffee consumption, when consumed without
        high-calorie additives, does not contribute to weight gain. The original study referenced
        contained several methodological flaws including a small sample size, lack of control for
        lifestyle factors, and short observation period.' />
       

      <View style={[styles.alertBox,{backgroundColor:'rgba(239, 68, 68, 0.1)', borderColor:'rgba(239, 68, 68, 0.2)'}]}>
        <CustomText style={[Fonts.F147,{color:'rgba(248, 113, 113, 1)'}]} stringKey=' The study cited has several methodological issues and its findings are disputed by experts.
          Recent meta-analyses show no significant correlation between moderate coffee consumption and
          weight gain. In fact, caffeine may slightly boost metabolism.' />
         
      </View>
      <View style={styles.FilerContainer}>
        <View style={styles.SelecterContainer}>
          <TouchableOpacity style={[styles.SelectedButton, {backgroundColor: isSelected == '3 sources'  ? colors.Grey : colors.background}]} onPress={()=>{setIsSelected("3 sources")}}>
            <CustomText style={[Fonts.F18,{color: isSelected == '3 sources'  ?  colors.text : colors.Grey} ]} stringKey='3 sources'/>
          </TouchableOpacity>
           <TouchableOpacity style={[styles.SelectedButton, {backgroundColor: isSelected == 'Breakdown'  ? colors.Grey : colors.background}]} onPress={()=>{setIsSelected("Breakdown")}}>
            <CustomText style={[Fonts.F18,{color: isSelected == 'Breakdown'   ?  colors.text : colors.Grey} ]} stringKey='Breakdown'/>
          </TouchableOpacity>
        </View>
        <View>
          <TouchableOpacity onPress={()=>{}}>
            <Image style={{height:45, width:44}} source={images.FilterWhite} resizeMode='center' />
          </TouchableOpacity>
        </View>
      </View>
      {
        isSelected == '3 sources'&& (
  <View style={styles.ImageContainer}>
      <FlatList
        ref={flatListRef}
        horizontal
        pagingEnabled
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        data={imagePairs}
        keyExtractor={(_, index) => index.toString()}
        onScroll={onScroll}
        renderItem={({ item }) => (
         <View style={styles.slide}>
  {item.map((img, i) => (
    <Image
      key={img.id}
      source={img.uri}
      style={[
        styles.imageStyle,
        { marginHorizontal: i === 0 ? 0 : 7 },
      ]}
    />
  ))}
</View>
        )}
      />

      <View style={styles.paginationContainer}>
        {imagePairs.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              activeIndex === index ? {backgroundColor:colors.accent} : {backgroundColor:colors.Grey},
            ]}
          />
        ))}
      </View>
    </View>
        )
      }
     
    <View style={styles.BottomContainer}>
      <View style={styles.left}>
        <View style={styles.pillRow}>
          <TouchableOpacity onPress={()=>{}} style={[styles.pill, { backgroundColor: '#22C55E' }]}>
            <CustomText style={[Fonts.F147 ,{color:colors.text}]} stringKey='Ten' />
          </TouchableOpacity>
          <TouchableOpacity onPress={()=>{}} style={[styles.pill, { backgroundColor: '#EAB308' }]}>
            <CustomText style={[Fonts.F147 ,{color:colors.text}]} stringKey='Twenty' />
          </TouchableOpacity>
          <TouchableOpacity onPress={()=>{}} style={[styles.pill, { backgroundColor: '#EF4444' }]}>
            <CustomText style={[Fonts.F147 ,{color:colors.text}]} stringKey='Seventy' />
          </TouchableOpacity>
        </View>
        <View style={{flexDirection:'row', alignItems:'center', justifyContent:'space-between',  paddingRight:10,}}>
          <View >

        <CustomText style={[Fonts.F147, styles.locationText,{color:colors.text}]}  stringKey='Arizona, US • 2m ago'/>
        </View>


        <View style={[styles.coverageBadge,{backgroundColor:'rgba(234, 179, 8, 0.24)'}]}>
          <CustomText style={[Fonts.heading,{color:'rgba(234, 179, 8, 1)'}]} stringKey='6 Coverages'/>
        </View>
        </View>
      </View>

      <TouchableOpacity onPress={()=>{}} style={[styles.circle,{backgroundColor:'rgba(234, 179, 8, 1)'}]}>
        <CustomText style={[Fonts.F107,styles.circleTextTop,{color:colors.text}]}stringKey='100% FACTUALITY' />
    
      </TouchableOpacity>
    </View>
   

    </ScrollView>
    </View>
  );
};

export default PostDetailScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16,   },
  Main:{
  flex:1,
  marginBottom:50,
  },

  summaryTitle: {  marginVertical: 10, textAlign:'center' },
  politicsText: { marginVertical: 5, textAlign:'center' },
  title: { marginTop: 10 },
  image: { width: '100%', height: 180, borderRadius: 10, marginVertical: 10 },
  bodyText: { marginVertical: 10 },
  alertBox: {
    padding:17,
    borderRadius: 12,
    marginVertical: 10,
    borderWidth:1,
  },
   badgeContainer: {
    alignSelf: 'center',
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginVertical: 10,
 
  },
  FilerContainer:{
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    marginTop:20,
  },
  SelecterContainer:{
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    flex:0.5,
  },
  SelectedButton:{
 paddingVertical:4,
 paddingHorizontal:12,
 borderRadius:999,
  },
   ImageContainer: {
    paddingVertical: 20,

  },
  slide: {
    flexDirection: 'row',
    justifyContent: 'space-between',

  },
imageStyle: {
  width: 170,
  height: 259,
  borderRadius: 16,
  backgroundColor: '#ccc',
},
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 99,
    marginHorizontal: 5,
  },

BottomContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  marginVertical:20,

  },
  left: {
    flex: 1,
  },
  pillRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 6,
  },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  
  locationText: {
    marginBottom: 6,
  },
  coverageBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  circle: {
    alignSelf:'flex-end',
    width: 79,
    height: 79,
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleTextTop: {
    textAlign:'center'
  },


});
