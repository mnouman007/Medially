/* eslint-disable react/no-unstable-nested-components */
import React from 'react';
import { FlatList, ScrollView, StyleSheet, View, ViewStyle } from 'react-native';
import { useTheme } from '@src/theme/ThemeContext';
import CustomText from './CustomText';
import Feather from 'react-native-vector-icons/Feather';
import { Fonts } from '@src/theme/GlobalStyle';

interface PostItem {
  id: string;
  title: string;
  daysAgo: string;
  views: string;
  likes: string;
}

interface PostProps {
  data: PostItem[];
  heading?: string;
  subHeading?: string;
  iconName?: string;
  iconColor?: string;
  statIconName?: string;
  statIconColor?: string;
  firstItem?: string;
  secondItem?: string;
  IconBackgroundStyle?: ViewStyle;
}

const RenderItem = ({
  item,
  colors,
  statIconName = 'bar-chart',
  statIconColor = '#94A3B8',
  firstItem = 'Views',
  secondItem = 'Likes',
}: {
  item: PostItem;
  colors: any;
  statIconName?: string;
  statIconColor?: string;
  firstItem?: string;
  secondItem?: string;
}) => (
  <View style={styles.postCard}>
    <View style={styles.cardHeader}>
      <CustomText stringKey={item.title} style={[Fonts.F167, { color: colors.text }]} />
      <Feather name={statIconName} size={20} color={statIconColor} />
    </View>
    <CustomText
      stringKey={item.daysAgo}
      style={[Fonts.F147, { color: colors.Grey, marginVertical: 10 }]}
    />
    <View style={styles.cardStats}>
      <View>
        <CustomText stringKey={item.views} style={[Fonts.F187, { color: colors.text }]} />
        <CustomText stringKey={firstItem} style={[Fonts.F127, { color: colors.Grey, textAlign: 'center' }]} />
      </View>
      <View>
        <CustomText stringKey={item.likes} style={[Fonts.F187, { color: colors.text }]} />
        <CustomText stringKey={secondItem} style={[Fonts.F127, { color: colors.Grey, textAlign: 'center' }]} />
      </View>
    </View>
  </View>
);

const ReelsComponent: React.FC<PostProps> = ({
  data,
  heading = 'Top Reels',
  subHeading = 'Performance Overview',
  iconName = 'video',
  iconColor = '#4F46E5',
  statIconName = 'bar-chart',
  statIconColor = '#94A3B8',
  firstItem = 'Views',
  secondItem = 'Likes',
  IconBackgroundStyle,
}) => {
  const { colors } = useTheme();

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1, paddingHorizontal: 16 }}>
      <View style={styles.PageContainer}>
        <View style={[styles.ChartContainer, IconBackgroundStyle]}>
          <Feather name={iconName} size={24} color={iconColor} />
        </View>
        <CustomText stringKey={heading} style={[Fonts.F207, { color: colors.text }]} />
      </View>

      <View style={styles.analyticsContainer}>
        <CustomText
          stringKey={subHeading}
          style={[Fonts.F187, { color: colors.text, marginBottom: 30 }]}
        />
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <RenderItem
              item={item}
              colors={colors}
              statIconName={statIconName}
              statIconColor={statIconColor}
              firstItem={firstItem}
              secondItem={secondItem}
            />
          )}
          scrollEnabled={false}
        />
      </View>
    </ScrollView>
  );
};

export default ReelsComponent;

const styles = StyleSheet.create({
  analyticsContainer: {
    backgroundColor: '#0F172A',
    padding: 16,
    borderRadius: 16,
    marginTop: 16,
    marginBottom:30,
  },
  PageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  ChartContainer: {
    padding: 10,
    borderRadius: 12,
    marginRight: 15,
    backgroundColor: 'rgba(79, 70, 229, 0.2)',
  },
  postCard: {
    backgroundColor: 'rgba(31, 41, 55, 0.3)',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardStats: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginTop: 12,
  },
});
