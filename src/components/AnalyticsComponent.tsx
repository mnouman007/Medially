import { FlatList, ScrollView, StyleSheet,  View } from 'react-native'
import React from 'react'
import CustomText from './CustomText';
import { Fonts } from '@src/theme/GlobalStyle';
import { useTheme } from '@src/theme/ThemeContext';
import Icon from 'react-native-vector-icons/Ionicons';
interface AnalyticsProps{
    data? :PostItem[] ;
}

const AnalyticsComponent:React.FC <AnalyticsProps> = ({data}) => {
    const {colors} = useTheme();

const renderItem = ({ item }) => {
  const percentValue = parseFloat(item.percent?.replace('%', '') || '0');
  const isPositive = percentValue >= 0;

  return (
    <View style={styles.TotalContainer}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <View style={styles.LogoContainer}>{item.icon}</View>
        <View
          style={[
            styles.PercentContainer,
            { backgroundColor: isPositive ? '#103122' : '#46161b' },
          ]}
        >
          <CustomText
            stringKey={item.percent}
            style={[Fonts.F147, { color: isPositive ? '#4ADE80' :'#f87171' }]}
          />
        </View>
      </View>
      <CustomText
        stringKey={item.value}
        style={[Fonts.F247, { color: colors.text, marginTop: 20 }]}
      />
      <CustomText
        stringKey={item.title}
        style={[Fonts.F147, { color: colors.text, marginVertical: 10 }]}
      />
      <CustomText
        stringKey={item.subtitle}
        style={[Fonts.F127, { color: colors.Grey }]}
      />
    </View>
  );
};

  return (
   <ScrollView showsVerticalScrollIndicator={false}>
    <View style={styles.AnalyticsContainer}>
      <View style={styles.PageContainer}>
        <View style={styles.ChartContainer}>
           <Icon name="bar-chart-sharp" size={24} color={colors.accent} />
        </View>
        <CustomText stringKey='Page Overview' style={[Fonts.F207, {color:colors.text}]}/>
      </View>
       <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      contentContainerStyle={{flex:1, }}
      showsVerticalScrollIndicator={false}
    />

     <View style={styles.PerformanceContainer}>
      <View style={styles.header}>
        <View>
        <CustomText style={[Fonts.F187,{color:colors.text}]} stringKey='Performance'/>
        <CustomText style={[Fonts.F187,{color:colors.text}]} stringKey='Trends'/>
        </View>
        <View style={styles.legendContainer}>
          <View style={styles.legendRow}>
            <View style={[styles.dot, { backgroundColor: '#3B82F6' }]} />
            <CustomText style={[ Fonts.F127, {color:colors.Grey}]}stringKey='Reach'/>
          </View>
          <View style={styles.legendRow}>
            <View style={[styles.dot, { backgroundColor: '#A855F7' }]} />
            <CustomText style={[ Fonts.F127, {color:colors.Grey}]}stringKey='Engagement'/>
          </View>
        </View>
      </View>

      <View style={styles.placeholderBox}>
        <View style={styles.iconWrapper}>
          <Icon name="trending-up-outline" size={40} color="#3B82F6" />
        </View>
        <CustomText style={[Fonts.F147, styles.placeholderText,{color:colors.Grey}]} stringKey='Interactive Chart Placeholder'/>
        <CustomText style={[Fonts.F127, {color:'#6B7280'}]} stringKey='Chart library integration needed'/>
      </View>
    </View>
      
    </View>
    </ScrollView>
  )
}

export default AnalyticsComponent

const styles = StyleSheet.create({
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
   PerformanceContainer: {
     backgroundColor:'#1F293766',
    borderWidth:1,
    borderColor:'#1F293780',
    borderRadius: 12,
    padding: 24,
    marginVertical: 16,
  },
    legendContainer: {
    justifyContent: 'center',
    flexDirection:'row',
    alignItems:'center',
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 12,
    marginHorizontal: 10,
  },

  placeholderBox: {
    backgroundColor: '#3741514D',
    borderRadius: 16,
    borderWidth:1,
    borderColor:'#3741514D',
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  iconWrapper: {
    backgroundColor: '#2563EB33',
    borderRadius: 16,
    padding: 16,
    marginBottom:10,
  },
  placeholderText: {
  marginVertical:10,
  },
    TotalContainer:{
    backgroundColor:'#1F293766',
    borderWidth:1,
    borderColor:'#1F293780',
    padding:25,
    borderRadius:12,
    marginTop:20,

   },
   LogoContainer:{
    backgroundColor:'#9333EA33',
    borderRadius:12,
    padding:12,
    alignSelf:'flex-start'

   },
   PercentContainer:{

     borderRadius:9999,
     paddingVertical:4,
     paddingHorizontal:12,
     justifyContent:'center',

   },
})