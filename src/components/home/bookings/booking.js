import React, {useState} from 'react';
import { View, Text, Image, StyleSheet, TouchableWithoutFeedback } from 'react-native';

import StarRating from '../../common/StarRating';
import Icon from 'react-native-vector-icons/FontAwesome5';
import colors from '../../../theme/colors';
import Resources from '../../../resources';

const borderRadius = 10;

function Booking({item, onTap}) {
    const {title, image, tag, members, rating} = item;
    const [bookmarked, setBookmarked] = useState(false);

    const _renderTag = () => <View style={styles.tag}>
        <Text style={styles.tagText}>{tag}</Text>
    </View>;

    const _renderInfo = () => <View style={styles.infoContainer}>
        <View style={styles.infoText}>
            <View style={styles.leftInfo}>
                <View style={styles.titleWrapper}>
                    <Text style={styles.title}>{title}</Text>
                </View>
                <View style={styles.membersContainer}>
                    <Image 
                        source={Resources.icons.members}
                        resizeMode="contain"
                        style={styles.membersIcon}
                    />
                    <View style={styles.membersTextWrapper}>
                        <Text style={styles.membersText}>{members} people</Text>
                    </View>
                </View>
            </View>
            <View style={styles.rightInfo}>
                <TouchableWithoutFeedback onPress={() => setBookmarked(!bookmarked)}>
                    <View>
                        <Icon name="bookmark" color={bookmarked ? colors.accent : colors.textOnDark} solid={bookmarked} size={21}/>
                    </View>
                </TouchableWithoutFeedback>
            </View>
        </View>
        <View style={styles.ratingsWrapper}>
            <StarRating
                disabled={false}
                maxStars={5}
                rating={rating}
                starSize={14}
                fullStar="star"
                emptyStar="star"
                fullStarColor={colors.accent}
                emptyStarColor={colors.accentMuted}
            />
        </View>
    </View>;
    
    return <TouchableWithoutFeedback onPress={onTap}>
        <View style={styles.container}>
        <Image 
            source={image}
            resizeMode="cover"
            style={styles.image}
        />
            {_renderTag()}
            {_renderInfo()}
        </View>
    </TouchableWithoutFeedback>;
}

export default Booking;

const styles = StyleSheet.create({
    container: {
        position: 'relative',
        backgroundColor: colors.primary,
        borderRadius: 10,
        height: 370,
        marginHorizontal: 10,
        borderRadius: borderRadius,
        
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 0},
        shadowOpacity: 0.1,
        shadowRadius: 5,
    },
    tag: {
        paddingVertical: 10,
        paddingLeft: 25,
        paddingRight: 25,
        borderTopRightRadius: 30,
        borderBottomRightRadius: 30,
        position: 'absolute',
        top: 20,
        left: 0,
        zIndex: 9,
        backgroundColor: colors.primary,
    },
    tagText: {
        color: colors.accent,
        fontWeight: 'bold',
        fontSize: 12,
    },
    image: {
        height: '67%',
        width: '100%',
        borderTopRightRadius: borderRadius,
        borderTopLeftRadius: borderRadius,
    },
    infoContainer:{
        paddingHorizontal: 20,
        paddingVertical: 17,
        height: '33%',
        width: '100%',
    },
    infoText:{
        flexDirection: 'row',
        marginBottom: 5,
    },
    leftInfo: {
        width: '80%',
    },
    rightInfo: {
        width: '20%',
        alignItems: 'center',
        paddingTop: 5,
    },
    titleWrapper: {
        marginBottom: 5,
    },
    title: {
        fontSize: 22,
        lineHeight: 22,
        color: '#fff',
    },
    membersContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    membersIcon: {
        height: 22,
        width: 22,
    },
    membersTextWrapper: {
        marginLeft: 5,
    },
    membersText: {
        fontSize: 14,
        lineHeight: 15,
        color: '#fff',
    },
    ratingsWrapper: {
        width: 90,
    },
});