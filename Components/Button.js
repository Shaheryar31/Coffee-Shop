import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

export default function Button({ text, fontSize, color, onPress, navigation, screenName }) {
    const handlePress = () => {
        if (onPress) {
            onPress();
        }
        if (navigation && screenName) {
            navigation.navigate(screenName); // Navigate to the specified screen
        }
    }
    return (
        <TouchableOpacity onPress={handlePress} style={styles.button}>
            <Text style={{ ...styles.buttonText, fontSize, color }}>{text}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: '#C67C4E',
        height: 60,
        width: '100%',
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        fontWeight: 'bold',
    },
})