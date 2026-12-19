import React, {useState} from 'react';
import { 
    View, 
    Dimensions, 
    StyleSheet, 
    SafeAreaView, 
} from 'react-native';

import * as RootNavigation from '../navigation/RootNavigation';
import colors from '../theme/colors';

import TopBar from '../components/booking/TopBar';
import Facility from '../components/booking/Facility';
import BookHotel from '../components/booking/BookHotel';
import Gallery from '../components/booking/Gallery';
import Info from '../components/booking/Info';

const {height} =  Dimensions.get('screen');

function Booking({route}) {
    const hotel = route?.params?.hotel || {
        title: "Grand Luxury",
        location: "New Hill Town, USA",
        price: "$700",
        rating: 5,
        detailImage: require("../../assets/booking/portfolio.jpg"),
        description: "Experience refined comfort at Grand Luxury with panoramic hill views, heated infinity pool, private dining, and 24/7 concierge service.",
    };

    const [isFavorite, setIsFavorite] = useState(false);
    const [expanded, setExpanded] = useState(false);
    const [booked, setBooked] = useState(false);

    return <SafeAreaView style={styles.screen}>
        <View style={styles.bookingHead}>
            <TopBar
                leadingAction={()=>RootNavigation.pop()}
                isFavorite={isFavorite}
                favoriteAction={()=>setIsFavorite(!isFavorite)}
            />
            <Gallery image={hotel.detailImage || hotel.image || require("../../assets/booking/portfolio.jpg")}/>
        </View>
        <View style={styles.bookingInfo}>
            <Info
                title={hotel.title} 
                location={hotel.location || "New Hill Town, USA"}
                price={hotel.price || "$700"}
                rating={hotel.rating || 5}
                description={hotel.description || "Experience refined comfort with modern amenities and dedicated concierge service."}
                expanded={expanded}
                readMoreAction={()=>setExpanded(!expanded)}
            />
        </View>
        <View style={styles.bookingFooter}>
            <View style={styles.facilitiesContainer}>
                <Facility title="Food" icon={require("../../assets/booking/food.png")} />
                <Facility title="Pool" icon={require("../../assets/booking/pool.png")} />
                <Facility title="Gym" icon={require("../../assets/booking/gym.png")} />
                <Facility title="TV" icon={require("../../assets/booking/tv.png")} />
            </View>
            <BookHotel
                title={booked ? "BOOKING CONFIRMED ✓" : "BOOK THIS HOTEL"}
                action={()=>setBooked(true)}
            />
        </View>
    </SafeAreaView>;
}

export default Booking;

const topSectionHeight = height / 1.9;

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.primary,
    },
    bookingHead: {
        height: topSectionHeight,
    },
    bookingInfo:{
        zIndex: 2,
        marginTop: -120,
        flex: 1,
        backgroundColor: colors.background,
        borderTopLeftRadius: 50,
        borderTopRightRadius: 50,
        paddingVertical: '8%',
        paddingHorizontal: '10%',
    },
    bookingFooter: {
        zIndex: 2,
        marginTop: -30,
        borderTopLeftRadius: 50,
        borderTopRightRadius: 50,
        paddingVertical: '8%',
        paddingHorizontal: '10%',
        backgroundColor: colors.primary,
    },
    facilitiesContainer: {
        flexDirection: 'row',
        marginBottom: 25,
    },
});