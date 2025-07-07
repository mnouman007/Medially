import { 
  TouchableOpacity,
  StyleSheet,
  TextInput,
  FlatList,
  Alert, 
  Image, 
  Text, 
  View 
} from 'react-native';
import { 
  ClicksOnPageComponent, 
  DemographicsComponent,
  CompetitorsComponent,
  AnalyticsComponent,
  ReelsComponent,
  CustomText, 
} from '@src/components';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import Octicons from 'react-native-vector-icons/Octicons';
import Feather from 'react-native-vector-icons/Feather';
import Icon from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';
import { useTheme } from '@src/theme/ThemeContext';
import { Fonts } from '@src/theme/GlobalStyle';
import { useTranslation } from 'react-i18next';
import images from '@src/assets/images';
import React, { useState } from 'react'
import moment from 'moment';


const MessageScreen = () => {
  const {colors}= useTheme();
  const {t} = useTranslation();
  const [isSearch,setIsSearch ]=useState("")
   const [startDate, setStartDate] = useState(moment().subtract(7, 'days').toDate());
   const [endDate, setEndDate] = useState(moment().toDate());
   const [isPickerVisible, setPickerVisible] = useState(false);
   const [selectingStart, setSelectingStart] = useState(true);
 
   const showPicker = (isStart: boolean) => {setSelectingStart(isStart); setPickerVisible(true)};
   const [portionSelected, setPortionSelected]=useState<'Analytics' | 'People' | 'Cursor' | 'Message' | 'Video' | 'Image' | 'Medal'> ("Analytics")
  const [sectionSelected, setSectionSelected] = useState<'Analytics' | 'Message' | 'Planning'>('Message');
  const [socialSelected, setSocialSelected]=useState<'facebook' | 'x' | 'reddit' | 'linkedin' | 'youtube'|   'filter'>('facebook');
  const [socialMessage, setSocialMessage]=useState<'fb' | 'twitter' | 'red' | 'link' | 'uTube'| 'edit'>('fb');
  
   const [isAnalyticsSelected, setIsAnalyticsSelected]=useState< 'Overview' | 'Posts' | 'Stories' > ('Overview')
   const [isMessageSelected, setIsMessageSelected]=useState<'Comment' | 'Message' | 'All' >("Message")
   const [iscalendarSelected, setIsCalendarSelected]=useState<'Calendar' | 'List'  >("Calendar")
   
    const DummyData = [
  {
    day: 'Sun',
    date: 22,
    posts: [],
  },
  {
    day: 'Mon',
    date: 23,
    posts: [],
  },
  {
    day: 'Tue',
    date: 24,
    posts: [
      {
        title: 'Morning Post',
        platform: 'Instagram Story',
        time: '9:00 AM',
        type: 'instagram',
        icon: '📷',
      },
    ],
  },
  {
    day: 'Wed',
    date: 25,
    posts: [],
  },
  {
    day: 'Thu',
    date: 26,
    posts: [
      {
        title: 'Afternoon Update',
        platform: 'Facebook Post',
        time: '3:00 PM',
        type: 'facebook',
        icon: '📘',
      },
    ],
  },
  {
    day: 'Fri',
    date: 27,
    posts: [],
  },
  {
    day: 'Sat',
    date: 28,
    posts: [],
  },
];
const messages = [
  {
    id: '1',
    name: 'John Smith',
    from:'facebook',
    message: 'Hey, did you see the latest fact-check?',
    time: '2m ago',
    avatar: images.AvatarIcon,
    isUnread: true,
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    from :'instagram',
    message: 'Thanks for sharing that verified article!',
    time: '5m ago',
    avatar: images.AvatarIcon,
    isUnread: false,
  },
  {
    id: '3',
    name: 'Mike Davis',
    from:'linkedin',
    message: 'Can you fact-check this for me?',
    time: '12m ago',
    avatar: images.AvatarIcon,
    isUnread: true,
  },
  {
    id: '4',
    name: 'Emma Wilson',
    from:'facebook',
    message: 'Great work on the credibility analysis!',
    time: '1h ago',
    avatar: images.AvatarIcon,
    isUnread: false,
  },
  {
    id: '5',
    name: 'Alex Chen',
    message: 'The misinformation report looks accurate.',
    time: '2h ago',
    avatar:images.AvatarIcon,
    isUnread: false,
  },
  {
    id: '6',
    name: 'Alex Chen',
    from:'facebook',
    message: 'The misinformation report looks accurate.',
    time: '2h ago',
    avatar:images.AvatarIcon,
    isUnread: false,
  },
  {
    id: '7',
    name: 'Alex Chen',
    from :'x',
    message: 'The misinformation report looks accurate.',
    time: '2h ago',
    avatar:images.AvatarIcon,
    isUnread: false,
  },
  {
    id: '8',
    name: 'Alex Chen',
    from:'instagram',
    message: 'The misinformation report looks accurate.',
    time: '2h ago',
    avatar:images.AvatarIcon,
    isUnread: false,
  },
  {
    id: '9',
    name: 'Alex Chen',
    from:'linkedin',
    message: 'The misinformation report looks accurate.',
    time: '2h ago',
    avatar: images.AvatarIcon,
    isUnread: false,
  },
  {
    id: '10',
    name: 'Alex Chen',
    from:'youtube',
    message: 'The misinformation report looks accurate.',
    time: '2h ago',
    avatar:images.AvatarIcon,
    isUnread: false,
  },
];

const analyticsCards = [
  {
    id: '1',
    icon: <MaterialIcons name="people-alt" size={24} color={colors.accent} />,
    percent: '+12.5%',
    percentColor: '#4ADE80',
    value: '156.2K',
    title: 'Total Followers',
    subtitle: 'Across all platforms',
  },
  {
    id: '2',
    icon: <Entypo name="heart-outlined" size={24} color={colors.accent} />,
    percent: '+2.1%',
    percentColor: '#4ADE80',
    value: '8.7%',
    title: 'Engagement Rate',
    subtitle: 'Average engagement',
  },
  {
    id: '3',
    icon: <Entypo name="eye" size={24} color={colors.accent} />,
    percent: '+15.3%',
    percentColor: '#4ADE80',
    value: '2.4M',
    title: 'Total Reach',
    subtitle: 'People reached',
  },
  {
    id: '4',
    icon: <Octicons name="pulse" size={24} color={colors.accent} />,
    percent: '-1.2%',
    percentColor: '#F87171',
    percentBg: '#7F1D1D80',
    value: '34.2K',
    title: 'Profile Views',
    subtitle: 'Profile visits',
  },
];
const demographicsData = [
  {
    id: '1',
    label: 'Age 18-24',
    users: '12.8K users',
    percentage: '32%',
  },
  {
    id: '2',
    label: 'Age 25-34',
    users: '11.2K users',
    percentage: '28%',
  },
  {
    id: '3',
    label: 'Age 35-44',
    users: '9.6K users',
    percentage: '24%',
  },
  {
    id: '4',
    label: 'Age 45+',
    users: '6.4K users',
    percentage: '16%',
  },
];
const clickData = [
  {
    id: '1',
    label: 'Website Clicks',
    value: '2.4K',
    change: '+18%',
    changeColor: '#4ADE80', // green
  },
  {
    id: '2',
    label: 'Email Clicks',
    value: '892',
    change: '+12%',
    changeColor: '#4ADE80',
  },
  {
    id: '3',
    label: 'Phone Clicks',
    value: '456',
    change: '-5%',
    changeColor: '#F87171', // red
  },
  {
    id: '4',
    label: 'Direction Clicks',
    value: '1.2K',
    change: '+25%',
    changeColor: '#4ADE80',
  },
];
const postsPerformanceData = [
  {
    id: '1',
    title: 'Climate Change Report',
    daysAgo: '2 days ago',
    views: '12.3K',
    likes: '45.2K',
  },
  {
    id: '2',
    title: 'Election Security Update',
    daysAgo: '3 days ago',
    views: '8.7K',
    likes: '32.8K',
  },
  {
    id: '3',
    title: 'Health Guidelines',
    daysAgo: '5 days ago',
    views: '15.2K',
    likes: '28.5K',
  },
];

const reelsPerformanceData = [
  {
    id: '1',
    title: 'Fact Check Tutorial',
    daysAgo: '1 day ago',
    views: '89.2K',
    likes: '12.3K',
  },
  {
    id: '2',
    title: 'News Verification',
    daysAgo: '4 days ago',
    views: '67.8K',
    likes: '9.8K',
  },
  {
    id: '3',
    title: 'Media Literacy',
    daysAgo: '6 days ago',
    views: '45.6K',
    likes: '7.2K',
  },
];
const storiesPerformanceData = [
  {
    id: '1',
    title: 'Daily Updates',
    daysAgo: '1 day ago',
    views: '23.4K',
    likes: '456',
  },
  {
    id: '2',
    title: 'Breaking News',
    daysAgo: '4 days ago',
    views: '34.7K',
    likes: '789',
  },
  {
    id: '3',
    title: 'Q&A Session',
    daysAgo: '6 days ago',
    views: '45.6K',
    likes: '102',
  },
];

const Competitors = [
  {
    id: '1',
    name: 'FactCheck.org',
    followers: '234K followers',
    growth: '+12%',
    engagement: '6.8%',
  },
  {
    id: '2',
    name: 'Snopes',
    followers: '189K followers',
    growth: '+8%',
    engagement: '7.2%',
  },
  {
    id: '3',
    name: 'PolitiFact',
    followers: '156K followers',
    growth: '+5%',
    engagement: '5.4%',
  },
];





      const hidePicker = () => setPickerVisible(false);
        
        const handleConfirm = (date: Date) => {
            if (selectingStart) {
              setStartDate(date);
              if (moment(date).isAfter(endDate)) {
                setEndDate(null);
              }
            } else {
              if (moment(date).isSameOrAfter(startDate)) {
                setEndDate(date);
              } else {
                alert('End date must be after start date');
              }
            }
            hidePicker();
          };
        
       const formatDate = (date: Date) => moment(date).format('MMM D, YYYY');
         const renderPlanningItem = ({ item, index }) => {
         return (
           <View key={index} style={styles.dayBlock}>
             <View style={[styles.headerRow, { backgroundColor: 'rgba(17, 24, 39, 0.3)' }]}>
               <View>
                 <CustomText style={[Fonts.F147, { color: colors.Grey }]} stringKey={item.day}/>
                 <CustomText style={[Fonts.F207, { color: colors.text }]} stringKey={item.date}/>
               </View>
       
               <TouchableOpacity style={[styles.addButton, { backgroundColor: colors.accent }]}>
                 <Feather name="plus" size={16} color={colors.text} />
                 <CustomText style={[Fonts.F147, { color: colors.text }]} stringKey='Add Post' />
               </TouchableOpacity>
             </View>
       
             {item.posts.length > 0 ? (
               item.posts.map((post, idx) => (
                 <View
                   key={idx}
                   style={[
                     styles.postCard,
                     {
                       backgroundColor: post?.type === 'instagram' ? 'rgb(24,47,83)' : 'rgba(34, 197, 94, 0.1)',
                       borderColor: post?.type === 'instagram' ? 'rgba(59, 130, 246, 0.3)' : 'rgba(34, 197, 94, 0.3)',
                     },
                   ]}
                 >
                   <View style={styles.postRow}>
                     <View style={{ flexDirection: 'row', alignItems: 'center', gap: 20 }}>
                       <Image
                         style={{ height: 20, width: 20 }}
                         resizeMode='center'
                         source={post?.type === 'instagram' ? images.instaIcon : images.fbIcon}
                       />
                       <View>
                         <CustomText
                           style={[
                             Fonts.heading,
                             {
                               color:
                                 post?.type === 'instagram'
                                   ? 'rgba(96, 165, 250, 1)'
                                   : 'rgba(74, 222, 128, 1)',
                             },
                           ]}
                           stringKey={post.title}
                         />
                         <CustomText
                           style={[Fonts.F147, styles.platformText, { color: colors.text }]}
                           stringKey={post.platform}
                         />
                       </View>
                     </View>
       
                     <View>
                       <CustomText style={[Fonts.F147, { color: colors.Grey }]} stringKey={post.time} />
                     </View>
                   </View>
                 </View>
               ))
             ) : (
               <View style={styles.emptyState}>
                 <CustomText style={[Fonts.F147, { color: colors.Grey }]} stringKey='No posts scheduled' />
                 <CustomText
                   style={[Fonts.F127, { color: 'rgba(75, 85, 99, 1)', marginTop: 10 }]}
                   stringKey='Tap “Add Post” to get started'
                 />
               </View>
             )}
           </View>
         );
       };
       const renderMessageItem = ({ item }) => (
  <View style={styles.itemContainer}>
    <Image source={item.avatar} style={styles.avatar} />
    <Image source={item?.from == 'facebook'? images.facebookCircle : item?.from == 'instagram'? images.InstagramCircle : item?.from == 'youtube' ? images.youtubeCircle : item?.from == 'x' ? images.XCircle  : images.LinkedinCircle  } style={styles.FromIcon} />
    <View style={styles.textContainer}>
      <CustomText style={[Fonts.heading,{color:colors.text}]} stringKey={item.name} />
      <CustomText style={[Fonts.F147, styles.message,{color:colors.Grey}]} numberOfLines={1} stringKey={item.message}/>
    </View>
    <View style={styles.rightSection}>
      <CustomText style={[Fonts.F127, {color:colors.Grey}]} stringKey={item.time} />
      {item.isUnread && <View style={[styles.unreadDot,{backgroundColor: colors.accent}]} />}
    </View>
  </View>
);





  return (
    <View style={[styles.MainContainer,{backgroundColor:colors.background}]}>
      <View style={[styles.SectionContainer]}>
        <TouchableOpacity style={[styles.SectionButton,{backgroundColor:sectionSelected == 'Analytics' ? colors.DarkGrey :undefined}]} onPress={()=>{setSectionSelected('Analytics')}} hitSlop={styles.hitSlop}>
          <Image source={images.AnalyticsIcon} tintColor={sectionSelected == 'Analytics' ? colors.accent : colors.Grey} resizeMode='center' style={{height:24, width:24}} />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.SectionButton,{backgroundColor:sectionSelected == 'Message' ? colors.DarkGrey :undefined}]} onPress={()=>{setSectionSelected('Message')}} hitSlop={styles.hitSlop}>
          <Image source={images.MessageBox} tintColor={sectionSelected == 'Message' ? colors.accent : colors.Grey} resizeMode='center' style={{height:24, width:24}} />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.SectionButton,{backgroundColor:sectionSelected == 'Planning' ? colors.DarkGrey :undefined}]} onPress={()=>{setSectionSelected('Planning')}} hitSlop={styles.hitSlop}>
          <Image source={images.CalenderIcon} tintColor={sectionSelected == 'Planning' ? colors.accent : colors.Grey} resizeMode='center' style={{height:24, width:24}} />
        </TouchableOpacity>
      </View>
      <View style={[styles.BottomBorder,{borderColor:colors.Grey}]}/>


    {(sectionSelected === 'Message' || sectionSelected === 'Planning') && (
  <View style={styles.SearchContainer}>
    <View style={[styles.Search, { borderColor: colors.DarkGrey }]}>
      <Feather name="search" size={18} color={colors.Grey} />
      <TextInput
        style={[Fonts.heading, styles.Input, { color: colors.text }]}
        placeholderTextColor={colors.Grey}
        placeholder={sectionSelected === 'Planning' ? t('Search...') : t('Search conversation...')}
        value={isSearch}
        onChangeText={(value) => setIsSearch(value)}
      />
    </View>
    <Image
      style={{ height: 50, width: 49 }}
      resizeMode="center"
      source={images.FilterIcon}
    />
  </View>
)}

     
     {
      (sectionSelected == 'Analytics') && (
 <View style={styles.SocialContainer}>
      <TouchableOpacity style={[styles.SocialButton,{borderColor:socialSelected == 'facebook' ? colors.accent : undefined}]} onPress={()=>{setSocialSelected("facebook")}} hitSlop={styles.hitSlop}>
        <Image resizeMode='center' style={styles.SocialIcon} source={images.facebookIcon}/>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.SocialButton,{borderColor:socialSelected == 'x' ? colors.accent : undefined}]} onPress={()=>{setSocialSelected("x")}} hitSlop={styles.hitSlop}>
        <Image resizeMode='center' style={styles.SocialIcon} source={images.XIcon}/>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.SocialButton,{borderColor:socialSelected == 'reddit' ? colors.accent : undefined}]} onPress={()=>{setSocialSelected("reddit")}} hitSlop={styles.hitSlop}>
        <Image resizeMode='center' style={styles.SocialIcon} source={images.RedditIcon}/>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.SocialButton,{borderColor:socialSelected == 'linkedin' ? colors.accent : undefined}]} onPress={()=>{setSocialSelected("linkedin")}} hitSlop={styles.hitSlop}>
        <Image resizeMode='center' style={styles.SocialIcon} source={images.LinkedinIcon}/>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.SocialButton,{borderColor:socialSelected == 'youtube' ? colors.accent : undefined}]} onPress={()=>{setSocialSelected("youtube")}} hitSlop={styles.hitSlop}>
        <Image resizeMode='center' style={styles.SocialIcon} source={images.YoutubeIcon}/>
      </TouchableOpacity>
    <TouchableOpacity style={[styles.SocialButton,{borderColor:socialSelected == 'filter' ? colors.accent : undefined}]} onPress={()=>{setSocialSelected("filter")}} hitSlop={styles.hitSlop}>
        <Image resizeMode='center' style={styles.SocialIcon} source={images.FilterIcon}/>
      </TouchableOpacity>
      
   
  
      
      
    </View>
      )}

      {

      sectionSelected == 'Message' && (
         <View style={styles.SocialContainer}>
      <TouchableOpacity style={[styles.SocialButton,{borderColor:socialMessage == 'fb' ? colors.accent : undefined}]} onPress={()=>{setSocialMessage("fb")}} hitSlop={styles.hitSlop}>
        <Image resizeMode='center' style={styles.SocialIcon} source={images.facebookIcon}/>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.SocialButton,{borderColor:socialMessage == 'twitter' ? colors.accent : undefined}]} onPress={()=>{setSocialMessage("twitter")}} hitSlop={styles.hitSlop}>
        <Image resizeMode='center' style={styles.SocialIcon} source={images.XIcon}/>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.SocialButton,{borderColor:socialMessage == 'red' ? colors.accent : undefined}]} onPress={()=>{setSocialMessage("red")}} hitSlop={styles.hitSlop}>
        <Image resizeMode='center' style={styles.SocialIcon} source={images.RedditIcon}/>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.SocialButton,{borderColor:socialMessage == 'link' ? colors.accent : undefined}]} onPress={()=>{setSocialMessage("link")}} hitSlop={styles.hitSlop}>
        <Image resizeMode='center' style={styles.SocialIcon} source={images.LinkedinIcon}/>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.SocialButton,{borderColor:socialMessage == 'uTube' ? colors.accent : undefined}]} onPress={()=>{setSocialMessage("uTube")}} hitSlop={styles.hitSlop}>
        <Image resizeMode='center' style={styles.SocialIcon} source={images.YoutubeIcon}/>
      </TouchableOpacity>
     
      

       
      <TouchableOpacity style={[styles.SocialButton,{borderColor:socialMessage == 'edit' ? colors.accent : undefined, backgroundColor:colors.accent,  borderRadius:12, padding:0,}]} onPress={()=>{setSocialMessage("edit")}} hitSlop={styles.hitSlop}>
        <Image resizeMode='center' style={styles.SocialIcon} source={images.EditIcon}/>
      </TouchableOpacity>
   
      
      
    </View>
      )
     }
     

   {
      (sectionSelected == 'Message'|| sectionSelected == 'Analytics')&&(
        <View style={[styles.BottomBorder,{borderColor:colors.Grey,}]}/>
      )
     }



     
 <View style={[styles.Container, { borderColor: colors.DarkGrey }]}>
  {sectionSelected === 'Analytics' && (
    <>
      <TouchableOpacity
        style={[
          styles.SelectedButton,
          {
            backgroundColor: isAnalyticsSelected === 'Overview' ? colors.accent : colors.background,
          },
        ]}
        onPress={() => setIsAnalyticsSelected('Overview')}
      >
        <CustomText style={[Fonts.F147, { color: colors.text }]} stringKey="Overview" />
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.SelectedButton,
          {
            backgroundColor: isAnalyticsSelected === 'Posts' ? colors.accent : colors.background,
          },
        ]}
        onPress={() => setIsAnalyticsSelected('Posts')}
      >
        <CustomText style={[Fonts.F147, { color: colors.text }]} stringKey="Posts" />
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.SelectedButton,
          {
            backgroundColor: isAnalyticsSelected === 'Stories' ? colors.accent : colors.background,
            alignSelf: 'flex-end',
          },
        ]}
        onPress={() => setIsAnalyticsSelected('Stories')}
      >
        <CustomText style={[Fonts.F147, { color: colors.text }]} stringKey="Stories" />
      </TouchableOpacity>

      <TouchableOpacity style={{ marginLeft: 10 }} onPress={() => {}}>
        <Entypo name="dots-three-vertical" size={24} color={colors.text} />
      </TouchableOpacity>
    </>
  )}

  {sectionSelected === 'Message' && (
    <>
      <TouchableOpacity
        style={[
          styles.SelectedButton,
          {
            backgroundColor: isMessageSelected === 'Comment' ? colors.accent : colors.background,
          },
        ]}
        onPress={() => setIsMessageSelected('Comment')}
      >
        <CustomText style={[Fonts.F147, { color: colors.text }]} stringKey="Comment" />
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.SelectedButton,
          {
            backgroundColor: isMessageSelected === 'Message' ? colors.accent : colors.background,
          },
        ]}
        onPress={() => setIsMessageSelected('Message')}
      >
        <CustomText style={[Fonts.F147, { color: colors.text }]} stringKey="Message" />
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.SelectedButton,
          {
            backgroundColor: isMessageSelected === 'All' ? colors.accent : colors.background,
            alignSelf: 'flex-end',
          },
        ]}
        onPress={() => setIsMessageSelected('All')}
      >
        <CustomText style={[Fonts.F147, { color: colors.text }]} stringKey="All" />
      </TouchableOpacity>
    </>
  )}

  {sectionSelected === 'Planning' && (
    <>
      <TouchableOpacity
        style={[
          styles.SelectedButton,
          {
            backgroundColor: iscalendarSelected === 'Calendar' ? colors.accent : colors.background,
          },
        ]}
        onPress={() => setIsCalendarSelected('Calendar')}
      >
        <Feather name="calendar" size={16} color={colors.text} />
        <CustomText style={[Fonts.F147, { color: colors.text }]} stringKey="Calendar" />
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.SelectedButton,
          {
            backgroundColor: iscalendarSelected === 'List' ? colors.accent : colors.background,
          },
        ]}
        onPress={() => setIsCalendarSelected('List')}
      >
        <Feather name="menu" size={16} color={colors.text} />
        <CustomText style={[Fonts.F147, { color: colors.text }]} stringKey="List" />
      </TouchableOpacity>

      <View style={styles.EndContainer}>
        <TouchableOpacity onPress={() => {}}>
          <Feather name="edit" size={24} color={colors.text} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => {}}>
          <Entypo name="dots-three-vertical" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>
    </>
  )}
</View>



{
  sectionSelected == 'Planning' &&(
    <View style={{paddingHorizontal:16}}>
       <View style={styles.weekContainer}>
          <CustomText stringKey='This Week' style={[Fonts.F147 ,styles.WeekText,{color:colors.text, borderColor:'rgba(31, 41, 55, 0.5)'}]}/>
          <TouchableOpacity style={[styles.weekFilter,{borderColor:'rgba(31, 41, 55, 0.5)'}]} onPress={()=>{}}>
            <Feather name='filter' size={22} color={colors.text}/>
          </TouchableOpacity>
         </View>
       <TouchableOpacity style={[styles.AddPost,{backgroundColor:colors.accent}]} onPress={()=>{}}>
        <Feather name='plus' size={22} color={colors.text}/>
        <CustomText stringKey='Create Post' style={[Fonts.F147, {color:colors.text}]}/>
       </TouchableOpacity>
      
         <View style={styles.container}>
            <TouchableOpacity onPress={() => showPicker(true)}>
              <Icon name="chevron-back" size={16} color={colors.text} />
            </TouchableOpacity>
      
            <View style={[styles.dateContainer,{borderColor:'rgba(31, 41, 55, 0.5)', backgroundColor:'rgba(31, 41, 55, 0.5)'}]}>
              <Text style={[Fonts.F207,{color:colors.text}]}>
                {startDate ? formatDate(startDate) : 'Start'} — {endDate ? formatDate(endDate) : 'End'}
              </Text>
            </View>
      
            <TouchableOpacity
              onPress={() => {
                if (!startDate) {
                  Alert.alert('Select start date first');
                } else {
                  showPicker(false);
                }
              }}
            >
              <Icon name="chevron-forward" size={16} color={colors.text} />
            </TouchableOpacity>
      
            <DateTimePickerModal
              isVisible={isPickerVisible}
              mode="date"
              onConfirm={handleConfirm}
              onCancel={hidePicker}
              minimumDate={selectingStart ? undefined : startDate || undefined}
            />
          </View>
    </View>

  )
}


{(sectionSelected === 'Analytics' && isAnalyticsSelected === 'Overview') && (
  <View style={[styles.PortionContainer, { borderColor: colors.DarkGrey }]}>
    <TouchableOpacity
      style={[
        styles.PortionButton,
        { backgroundColor: portionSelected === 'Analytics' ? colors.accent : colors.background },
      ]}
      onPress={() => setPortionSelected('Analytics')}
    >
      <Icon name="bar-chart-sharp" size={16} color={portionSelected === 'Analytics' ? colors.text :colors.Grey} />
    </TouchableOpacity>

    <TouchableOpacity
      style={[
        styles.PortionButton,
        { backgroundColor: portionSelected === 'People' ? colors.accent : colors.background },
      ]}
      onPress={() => setPortionSelected('People')}
    >
      <MaterialIcons name="people-alt" size={16} color={portionSelected === 'People' ? colors.text :colors.Grey} />
    </TouchableOpacity>

    <TouchableOpacity
      style={[
        styles.PortionButton,
        { backgroundColor: portionSelected === 'Cursor' ? colors.accent : colors.background },
      ]}
      onPress={() => setPortionSelected('Cursor')}
    >
      <Feather name="mouse-pointer" size={16} color={portionSelected === 'Cursor' ? colors.text :colors.Grey} />
    </TouchableOpacity>

    <TouchableOpacity
      style={[
        styles.PortionButton,
        { backgroundColor: portionSelected === 'Message' ? colors.accent : colors.background },
      ]}
      onPress={() => setPortionSelected('Message')}
    >
      <Feather name="message-square" size={16} color={portionSelected === 'Message' ? colors.text :colors.Grey} />
    </TouchableOpacity>

    <TouchableOpacity
      style={[
        styles.PortionButton,
        { backgroundColor: portionSelected === 'Video' ? colors.accent : colors.background },
      ]}
      onPress={() => setPortionSelected('Video')}
    >
      <Feather name="video" size={16} color={portionSelected === 'Video' ? colors.text :colors.Grey} />
    </TouchableOpacity>

    <TouchableOpacity
      style={[
        styles.PortionButton,
        { backgroundColor: portionSelected === 'Image' ? colors.accent : colors.background },
      ]}
      onPress={() => setPortionSelected('Image')}
    >
      <Feather name="camera" size={16} color={portionSelected === 'Image' ? colors.text :colors.Grey} />
    </TouchableOpacity>

    <TouchableOpacity
      style={[
        styles.PortionButton,
        { backgroundColor: portionSelected === 'Medal' ? colors.accent : colors.background },
      ]}
      onPress={() => setPortionSelected('Medal')}
    >
      <Icon name="trophy" size={16} color={portionSelected === 'Medal' ? colors.text :colors.Grey} />
    </TouchableOpacity>
  </View>
)}



{
  (sectionSelected == 'Message' || sectionSelected == 'Planning') &&(
    <FlatList
  data={sectionSelected == 'Planning' ? DummyData : messages}
  renderItem={sectionSelected == 'Planning' ?  renderPlanningItem : renderMessageItem}
  keyExtractor={(item, index) => index.toString()}
  showsVerticalScrollIndicator={false}
/>
  )
}

{
  (sectionSelected== 'Analytics' && portionSelected == 'Analytics' && isAnalyticsSelected == 'Overview') &&(
   <AnalyticsComponent data={analyticsCards}/>
    
  )
}

{
  (sectionSelected == 'Analytics' && portionSelected == 'People' && isAnalyticsSelected == 'Overview') && (
    
  <DemographicsComponent data={demographicsData}/>
  )
}

{
  (sectionSelected == 'Analytics' && portionSelected == 'Cursor' && isAnalyticsSelected == 'Overview') &&(
  
   
          <ClicksOnPageComponent data={clickData} />
  )
}

{
  (sectionSelected == 'Analytics' && portionSelected == 'Message' && isAnalyticsSelected == 'Overview') &&(
  
   
    <ReelsComponent
     data={postsPerformanceData} 
     iconName='message-square' 
     iconColor={'rgba(234, 88, 12, 0.9)'} 
     IconBackgroundStyle={{backgroundColor:'rgba(220, 38, 38, 0.2)'}} 
     statIconName='message-square' 
     statIconColor='rgba(96, 165, 250, 1)' 
     subHeading='Posts Performance'
     heading='Posts'
     firstItem='Engagement'
     secondItem='Reach'
      />
  )
}

{
  (sectionSelected == 'Analytics' && portionSelected == 'Video' && isAnalyticsSelected == 'Overview')&&(
    <ReelsComponent
     data={reelsPerformanceData} 
     iconName='video' 
     iconColor={'rgba(147, 51, 234, 0.9)'} 
     IconBackgroundStyle={{backgroundColor:'rgba(79, 70, 229, 0.2)'}} 
     statIconName='video' 
     statIconColor='rgba(192, 132, 252, 1)' 
     subHeading='Reels Performance'
     heading='Reels'
      firstItem='Views'
     secondItem='Likes'
      />
  )
}

{
  (sectionSelected == 'Analytics' && portionSelected == 'Image' && isAnalyticsSelected == 'Overview')&&(
    <ReelsComponent
     data={storiesPerformanceData} 
     iconName='camera' 
     iconColor={'rgba(244, 114, 182, 1)'} 
     IconBackgroundStyle={{backgroundColor:'#2d0510'}} 
     statIconName='camera' 
     statIconColor='rgba(244, 114, 182, 1)' 
     subHeading='Stories Performance'
     heading='Stories'
     firstItem='Views'
     secondItem='Replies'
      />
  )
}

{
  (sectionSelected == 'Analytics' && portionSelected == 'Medal' && isAnalyticsSelected == 'Overview')&& (
    
    <CompetitorsComponent data={Competitors}/>
  )
}




      

    </View>
  )
}

export default MessageScreen

const styles = StyleSheet.create({
  MainContainer:{
    flex:1,
    paddingTop:16,
  },
  SectionContainer:{
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    marginTop:30,
    paddingBottom:15,
    paddingHorizontal:20,
  },
  SectionButton:{
  padding:10,
  borderRadius:999,
  },
  hitSlop:{
    top:25,
    left:25,
    right:25,
    bottom:25,
  },
  SocialIcon:{
  height:48,
  width:48,
  },
  BottomBorder:{
    borderBottomWidth:1,

  },
   SearchContainer:{
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    marginTop:20,
    paddingHorizontal:16,
  },
  Search:{
    borderWidth:1,
    flexDirection:'row',
    alignItems:'center',
    borderRadius:99,
    paddingHorizontal:20,
  },
  Input:{
    width:'72%',
    marginLeft:10,
  },
  SocialContainer:{
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    paddingHorizontal:16,
    marginTop:20,
  },
  SocialButton:{
    borderBottomWidth:2,

  },
   Container:{
   flexDirection:'row',
   alignItems:'center',
   justifyContent:'space-between',
   marginVertical:20,
   borderWidth:1,
   paddingVertical:7,
   paddingHorizontal:12,
   borderRadius:16,
   marginHorizontal:16,
  },
   SelectedButton:{
    paddingVertical:12,
    paddingHorizontal:24,
    flexDirection:'row',
    alignItems:'center',
    borderRadius:12,
    gap:10,
  },
   EndContainer:{
   flexDirection:'row',
   alignItems:'center',
   gap:15,
   
  },
    weekContainer:{
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
  },
  WeekText:{
    borderWidth:1,
    width:'80%',
    paddingVertical:12,
    paddingHorizontal:20.8,
    borderRadius:12,

  },
  weekFilter:{
    borderWidth:1,
    borderRadius:12,
    paddingVertical:12,
    paddingHorizontal:16.8,
  },
  AddPost:{
    borderRadius:12,
   flexDirection:'row',
   alignItems:'center',
   gap:8,
   justifyContent:'center',
   paddingVertical:12,
   paddingHorizontal:24,
   marginVertical:20,
  },
   container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:'space-between',
    marginVertical: 5,
  },
   dateContainer: {
    borderWidth:1,
    paddingHorizontal: 12.8,
    paddingVertical: 12.8,
    borderRadius: 12,

  },
  dayBlock: {
    paddingHorizontal:16,
    marginBottom: 25,
    paddingBottom: 10,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding:24,
  },
 

  addButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems:'center',
    flexDirection:'row',
    gap:8,
  },

  postCard: {
    borderWidth:1,
    marginVertical: 20,
    borderRadius: 16,
    padding: 16.8,
  },
  postRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems:'center',
  },

  platformText: {
    marginTop: 4,
  },
  emptyState: {
    marginVertical: 15,
    paddingVertical: 20,
    alignItems: 'center',
  },
   itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111827',
    padding: 12,
    marginVertical: 4,
    marginHorizontal: 10,
    borderRadius: 12,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 24,
  },
  FromIcon:{
 position:'absolute',
 bottom:10,
 left:50,
 height:24,
 width:24,
  },
  textContainer: {
    flex: 1,
    marginLeft: 15,
  },

  message: {
    marginTop: 2,
  },
  rightSection: {
    flexDirection:'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
 
  unreadDot: {
    marginTop: 6,
    width: 10,
    height: 10,
    marginLeft:10,
    borderRadius: 10,
    
  },
  PortionContainer:{
   flexDirection:'row',
   alignItems:'center',
   marginHorizontal:16,
   justifyContent:'space-between',
   borderWidth:1,
   padding:8.8,
   marginBottom:10,
   borderRadius:12,
   
  },
  PortionButton:{
    padding:12,
    justifyContent:'center',
    alignItems:'center',
    borderRadius:12,
  },
 

   
  
  
 
 
 
  
  

 
 
 


 
})