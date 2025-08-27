import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/AntDesign';

export default function EditsButtons({ iconsName, iconSize, iconColor, buttontext, onPress }) {
    return (
        <TouchableOpacity onPress={onPress}>
            <View style={styles.container}>
                <Icon name={iconsName} size={iconSize} color={iconColor} />
                <Text style={styles.text}>{buttontext}</Text>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        height: 26,
        borderWidth: 2,
        borderRadius: 16,
        borderColor: '#A2A2A2',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        paddingLeft: 15,
        paddingRight: 15,
        marginHorizontal: 4,



    },
    text: {
        paddingLeft: 10,
        color: 'black',

    },
})