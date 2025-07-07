import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const ExploreScreen = () => {
  return (
    <View style={styles.Main}>
      <Text>ExploreScreen</Text>
    </View>
  )
}

export default ExploreScreen

const styles = StyleSheet.create({
  Main:{
     flex:1,
    alignItems:'center',
    justifyContent:'center',
  }
})