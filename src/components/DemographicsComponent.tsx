/* eslint-disable react/no-unstable-nested-components */
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CustomText from './CustomText';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { Fonts } from '@src/theme/GlobalStyle';
import { useTheme } from '@src/theme/ThemeContext';
interface DemographicProps {
  data : postItem[];
}

const DemographicsComponent:React.FC<DemographicProps> = ({data}) => {
    const {colors}=useTheme();

const RenderItem = ({ item, colors, styles, Fonts }: any) => (
  <View style={styles.Demo}>
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <View style={[styles.ChartContainer, { backgroundColor: '#2563EB33' }]}>
        <MaterialIcons name="people-alt" size={24} color={'#4ADE80'} />
      </View>
      <View>
        <CustomText stringKey={item.label} style={[Fonts.heading, { color: colors.text }]} />
        <CustomText stringKey={item.users} style={[Fonts.F147, { color: colors.Grey }]} />
      </View>
    </View>
    <View>
      <CustomText stringKey={item.percentage} style={[Fonts.F247, { color: colors.text }]} />
    </View>
  </View>
);
  return (
   <ScrollView >
     <View style={styles.AnalyticsContainer}>
      <View style={styles.PageContainer}>
        <View style={[styles.ChartContainer,{backgroundColor:'#2563EB33'}]}>
           <MaterialIcons name="people-alt" size={24} color={'#4ADE80'} />
        </View>
        <CustomText stringKey='Demographics' style={[Fonts.F207, {color:colors.text, }]}/>
      </View>
     <View style={styles.DemoContainer}>
  <CustomText stringKey='Age Demographics' style={[Fonts.F187, { color: colors.text ,marginBottom: 20}]} />
  <FlatList
    data={data}
    keyExtractor={(item) => item.id}
    renderItem={({ item }) => (
      <RenderItem item={item} colors={colors} styles={styles} Fonts={Fonts} />
    )}
    scrollEnabled={false}
  />
</View>
      
      </View>
      </ScrollView>
  )
}

export default DemographicsComponent

const styles = StyleSheet.create({
     DemoContainer:{
    borderWidth:1,
    borderColor:'#1F293780',
    backgroundColor:'#11182799',
    padding:24,
    borderRadius:12,
    marginVertical:20,
  },
  Demo:{flexDirection:'row', alignItems:'center', justifyContent:'space-between', backgroundColor:'rgba(31, 41, 55, 0.3)', padding:16, borderRadius:12,marginVertical:10},
AnalyticsContainer:{
  marginHorizontal:16,
  marginVertical:16,
  },

   PageContainer:{
    flexDirection:'row',
    alignItems:'center',
   },
   ChartContainer:{
   padding:10,
   borderRadius:12,
   backgroundColor:'#9333EA33',
   marginRight:15,
   },
})