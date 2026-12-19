import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';

import * as RootNavigation from '../../../navigation/RootNavigation';

import Booking from './booking';

export default function Slider(props) {
    const {items} = props;

    return <View style={styles.container}>
        <FlatList
            horizontal
            data={items}
            keyExtractor={(item, index) => item.id || String(index)}
            showsHorizontalScrollIndicator={false}
            snapToInterval={270}
            decelerationRate="fast"
            contentContainerStyle={styles.listContent}
            renderItem={({item, index}) => (
                <View style={styles.slide}>
                    <Booking
                        item={item}
                        index={index}
                        onTap={()=> RootNavigation.navigate("booking", { hotel: item })}
                    />
                </View>
            )}
        />
    </View>;
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    listContent: {
        paddingHorizontal: 14,
        paddingTop: 6,
        paddingBottom: 90,
    },
    slide: {
        width: 250,
        marginRight: 16,
    },
});
