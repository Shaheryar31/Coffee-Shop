import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'

export default function SizeButton() {
    const [activeButton, setActiveButton] = useState(null);

    // Define colors
    const activeBackgroundColor = '#F9F2ED';
    const activeBorderColor = '#C67C4E';
    const activeFontColor = '#C67C4E';
    const inactiveBorderColor = '#E3E3E3';
    const inactiveBackgroundColor = 'white';
    const inactiveFontColor = 'black';



    const handleButtonPress = (buttonId) => {
        setActiveButton(buttonId);
    };

    const buttonStyle = (buttonId) => {
        const isActive = activeButton === buttonId;
        return {
            backgroundColor: isActive ? activeBackgroundColor : inactiveBackgroundColor,
            borderColor: isActive ? activeBorderColor : inactiveBorderColor,
            color: isActive ? activeFontColor : inactiveFontColor, // For text color
        };
    };
    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={[styles.button, { backgroundColor: buttonStyle('button1').backgroundColor, borderColor: buttonStyle('button1').borderColor }]}
                onPress={() => handleButtonPress('button1')}
            >
                <Text style={[styles.buttonText, { color: buttonStyle('button1').color }]}>S</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.button, { backgroundColor: buttonStyle('button2').backgroundColor, borderColor: buttonStyle('button2').borderColor }]}
                onPress={() => handleButtonPress('button2')}
            >
                <Text style={[styles.buttonText, { color: buttonStyle('button2').color }]}>M</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.button, { backgroundColor: buttonStyle('button3').backgroundColor, borderColor: buttonStyle('button3').borderColor }]}
                onPress={() => handleButtonPress('button3')}
            >
                <Text style={[styles.buttonText, { color: buttonStyle('button3').color }]}>L</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        paddingTop: 16,
        gap: 10,
        alignContent: 'center',
        justifyContent: 'center',
    },
    button: {
        height: 41,
        width: 96,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
    },
    buttonText: {
        fontSize: 14,

    },
})