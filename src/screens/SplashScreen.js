import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Image } from 'react-native';
import { Images, SvgImages } from '../utils';


const SplashScreen = () => {

  return (
    <View style={styles.container}>
      <SvgImages.example width={100} height={100} />
       <Image source={Images.exampleImg} />
      <Text style={styles.logo}>MyApp</Text>
      <ActivityIndicator size="large" color="#007AFF" style={{ marginTop: 20 }} />
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
  },
  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007AFF',
  },
});
