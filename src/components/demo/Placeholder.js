import React from 'react'
import { View, Text, StyleSheet, Image } from 'react-native'
import colors from '../../theme/colors';

export default function Placeholder(props) {
    const {title, subtitle, source, size = 250} = props;

    return <View style={styles.container}>
        <View style={styles.imageCard}>
            <Image
                source={source}
                resizeMode="contain"
                style={{height: size, width: size}}
            />
        </View>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>;
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.background,
        paddingHorizontal: 24,
        paddingBottom: 70,
    },
    imageCard: {
        padding: 18,
        borderRadius: 28,
        backgroundColor: colors.background,
        borderWidth: 1,
        borderColor: colors.surfaceMuted,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    title: {
        fontSize: 21,
        marginTop: 26,
        fontWeight: 'bold',
        fontFamily: 'sans-serif',
        letterSpacing: 1,
        color: colors.primary,
    },
    subtitle: {
        fontSize: 14,
        marginTop: 8,
        textAlign: 'center',
        color: colors.textSecondary,
    },
});