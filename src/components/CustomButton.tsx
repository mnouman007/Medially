import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { useTheme } from '@src/theme/ThemeContext';
interface CustomButton {
  onPress?: () => void;
  title?: string;
  Detail?: string;
  type?: string;
  Buttonstyle?: Object;
  TextStyle?: Object;
  logo?: any;
  icon?: any;
  IconName?: any;
  disable?: Boolean;
}
const CustomButton: React.FC<CustomButton> = ({
  onPress,
  title,
  type,
  Buttonstyle,
  TextStyle,
  disable,
}) => {
  const { colors } = useTheme();
  return (
    <View>
      {type === 'primary' ? (
        <TouchableOpacity
          activeOpacity={0.7}
          disabled={disable}
          style={[
            styles.PrimaryButton,
            Buttonstyle,
            { borderColor: colors.accent },
          ]}
          onPress={() => {
            onPress();
          }}
        >
          <Text style={[styles.Text, TextStyle, { color: colors.accent }]}>
            {title}{' '}
          </Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          activeOpacity={0.7}
          disabled={disable}
          style={[
            styles.Button,
            Buttonstyle,
            { backgroundColor: colors.accent },
          ]}
          onPress={() => {
            onPress();
          }}
        >
          <Text style={[styles.Text, TextStyle, { color: colors.text }]}>
            {title}{' '}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default CustomButton;

const styles = StyleSheet.create({
  Button: {
    padding: 10,
    height: 54,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    marginVertical: 10,
  },
 
  rightIcon: {
    height: 12,
    width: 8,
  },
  Text: {
    fontSize: 18,
    fontFamily: 'Nunito-Bold',
  },
  PrimaryButton: {
    padding: 10,
    height: 54,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    marginVertical: 10,
    borderWidth:1,
  },
  mainText: {
    color: 'black',
    fontWeight: '600',
  },
  LogoImage: {
    width: 17,
    height: 17,
  },
  PrimaryContainer: {
    flex: 1,
  },
  TextConatiner: {
    flex: 1,
  },
  SecondaryButton: {
    alignItems: 'center',
    borderWidth: 1,

    paddingVertical: 15,
    borderRadius: 12,
    marginVertical: 5,
  },
  SecondaryText: {
    fontSize: 14,
    fontFamily: 'Roboto-Bold',
  },
  ProfileButton: {
    borderWidth: 1,

    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
});
