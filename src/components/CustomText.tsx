import React from 'react';
import { StyleSheet, Text, TextProps, TextStyle } from 'react-native';
import { useTheme } from '@src/theme/ThemeContext';
import { useLocalization } from '@src/constants/LocalizationContexts';

interface CustomTextProps extends TextProps {
  type?: 'large' | 'heading' | 'small' |'medium' | 'custom';
  style?: TextStyle;
  children?: React.ReactNode;
  stringKey?: string;
}

const CustomText: React.FC<CustomTextProps> = ({
  type = 'heading',
  style,
  children,
  stringKey,
}) => {
  const { colors } = useTheme();
  const { localizedStrings } = useLocalization();

  const textToRender = stringKey ? localizedStrings[stringKey] : children;

  return (
    <>
      {type === 'large' ? (
        <Text style={[styles.large, style,{color: colors.text,}]}>
          {textToRender}
        </Text>
      ) : type === 'heading' ? (
        <Text style={[styles.heading, style,{color: colors.text,}]}>
          {textToRender}
        </Text>
      ) : type === 'small' ? (
        <Text style={[styles.small, style,{color: colors.text,}]}>
          {textToRender}
        </Text>
      )
      : type === 'medium' ? (
        <Text style={[styles.medium, style,{color: colors.text,}]}>
          {textToRender}
        </Text>
      ) : (
        <Text style={[{ color: colors.text }, style]}>
          {textToRender}
        </Text>
      )}
    </>
  );
};

export default CustomText;
const styles = StyleSheet.create({
large:{  fontSize: 32, fontFamily: 'Nunito-Bold' },
heading:{fontSize: 16, fontFamily: 'Nunito-Bold' },
medium:{fontSize:16, fontFamily:'Nunito-Regular'},
small:{fontSize: 14, fontWeight: '400' }
})
