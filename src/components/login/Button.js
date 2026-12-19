import React from 'react';
import { Text, TouchableHighlight, StyleSheet } from 'react-native';
import colors from '../../theme/colors';

export default function Button(props) {
    const {title, action} = props;

    return <TouchableHighlight 
        onPress={action}
        style={styles.container}
        underlayColor={colors.overlayLoginButtonUnderlay}
    >
        <Text style={styles.text}>{title}</Text>
    </TouchableHighlight>
}

const styles = StyleSheet.create({
    container:{
        width: '100%',
        alignItems: 'center',
        paddingVertical: 18,
        paddingHorizontal: 25,
        borderRadius: 15,
        backgroundColor: colors.accent,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.25,
        shadowRadius: 6,
    },
    text:{
        color: colors.primary,
        fontSize: 14,
        fontWeight: 'bold',
        letterSpacing: 0.5,
        textAlign: 'center',
    },
});