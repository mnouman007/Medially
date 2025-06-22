import React from 'react';
import { StyleProp, Text, TextProps, TextStyle } from 'react-native';
import { useTheme } from '@src/theme/ThemeContext';
import { useLocalization } from '@src/constants/LocalizationContexts';

interface CustomTextProps extends TextProps {
  style?: StyleProp<TextStyle>;
  stringKey?: string;
}

const CustomText: React.FC<CustomTextProps> = ({ style, stringKey }) => {
  const { colors } = useTheme();
  const { localizedStrings } = useLocalization();

  const textToRender = localizedStrings[stringKey];

  return <Text style={style}>{textToRender}</Text>;
};

export default CustomText;
