import { Fonts } from '@src/theme/GlobalStyle';
import { useTheme } from '@src/theme/ThemeContext';
import React, {
  useState,
  useRef,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Text,
  Dimensions,
  TouchableWithoutFeedback,
} from 'react-native';

interface OTPInputProps {
  length?: number;
  onOTPComplete?: (otp: string) => void;
}

const OTPInput = forwardRef(({ length = 5, onOTPComplete }: OTPInputProps, ref) => {
  const [otp, setOtp] = useState(new Array(length).fill(''));
  const inputsRef = useRef<Array<TextInput | null>>([]);
  const {colors} = useTheme();

  useEffect(() => {
    if (otp.join('').length === length && !otp.includes('')) {
      onOTPComplete?.(otp.join(''));
    }
  }, [otp]);

  useImperativeHandle(ref, () => ({
    resetOTP: () => {
      setOtp(new Array(length).fill(''));
      inputsRef.current[0]?.focus();
    },
  }));

  const handleChange = (value: string, index: number) => {
    if (value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && otp[index] === '' && index > 0) {
      const newOtp = [...otp];
      newOtp[index - 1] = '';
      setOtp(newOtp);
      inputsRef.current[index - 1]?.focus();
    }
  };

  return (
    <View style={styles.container}>
      <TouchableWithoutFeedback onPress={() => inputsRef.current[0]?.focus()}>
        <View style={styles.otpRow}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={ref => (inputsRef.current[index] = ref)}
              style={[Fonts.large, styles.otpInput,{color:colors.text}]}
              keyboardType="number-pad"
              maxLength={1}
              value={digit}
              onChangeText={text => handleChange(text, index)}
              onKeyPress={e => handleKeyPress(e, index)}
              placeholder="–"
              placeholderTextColor={colors.text}
              autoFocus={index === 0}
              selectionColor="transparent"
            />
          ))}
        </View>
      </TouchableWithoutFeedback>

      <View style={styles.underline} />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingTop: 10,

  },
 
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '60%',
  },
  otpInput: {
    textAlign: 'center',
    width: 30,
    height: 70,
  },
  underline: {
    width: '80%',
    height: 1,
    backgroundColor: '#fff',
    marginTop: 10,
  },
});

export default OTPInput;
