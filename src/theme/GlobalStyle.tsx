import { TextStyle } from 'react-native';

export const Fonts: { [key: string]: TextStyle } = {
  large: { fontSize: 32, fontFamily: 'Nunito-Bold' },
  heading: { fontSize: 16, fontFamily: 'Nunito-Bold' },
  medium: { fontSize: 16, fontFamily: 'Nunito-Regular' },
  small: { fontSize: 14, fontFamily: 'Nunito-Regular' },
  F18: { fontSize: 18, fontFamily: 'Nunito-Bold' },
  F207: { fontSize: 20, fontFamily: 'Nunito-Bold' },
  F367: { fontSize: 36, fontFamily: 'Nunito-Bold' },
  F247: { fontSize: 24, fontFamily: 'Nunito-Bold' },
  F147: { fontSize: 14, fontFamily: 'Nunito-Bold' },
  F146: { fontSize: 14, fontFamily: 'Nunito-SemiBold' },
  F165: { fontSize: 16, fontFamily: 'Nunito-Medium' },
  F307: { fontSize: 30, fontFamily: 'Nunito-Bold' },
  F124:{fontSize: 12, fontFamily: 'Nunito-Regular'},
  F126:{fontSize: 12, fontFamily: 'Nunito-SemiBold'},
  F127:{fontSize: 12, fontFamily: 'Nunito-Bold'},
  F166:{fontSize: 16, fontFamily: 'Nunito-SemiBold'},
  F107:{fontSize: 10, fontFamily: 'Nunito-Bold'},
  F187:{fontSize: 18, fontFamily: 'Nunito-Bold'},
  F24: {
    fontSize: 24,
    fontFamily: 'Roboto-Bold',
  },
  F14: {
    fontSize: 14,
    fontFamily: 'Roboto-Bold',
  },
  F144: {
    fontSize: 14,
    fontWeight: '400',
  },
  F206: {
    fontSize: 22,
    // fontWeight: '600',
  },
  F32: {
    fontSize: 32,
    fontWeight: '700',
  },
  TextCenter: {
    textAlign: 'center',
  },
  JustyCenter: {
    justifyContent: 'center',
  },
  AlignCenter: {
    alignItems: 'center',
  },
  BothCenter: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  flexDirection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
};

export const appStyle = { Fonts };
export default appStyle;
