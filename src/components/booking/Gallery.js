import React from 'react'
import { View, StyleSheet, Image } from 'react-native'

export default function Gallery(props) {
    const {image} = props;

    return <View style={styles.container}>
        <View style={styles.overlay} />
        <Image
            source={image}
            resizeMode="cover"
            style={styles.topSectionBg}
        />
    </View>;
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        height: '100%',
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(9, 26, 23, 0.25)',
        zIndex: 1,
    },
    topSectionBg: {
        height: '100%',
        width: '100%',
    },
});
