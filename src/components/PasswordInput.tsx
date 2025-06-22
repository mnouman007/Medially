import React, { useState } from 'react';
import {
  TextInput,
  TextInputProps,
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useTheme } from '@src/theme/ThemeContext';

interface PasswordInputProps extends TextInputProps {
  value?: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
  reference?: React.RefObject<TextInput>;
  containerStyle?: object;
  inputStyle?: object;
  title: string;
}

const PasswordInput: React.FC<PasswordInputProps> = ({
  value,
  onChangeText,
  placeholder = 'Password',
  reference,
  returnKeyType = 'done',
  onSubmitEditing,
  containerStyle,
  inputStyle,
  title,
}) => {
  const { colors } = useTheme();
  const [secure, setSecure] = useState(true);

  return (
    <>
      <Text style={[styles.heading, { color: colors.text }]}>{title}</Text>
      <View
        style={[styles.container, containerStyle, { borderColor: colors.text }]}
      >
        <TextInput
          style={[styles.input, inputStyle, { color: colors.text }]}
          placeholder={placeholder}
          placeholderTextColor={'#8C8979'}
          secureTextEntry={secure}
          value={value}
          onChangeText={onChangeText}
          ref={reference}
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
          autoCapitalize="words"
        />
        <TouchableOpacity
          onPress={() => setSecure(!secure)}
          style={styles.eyeIcon}
        >
          <AntDesign
            name={secure ? 'eyeo' : 'eye'}
            size={24}
            color={colors.text}
          />
        </TouchableOpacity>
      </View>
    </>
  );
};

export default PasswordInput;

const styles = StyleSheet.create({
  container: {
    marginTop: 2,
    paddingHorizontal: 10,
    paddingVertical: 3,
    width: '100%',
    borderBottomWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  input: {
    flex: 1,
    height: 40,
  },
  eyeIcon: {
    // padding: 5,
  },
  heading: { fontSize: 16, fontFamily: 'Nunito-Bold', marginLeft: 10 },
});
