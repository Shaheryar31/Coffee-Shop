import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'


export default function CategoryButtons({
  text = 'Button',
  fontSize = 14,
  activeColor = '#C67C4E',
  boxColor = '#EDEDED',
  activeTextColor = '#FFFFFF',
  textColor = 'black',
  borderRadius = 8,
  paddingVertical = 10,
  paddingHorizontal = 20,
  margin = 8,
  onPress,
  screenName,
  navigation,

}) {
  const [isActive, setIsActive] = useState(false);
  const handlePress = () => {
    setIsActive(!isActive);
    if (onPress) {
      onPress();
    }
    if (navigation && screenName) {
      navigation.navigate(screenName);
    }
  }
  return (
    <TouchableOpacity
      onPress={handlePress}
      style={[
        styles.button,
        { backgroundColor: isActive ? activeColor : boxColor, boxColor, borderRadius, paddingVertical, paddingHorizontal, margin },
      ]}
    >
      <Text style={[styles.text, { fontSize, color: isActive ? activeTextColor : textColor, fontWeight: isActive ? 'bold' : 'normal', }]}>
        {text}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 100,
  },
  text: {
    fontWeight: 'semibold',

  },
});
