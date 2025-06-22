
import Strings from '@src/constants/Strings';
import { useTheme } from '@src/theme/ThemeContext';
import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Modal, Text, Dimensions } from 'react-native';
import { BarIndicator } from 'react-native-indicators';

const LoadingOverlay = ({ visible = false }) => {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => (prev.length < 3 ? prev + '.' : ''));
    }, 120);
    return () => clearInterval(interval);
  }, []);
  return (
    <Modal transparent={true} animationType="none" visible={visible}>
      <View style={[styles.container, styles.overlay]}>
         <BarIndicator color='#EB008B' />
        <Text style={[styles.loadingText,{color: '#EB008B',}]}>{Strings.Loading}{dots}</Text>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  loadingText: {
    fontSize: 16,
    
    fontFamily: 'Roboto-Bold',
    // textAlign: 'center',
    position:'absolute',
    left:Dimensions.get('screen').width / 2 - 30, 
    right: 0,
    bottom: 0,
    top: Dimensions.get('screen').height / 2 - 0,
  },
});

export default LoadingOverlay;
