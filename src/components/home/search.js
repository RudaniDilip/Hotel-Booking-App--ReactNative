import React from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';

import Icon from 'react-native-vector-icons/FontAwesome5';
import colors from '../../theme/colors';

export default function Search(props) {
    const {title, inputPlaceholder, value, onChangeText} = props;

    return <View style={styles.container}>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.inputContainer}>
            <Icon name="search" color={colors.primary} size={18}/>
            <View style={styles.inputWrapper}>
                <TextInput 
                    placeholder={inputPlaceholder}
                    value={value}
                    onChangeText={onChangeText}
                    style={styles.input} 
                />
            </View>
        </View>
    </View>;
}

const styles = StyleSheet.create({
    container: {
        height: '62%',
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 20,
    },
    title: {
        fontSize: 25,
        fontWeight: 'bold',
        fontFamily: 'sans-serif',
        color: '#fff',
    },
    inputContainer: {
        height: 45,
        width: '90%',
        marginTop: 20,
        borderRadius: 30,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.surface,
    },
    inputWrapper: {
        width: '70%',
        marginLeft: 10,
    },
    input:{
        fontSize: 13,
        color: colors.textPrimary,
    },
});