import {
  StyleSheet,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
  ViewStyle,
  Text,
} from 'react-native';
import React, { useState } from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useTheme } from '@src/theme/ThemeContext';

interface InputText {
  onChange?: (text: string) => void;
  Value?: string;
  placeholder?: string | undefined;
  keyboardtype?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  ClearIcon?: any;
  containerstyle?: Object;
  isSecure?: boolean;
  ClearInput?: () => void;
  reference?: React.RefObject<TextInput>;
  returnkeytype?: 'done' | 'go' | 'next' | 'search' | 'send';
  onsubmitediting?: TextInputProps['onsubmitediting'];
  Inputstyle?: ViewStyle;
  multiline?: boolean;
  type?: string;
  maximumLength?: number;
  title: string;
}

const CustomInput: React.FC<InputText> = ({
  Value,
  type,
  onChange,
  placeholder,
  keyboardtype,
  ClearIcon,
  isSecure = false,
  containerstyle,
  ClearInput,
  reference,
  returnkeytype,
  onsubmitediting,
  Inputstyle,
  multiline,
  maximumLength,
  title,
}) => {
  const { colors } = useTheme();
  return (
    <View>
      {type === 'email' ? (
        <>
          <Text style={[styles.heading, { color: colors.text }]}>{title}</Text>
          <View
            style={[
              styles.Container,
              containerstyle,
              { borderColor: colors.text },
            ]}
          >
            <TextInput
              style={[styles.input, Inputstyle, { color: colors.text }]}
              onChangeText={onChange}
              value={Value}
              placeholder={placeholder}
              placeholderTextColor={'rgba(255, 255, 255, 0.41)'}
              keyboardType={keyboardtype}
              secureTextEntry={isSecure}
              ref={reference}
              returnKeyType={returnkeytype}
              onSubmitEditing={onsubmitediting}
              multiline={multiline}
              autoCapitalize={
                keyboardtype == 'email-address' ? 'none' : 'words'
              }
            />
          </View>
        </>
      ) : (
        <>
          <Text style={[styles.heading, { color: colors.text }]}>{title}</Text>
          <View style={[styles.passwordContainer, containerstyle]}>
            <TextInput
              style={[styles.input, Inputstyle]}
              onChangeText={onChange}
              value={Value}
              textAlignVertical="top"
              placeholderTextColor={'#8C8979'}
              placeholder={placeholder}
              keyboardType={keyboardtype}
              secureTextEntry={isSecure}
              ref={reference}
              maxLength={maximumLength}
              returnKeyType={returnkeytype}
              onSubmitEditing={onsubmitediting}
              multiline={multiline}
              autoCapitalize={
                keyboardtype == 'email-address' ? 'none' : 'words'
              }
            />
          </View>
        </>
      )}
    </View>
  );
};

export default CustomInput;

const styles = StyleSheet.create({
  Container: {
    marginTop: 2,
    paddingHorizontal: 10,
    paddingVertical: 3,
    width: '100%',
    borderBottomWidth: 1,
    marginBottom: 25,
  },
  passwordContainer: {
    marginTop: 2,
    paddingHorizontal: 10,
    paddingVertical: 3,
    width: '100%',
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  EyeButton: {
    height: 14,
    width: 14,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
    borderRadius: 50,
  },
  eyeIcon: {
    position: 'absolute',
    right: 10,
    top: 12,
  },
  eyecontainer: {
    position: 'absolute',
    right: 5,
    top: 5,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  input: {
    height: 40,
    width: '100%',
  },
  heading: { fontSize: 16, fontFamily: 'Nunito-Bold', marginLeft: 10 },
});
