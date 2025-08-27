import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/AntDesign';

export default function ProductList({
    imageSource,
    mainText,
    subText,
    moneyText,
    onPress,
    navigation,
    screenName,
}) {
    const handleImagePress = () => {
        if (onPress) {
            onPress();
        }
        if (navigation && screenName) {
            navigation.navigate(screenName); // Navigate to the specified screen
        }
    }
    const handlePlusButtonPress = () => {
        if (onPress) {
            onPress();
        }
        if (navigation && screenName) {
            navigation.navigate(screenName); // Navigate to the specified screen
        }
    }

    return (

        <View style={styles.main}>
            <TouchableOpacity onPress={handleImagePress}>
                <Image
                    source={imageSource}
                    style={styles.image} />
            </TouchableOpacity>
            <Text style={styles.maintext}>
                {mainText}
            </Text>
            <Text style={styles.subtext}>
                {subText}
            </Text>
            <View style={{ flexDirection: 'row' }}>
                <Text style={styles.moneytext}>
                    {moneyText}
                </Text>
                <TouchableOpacity>
                    <View style={styles.box}>
                        <Icon name="plus" size={14} color="white" />
                    </View>
                </TouchableOpacity>
            </View>
        </View>

    )
}

const styles = StyleSheet.create({
    main: {
        height: 238,
        width: 156,
        borderRadius: 16,
        borderWidth: 1,
        margin: 3,
        borderColor: '#ffff',
        backgroundColor: '#ffff'
    },
    image: {
        margin: 7,
        height: 128,
        width: 140,
        borderRadius: 12,

    },
    maintext: {
        fontSize: 16,
        fontWeight: 'bold',
        paddingTop: 5,
        paddingLeft: 10,
        color: 'black'
    },
    subtext: {
        fontSize: 12,
        fontWeight: 'semibold',
        paddingTop: 3,
        paddingLeft: 10,

    },
    moneytext: {
        fontSize: 18,
        fontWeight: 'bold',
        paddingTop: 10,
        paddingLeft: 10,
        color: 'black',
        alignItems: 'center',
    },
    box: {
        top: 5,
        left: 50,
        height: 32,
        width: 32,
        borderColor: '#C67C4E',
        backgroundColor: '#C67C4E',
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
})
