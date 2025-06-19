import React, {
  useState,
  useRef,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from 'react';
import {View, TextInput, StyleSheet, Animated} from 'react-native';

interface OTPInputProps {
  length?: number;
  onOTPComplete?: (otp: string) => void;
  inputStyle?: string,
}

const OTPInput = forwardRef(
  ({length = 4, onOTPComplete,inputStyle}: OTPInputProps, ref,) => {
    const [otp, setOtp] = useState(new Array(length).fill(''));

    const [focusedIndex, setFocusedIndex] = useState(0);
    const animations = useRef(
      new Array(length).fill(null).map(() => new Animated.Value(1)),
    ).current;
    const inputsRef = useRef<Array<TextInput | null>>([]);

    useEffect(() => {
      if (otp.join('').length === length) {
        onOTPComplete(otp.join(''));
      }
    }, [otp]);

    useImperativeHandle(ref, () => ({
      resetOTP,
    }));

    const resetOTP = () => {
      setOtp(new Array(length).fill(''));
      setFocusedIndex(0);
      inputsRef.current[0]?.focus();
    };

    const handleFocus = (index: number) => {
      setFocusedIndex(index);
      Animated.spring(animations[index], {
        toValue: 1.2,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }).start();
    };

    const handleBlur = (index: number) => {
      Animated.spring(animations[index], {
        toValue: 1,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }).start();
    };

    const handleChange = (value: string, index: number) => {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < length - 1) {
        inputsRef.current[index + 1]?.focus();
      }
    };

    const handleKeyPress = (e: any, index: number) => {
      if (e.nativeEvent.key === 'Backspace' && index > 0 && otp[index] === '') {
        inputsRef.current[index - 1]?.focus();
      }
    };

    return (
      <View style={styles.container}>
        {otp.map((_, index) => (
          <Animated.View
            key={index}
            style={[
              styles.inputContainer,
              {
                borderColor:
                  focusedIndex === index || otp[index] !== ''
                    ? '#EB008B'
                    : '#8C8979',
              },
              {transform: [{scale: animations[index]}]},
            ]}>
            <TextInput
              ref={ref => (inputsRef.current[index] = ref)}
              style={[styles.input,inputStyle]}
              keyboardType="numeric"
              maxLength={1}
              value={otp[index]}
              onFocus={() => handleFocus(index)}
              onBlur={() => handleBlur(index)}
              onChangeText={value => handleChange(value, index)}
              onKeyPress={e => handleKeyPress(e, index)}
              autoFocus={index === 0}
            />
          </Animated.View>
        ))}
      </View>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  inputContainer: {
    borderWidth: 2,
    borderColor:'#EB008B',
    borderRadius: 12,
    marginRight: 5,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  input: {
    fontSize: 24,
    textAlign: 'center',
    padding: 0,
    width: 30,
    
  },
});

export default OTPInput;
