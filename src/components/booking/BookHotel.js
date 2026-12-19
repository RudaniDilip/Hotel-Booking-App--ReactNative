import React from 'react'
import { View, Text, StyleSheet, TouchableHighlight } from 'react-native'
import colors from '../../theme/colors';

export default function BookHotel(props) {
    const {title, action = ()=>{}} = props;

    return <TouchableHighlight
        onPress={action}
        style={styles.button}
        underlayColor={colors.accentMuted}
    >
        <View style={styles.wrapper}>
            <Text style={styles.text}>{title}</Text>
        </View>
    </TouchableHighlight>;
}

const styles = StyleSheet.create({
    button:{
        backgroundColor: colors.accent,
        paddingVertical: 15,
        paddingHorizontal: 15,
        borderRadius: 10,
        
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 0},
        shadowOpacity: 0.15,
        shadowRadius: 6,
    },
    wrapper:{
        borderRadius: 10,
    },
    text:{
        color: colors.primary,
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 0.5,
        textAlign:'center',
    },
});