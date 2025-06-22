import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../theme';
import Strings from '../constants/Strings';

interface RadioButtonProps {
  question?: string;
  options?: string[];
  onSelect?: (selected: string) => void;
  type?: string;
  defaultValue?: string;
  textStyle?: Object;
  GenderText?:Object;
  questionStyle?:string;
  optionStyle?:string;
  inputStyle?:string
}

const CustomRadioButton: React.FC<RadioButtonProps> = ({
  questionStyle,
  optionStyle,
  inputStyle,
  question,
  options,
  onSelect,
  type,
  defaultValue,
  onTextChange,
  defaultText = '',
  textStyle,
  GenderText,
}) => {
  const [selected, setSelected] = useState<string>(
    defaultValue != '' && defaultValue != undefined
      ? defaultValue
      : options[0]?.text,
  );
  const [text, setText] = useState(defaultText);

  const handleSelect = (value: string) => {
    setSelected(value);
    onSelect(value);
  };
  return (
    <View>
      {type === 'primary' ? (
        <View style={{padding: 10, marginTop: 20}}>
          <Text
            style={{
              fontSize: 14,
              fontFamily: 'Roboto-Regular',
              marginBottom: 5,
            }}>
            {question}
          </Text>
          {options.map((option, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => handleSelect(option)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginVertical: 10,
              }}>
              <Ionicons
                name={
                  selected === option ? 'radio-button-on' : 'radio-button-off'
                }
                size={24}
                color={selected === option ? colors.primary : colors.secondary}
                style={{marginRight: 8}}
              />
              <Text
                style={{
                  fontSize: 16,
                  marginLeft: 10,
                  lineHeight: 24,
                  fontFamily: 'Roboto-Regular',
                }}>
                {option?.text}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      ) : type === 'intentions' ? (
        <View style={{padding: 10, marginTop: 0}}>
          <Text
            style={[questionStyle,{
              fontSize: 14,
              fontFamily: 'Roboto-Regular',
              marginBottom: 5,
            }]}>
            {question}
          </Text>
          {options?.map((option, index) => (
            <>
              <TouchableOpacity
                key={index}
                onPress={() => handleSelect(option?.text)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginVertical: 10,
                }}>
                <Ionicons
                  name={
                    selected === option?.text
                      ? 'radio-button-on'
                      : 'radio-button-off'
                  }
                  size={24}
                  color={
                    selected === option?.text
                      ? '#EB008B'
                      : '#26A9E1'
                  }
                  style={{marginRight: 8}}
                />
                <Text
                  style={[optionStyle,{
                    fontSize: 16,
                    marginLeft: 10,
                    lineHeight: 24,
                    fontFamily: 'Roboto-Regular',
                  }]}>
                  {option?.text}
                </Text>
              </TouchableOpacity>
              {option?.allows_input && (
                <TextInput
                  placeholder={Strings.MoreInformationHere}
                  value={text}
                  onChangeText={value => {
                    setText(value);
                    onTextChange(value);
                  }}
                  style={[inputStyle,{
                    height: 90,
                    width: '100%',
                    borderRadius: 12,
                    borderWidth: 1,
                    textAlignVertical: 'top',
                  }]}
                />
              )}
            </>
          ))}
        </View>
      ) 
      : type === 'report' ? (
        <View style={{padding: 10, marginTop: 20}}>
          <Text
            style={[questionStyle,{
              fontSize: 14,
              fontFamily: 'Roboto-Medium',
              marginBottom: 5,
              
            }]}>
            {question}
          </Text>
          {options?.map((option, index) => (
            <>
              <TouchableOpacity
                key={index}
                onPress={() => handleSelect(option)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginVertical: 10,
                }}>
                <Ionicons
                  name={
                    selected === option
                      ? 'radio-button-on'
                      : 'radio-button-off'
                  }
                  size={24}
                  color={
                    selected === option
                      ? '#EB008B'
                      : '#26A9E1'
                  }
                  style={{marginRight: 8}}
                />
                <Text
                  style={[optionStyle,{
                    fontSize: 16,
                    marginLeft: 10,
                    lineHeight: 24,
                    fontFamily: 'Roboto-Regular',
                  }]}>
                  {option}
                </Text>
              </TouchableOpacity>
              
            </>
          ))}
        </View>
      ) : (
        <View style={{padding: 16}}>
          <View style={{justifyContent: 'center', alignItems: 'center'}}>
            <Text
              style={{
                marginTop: 21,
                fontSize: 18,
                color: '#8C8979',
                fontFamily: 'Roboto-SemiBold',
              }}>
              {Strings.WhatsYour}
            </Text>
            <Text
              style={[GenderText,{
                marginTop: 5,
                fontSize: 22,
                
                fontFamily: 'Roboto-SemiBold',
              }]}>
              {Strings.Gender}
            </Text>
          </View>

          {options?.map((option, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => handleSelect(option)}
              style={[
                styles.mainButton,
                {
                  borderColor:
                    selected === option ? '#EB008B' : '#26A9E1',
                },
              ]}>
              <Ionicons
                name={
                  selected === option ? 'radio-button-on' : 'radio-button-off'
                }
                size={24}
                color={selected === option ? '#EB008B' : '#26A9E1'}
                style={{marginRight: 8}}
              />
              <Text
                style={[optionStyle,{
                  fontSize: 14,
                  fontWeight: '600',
                  lineHeight: 23,
                  
                }]}>
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

export default CustomRadioButton;

const styles = StyleSheet.create({
  mainButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
    borderWidth: 1,
    padding: 12,
    borderRadius: 12,
    top: 25,
  },
});
