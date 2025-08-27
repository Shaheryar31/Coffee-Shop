import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import Icon from 'react-native-vector-icons/AntDesign';

export default function Counter() {
    const [count, setCount] = useState(0);
    const increment = () => setCount(count + 1);
    const decrement = () => setCount(count - 1);

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.button} onPress={decrement}>
                <Icon name="minus" size={14} color="black" />
            </TouchableOpacity>
            <Text style={styles.counter}>{count}</Text>
            <TouchableOpacity style={styles.button} onPress={increment}>
                <Icon name="plus" size={14} color="black" />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
    },
    button: {
        backgroundColor: 'white',
        borderColor: '#F9F2ED',
        borderWidth: 1,
        borderRadius: 12,
        height: 24,
        width: 24,
        // margin: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        color: 'black',
        fontSize: 18,

    },
    counter: {
        fontSize: 16,
        marginHorizontal: 9,
        fontWeight: 'bold',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'black',
    },
})