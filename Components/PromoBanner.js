import { StyleSheet, Text, View, Dimensions, Image } from 'react-native'
import React from 'react'
import CenterBoxPic from '../Assests/CenterBoxPic.png';

const PromoBanner = () => {
  return (
    <View >
      <Text style={styles.promoButton}>Promo</Text>
      <Text style={styles.promoText}>Buy one get</Text>
      <Text style={styles.promoText}>one free</Text>

      <Image
        source={CenterBoxPic}
        style={styles.promoImage}
      />
    </View>
  )
}



const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  promoButton: {
    height: 26,
    width: 60,
    backgroundColor: '#ED5151',
    fontSize: 14,
    color: 'white',
    borderRadius: 8,
    textAlign: 'center',
    fontWeight: 'bold',
    marginLeft: 24,
    marginTop: 13,
  },
  promoText: {
    left: 30,
    top: 8,
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  promoImage: {
    zIndex: -1,
    position: 'absolute',
    flex: 1,
    borderRadius: 16,
  },
});

export default PromoBanner;