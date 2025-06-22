import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {BASE_URL} from '@src/constants/contants';
import NetInfo from '@react-native-community/netinfo';
const axiosInstance = axios.create({
 
  baseURL: BASE_URL,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'multipart/form-data',
  },
});

axiosInstance.interceptors.request.use(
  async config => {
    const state = await NetInfo.fetch();
    if (!state.isConnected) {
      const error = {
        response: {
          data: {
            message: 'No internet connection',
          },
        },
      };
      return Promise.reject(error);
    }
    // Get the token from your storage (AsyncStorage, SecureStore, etc.)
    const accessToken = await AsyncStorage.getItem('@Session:Token');
    let myAccessToken = await JSON.parse(accessToken);
    if (accessToken) {
      // console.log("myAccessToken",myAccessToken)
      config.headers.Authorization = `Bearer ${myAccessToken}`
    }
   
    return config;
  },
  error => {
    return Promise.reject(error);
  },
);

axiosInstance.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config;
    console.log('Response +++++++', error);
    const accessToken = await AsyncStorage.getItem('@Session:Token');
    let myAccessToken = await JSON.parse(accessToken);
    if (
      error?.response?.status === 401 &&
      error?.response?.data?.message == 'Unauthorized' &&
      error?.request?.responseURL?.includes('user/stats/today') &&
      myAccessToken
    ) {
      try {
        alert('Session Expired, Please Login Again');
      } catch (error) {
        console.log('Error in Removing Session+');
        console.log('Error in Removing Session+');
        console.log('Error in Removing Session+');
        console.log('Error in Removing Session+');
        console.log('Error in Removing Session+');
        console.log('Error in Removing Session+');
        console.log('Error in Removing Session+', error?.request?.responseURL);
        console.log('Error in Removing Session+', error);
      }
    }

    return Promise.reject(error);
  },
);

export const getFormData = object => {
  const formData = new FormData();
  for (let key in object) {
    formData.append(key, object[key]);
  }
  return formData;
};

export default axiosInstance;
