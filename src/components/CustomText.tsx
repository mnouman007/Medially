import { Text, TextProps, TextStyle, StyleProp } from 'react-native';
import { useTranslation } from 'react-i18next';
import * as React from 'react';

interface CustomTextProps extends TextProps {
  style?: StyleProp<TextStyle>;
  stringKey: string;
}

const CustomText: React.FC<CustomTextProps> = ({
  style,
  stringKey,
  ...rest
}) => {
  const { t } = useTranslation();

  return (
    <Text style={style} {...rest}>
      {t(stringKey)}
    </Text>
  );
};

export default CustomText;
