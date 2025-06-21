import React from 'react';
import { Text, TextProps, TextStyle, StyleProp } from 'react-native';
import { useTheme } from '@src/theme/ThemeContext';
import { useTranslation } from 'react-i18next';

interface CustomTextProps extends TextProps {
  style?: StyleProp<TextStyle>;
  stringKey: string;
}

const CustomText: React.FC<CustomTextProps> = ({ style, stringKey, ...rest }) => {
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <Text style={style} {...rest}>
      {t(stringKey)}
    </Text>
  );
};

export default CustomText;
