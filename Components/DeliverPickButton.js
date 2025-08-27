import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'

export default function DeliverPickButton() {
    const [selectedOption, setSelectedOption] = useState('Deliver');
    return (
        <View style={styles.container}>
            <View style={styles.longButton}>
                {/* Deliver Button */}
                <TouchableOpacity
                    style={[
                        styles.optionButton,
                        selectedOption === 'Deliver' && styles.selectedOption,
                        selectedOption === 'Pick Up' && styles.selectedLeftBorderRadius
                    ]}
                    onPress={() => setSelectedOption('Deliver')}
                >
                    <Text
                        style={[
                            styles.buttonText,
                            selectedOption === 'Deliver' && styles.selectedText,
                        ]}
                    >
                        Deliver
                    </Text>
                </TouchableOpacity>

                {/* Pick Up Button */}
                <TouchableOpacity
                    style={[
                        styles.optionButton,
                        selectedOption === 'Pick Up' && styles.selectedOption,
                        selectedOption === 'Deliver' && styles.selectedRightBorderRadius
                    ]}
                    onPress={() => setSelectedOption('Pick Up')}
                >
                    <Text
                        style={[
                            styles.buttonText,
                            selectedOption === 'Pick Up' && styles.selectedText,
                        ]}
                    >
                        Pick Up
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        margin: 20,
    },
    longButton: {
        flexDirection: 'row',
        backgroundColor: '#EDEDED',
        borderRadius: 16,
        overflow: 'hidden',
        height: 43,
    },
    optionButton: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    selectedOption: {
        backgroundColor: '#C67C4E',
        margin: 5,
        borderRadius: 10,
    },
    buttonText: {
        fontSize: 16,
        color: '#000',
    },
    selectedText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    selectedLeftBorderRadius: {
        borderRadius: 16,
    },
    selectedRightBorderRadius: {
        borderRadius: 16,
    },
});
