import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/AntDesign';
import discountIcon from '../Assests/discountIcon.png';
export default function DiscountButton() {
    return (
        <TouchableOpacity>

            <View style={styles.button}>
                <Image source={discountIcon} style={styles.imageIcon} />
                <Text style={styles.text}>1 Discount is Applies</Text>
                <Icon name='right' style={styles.icon} />
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    button: {
        height: 56,
        width: '100%',
        borderWidth: 2,
        borderColor: '#EDEDED',
        borderRadius: 16,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: 'white',

    },
    text: {
        fontSize: 14,
        fontWeight: 'bold',
        color: 'black',
        flex: 1,
        paddingLeft: 10,
    },
    imageIcon: {
        marginLeft: 16,
    },
    icon: {
        color: 'black',
        justifyContent: 'center',
        paddingRight: 20,
        fontSize: 22,
    },
})