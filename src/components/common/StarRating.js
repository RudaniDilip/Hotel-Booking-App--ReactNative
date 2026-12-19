import React from 'react';
import { View, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import colors from '../../theme/colors';

export default function StarRating({
    maxStars = 5,
    rating = 0,
    starSize = 14,
    fullStarColor = colors.accent,
    emptyStarColor = colors.surfaceMuted,
}) {
    const stars = [];
    for (let i = 1; i <= maxStars; i++) {
        const filled = i <= Math.round(rating);
        stars.push(
            <Icon
                key={i}
                name="star"
                solid={true}
                size={starSize}
                color={filled ? fullStarColor : emptyStarColor}
                style={styles.star}
            />
        );
    }

    return <View style={styles.row}>{stars}</View>;
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    star: {
        marginRight: 3,
    },
});
