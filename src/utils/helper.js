import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveMyCurrentState = async (screen, data) => {
  await AsyncStorage.setItem(
    '@Steps',
    JSON.stringify({screen: screen, params: data}),
  );
};
