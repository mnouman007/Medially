/* eslint-disable react/no-unstable-nested-components */
import React from 'react';
import { FlatList, ScrollView, StyleSheet, View } from 'react-native';
import CustomText from './CustomText';
import { Fonts } from '@src/theme/GlobalStyle';
import { useTheme } from '@src/theme/ThemeContext';
import Icon from 'react-native-vector-icons/Ionicons';

interface Competitor {
  id?: string;
  name?: string;
  followers?: string;
  growth?: string;
  engagement?: string;
  data?:PostItem[];
}



const CompetitorsComponent:React.FC<Competitor> = ({data}) => {
  const { colors } = useTheme();

  const RenderItem = ({ item }: { item: Competitor }) => (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.iconWrapper}>
         <Icon name="trophy" size={24} color={'rgba(251, 146, 60, 1)'} />
        </View>
        <View style={styles.center}>
          <CustomText stringKey={item.name} style={[Fonts.F167, { color: colors.text }]} />
          <CustomText stringKey={item.followers} style={[Fonts.F147, { color: colors.Grey, marginVertical:5 }]} />
        </View>
        <View style={styles.right}>
          <CustomText stringKey={item.growth} style={[Fonts.F187, { color: '#22C55E' }]} />
          <CustomText stringKey="Growth" style={[Fonts.F127, { color: colors.Grey,marginVertical:5 }]} />
        </View>
      </View>
      <View style={{flexDirection:'row', alignItems:'center', justifyContent:'space-between'}}>
      <CustomText
        stringKey={`Engagement Rate`}
        style={[Fonts.F147, { color: colors.Grey, marginTop: 12 }]}
      />
      <CustomText stringKey={item.engagement} style={[Fonts.F147, { color: '#3B82F6' }]} />
      </View>
    </View>
  );

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1, paddingHorizontal: 16 }}>
      <View style={styles.headerContainer}>
        <View style={[styles.iconContainer]}>
          <Icon name="trophy" size={20} color={'rgb(250,204,20)'} />
        </View>
        <CustomText stringKey="Competitors" style={[Fonts.F207, { color: colors.text }]} />
      </View>

      <View style={styles.analyticsContainer}>
        <CustomText
          stringKey="Competitor Analysis"
          style={[Fonts.F187, { color: colors.text, marginBottom: 30 }]}
        />
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <RenderItem item={item} />}
          scrollEnabled={false}
        />
      </View>
    </ScrollView>
  );
};

export default CompetitorsComponent;

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 8,
  },
  iconContainer: {
    padding: 12,
    borderRadius: 12,
    marginRight: 15,
    backgroundColor: 'rgb(58,29,32)',
  },
  analyticsContainer: {
    backgroundColor: '#0F172A',
    padding: 16,
    borderRadius: 16,
    marginTop: 16,
    marginBottom:30,
  },
  card: {
    backgroundColor: 'rgba(31, 41, 55, 0.3)',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconWrapper: {
    padding:12,
    borderRadius: 12,
    backgroundColor: 'rgb(58,29,32)',
    marginRight: 12,
  },
  center: {
    flex: 1,
  },
  right: {
    alignItems: 'flex-end',
  },
});
