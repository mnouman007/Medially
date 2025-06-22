import {
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '@src/theme/ThemeContext';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Fonts } from '@src/theme/GlobalStyle';
import * as React from 'react';
interface HeaderProps {
  leftTitle?: string;
  progress?: string;
  leftStyle?: TextStyle;
  progressBar?: boolean;
}

const Header: React.FC<HeaderProps> = ({
  leftTitle,
  progress,
  leftStyle,
  progressBar,
}) => {
  const { colors } = useTheme();
  const navigation = useNavigation();
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 30,
      }}
    >
      <TouchableOpacity
        hitSlop={{ top: 25, bottom: 25, left: 25, right: 25 }}
        style={{
          height: 50,
          width: 50,
          borderRadius: 100,
          borderWidth: 1,
          justifyContent: 'center',
          alignItems: 'center',
          borderColor: 'rgba(255, 255, 255, 0.13)',
        }}
        onPress={() => {
          navigation.goBack();
        }}
      >
        <Ionicons name="arrow-back-sharp" size={24} color={colors.text} />
      </TouchableOpacity>
      {progressBar === true && (
        <View style={styles.container}>
          <View
            style={[
              styles.progress,
              { width: `${progress}%`, backgroundColor: colors.accent },
            ]}
          />
        </View>
      )}

      <Text style={[Fonts.heading, leftStyle, { color: colors.text }]}>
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
    backgroundColor: 'rgba(255, 255, 255, 0.17)',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progress: {
    height: '100%',
    borderRadius: 5,
  },
});
