import { StyleSheet, Text, TextStyle, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import { useTheme } from '@src/theme/ThemeContext';

import Ionicons from 'react-native-vector-icons/Ionicons';
interface HeaderProps {
  leftTitle?: string;
  progress?:string;
  IconColor?:string;
  leftStyle?:TextStyle;

}

const Header: React.FC<HeaderProps> = ({
  leftTitle,
  progress,
  leftStyle,
  IconColor,
}) => {
  const {colors} = useTheme;
  const navigation = useNavigation();
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical:30,
      }}>
      <TouchableOpacity
      hitSlop={{top:25,bottom:25,left:25,right:25}}
        style={{height:50, width:50,  borderRadius:100, borderWidth:1, justifyContent:'center', alignItems:'center', borderColor:'rgba(255, 255, 255, 0.13)'}}
        onPress={() => {
          navigation.goBack();
        }}>
      <Ionicons name="arrow-back-sharp" size={24} color={IconColor} />
      </TouchableOpacity>
      <View style={styles.container}>
      <View style={[styles.progress, { width: `${progress}%` }]} />
      </View>

        <Text style={[styles.leftTitle, leftStyle]}>
          {leftTitle}
        </Text>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
    container: {
    height: 10,
    width: 192,
    backgroundColor: '#ddd',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progress: {
    height: '100%',
    backgroundColor: '#0D8EFF', 
    borderRadius: 5,
  },
  leftTitle:{ fontSize: 16, fontFamily:'Nunito-Bold', textAlign:'center'   },
});
