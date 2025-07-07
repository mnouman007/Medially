/* eslint-disable react/no-unstable-nested-components */
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CustomText from './CustomText'
import { Fonts } from '@src/theme/GlobalStyle';
import { useTheme } from '@src/theme/ThemeContext';
import Feather from 'react-native-vector-icons/Feather';

interface ClicksProps {
    data? : [];
}

const ClicksOnPageComponent: React.FC<ClicksProps> = ({data}) => {
    const {colors}=useTheme()


const RenderItem = ({ item, colors, styles, Fonts }: any) => {
  const isPositive = item?.change?.includes('+');
  const isNegative = item?.change?.includes('-');
  const changeColor = isPositive ? '#4ADE80' : isNegative ? '#F87171' : colors.text;

  return (
    <View style={[styles.analyticsCard]}>
      <View style={styles.leftIcon}>
        <View style={styles.WebClicks}>
        <Feather name="mouse-pointer" size={20} color={colors.accent} />
        <CustomText
          stringKey={item.label}
          style={[Fonts.heading, { color: colors.text, marginLeft:20, }]}
        />
        </View>
        <View style={styles.rightChange}>
          <CustomText stringKey={item.change} style={[Fonts.F147, { color: changeColor }]} />
        </View>
      </View>
      <CustomText
        stringKey={item.value}
        style={[Fonts.F247, { color: colors.text, marginTop: 10 }]}
      />
    </View>
  );
};

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{flex:1,paddingHorizontal:16, }}>
     <View style={styles.PageContainer}>
                <View style={[styles.ChartContainer, { backgroundColor: 'rgba(219, 39, 119, 0.1)' }]}>
                   <Feather name="mouse-pointer" size={24} color={'rgba(147, 51, 234, 0.4)'} />
                </View>
                <CustomText stringKey='Clicks on Page' style={[Fonts.F207, { color: colors.text }]} />
              </View>
  <View style={styles.analyticsContainer}>
    
  <CustomText stringKey="Click Analytics" style={[Fonts.F187, { color: colors.text, marginBottom: 30 }]} />
  <FlatList
    data={data}
    keyExtractor={(item) => item.id}
    renderItem={({ item }) => (
      <RenderItem item={item} colors={colors} styles={styles} Fonts={Fonts} />
    )}
    scrollEnabled={false}
  />
</View>
</ScrollView>

  )
}

export default ClicksOnPageComponent

const styles = StyleSheet.create({
 analyticsContainer: {
  backgroundColor: '#0F172A',
  marginBottom:30,
  padding: 16,
  borderRadius: 16,
  paddingBottom:30,

  
},

analyticsCard: {
  backgroundColor: 'rgba(31, 41, 55, 0.3)',
  padding: 16,
  borderRadius: 12,
  marginBottom: 12,
},

leftIcon: {
 flexDirection:'row', 
 alignItems:'center',
 justifyContent:'space-between',
},
WebClicks:{
 flexDirection:'row',
 alignItems:'center',
},

centerContent: {
  flex: 1,
},

rightChange: {
  alignItems: 'flex-end',
},
  PageContainer:{
    flexDirection:'row',
    alignItems:'center',
    marginVertical:20,
   },
   ChartContainer:{
   padding:10,
   borderRadius:12,
   backgroundColor:'#9333EA33',
   marginRight:15,
   },

})