import React, {useState, useMemo} from 'react';
import { View, StyleSheet, Dimensions, SafeAreaView} from 'react-native';

import TopBar from '../components/home/TopBar';
import Search from '../components/home/search';
import Background from '../components/home/Background';
import Bookings from '../components/home/bookings/index';

import * as RootNavigation from '../navigation/RootNavigation';

const {height} = Dimensions.get('screen');

const bookings = [
    {
        id: 'grand-luxury',
        title: "Grand Luxury",
        location: "New Hill Town, USA",
        price: "$700",
        priceValue: 700,
        image: require("../../assets/home/bookings/booking-1.png"),
        detailImage: require("../../assets/booking/portfolio.jpg"),
        tag: "Featured",
        members: 500,
        rating: 5,
        description: "Experience refined comfort at Grand Luxury with panoramic hill views, heated infinity pool, private dining, and 24/7 concierge service.",
    },
    {
        id: 'otman-hall',
        title: "Otman Hall",
        location: "Lakeview District, UK",
        price: "$420",
        priceValue: 420,
        image: require("../../assets/home/bookings/booking-2.png"),
        detailImage: require("../../assets/home/bookings/booking-2.png"),
        tag: "New",
        members: 200,
        rating: 4,
        description: "A boutique heritage stay offering modern suites, artisanal breakfast, rooftop lounge access, and quick transit to downtown landmarks.",
    },
    {
        id: 'azure-palace',
        title: "Azure Palace",
        location: "Coastal Bay, Spain",
        price: "$540",
        priceValue: 540,
        image: require("../../assets/home/bookings/booking-1.png"),
        detailImage: require("../../assets/booking/portfolio.jpg"),
        tag: "Popular",
        members: 350,
        rating: 4,
        description: "Oceanfront suites steps from the promenade, featuring spa treatments, Mediterranean cuisine, and private balcony views.",
    },
    {
        id: 'nordic-haven',
        title: "Nordic Haven",
        location: "Fjord Quarter, Norway",
        price: "$310",
        priceValue: 310,
        image: require("../../assets/home/bookings/booking-2.png"),
        detailImage: require("../../assets/home/bookings/booking-2.png"),
        tag: "Best Value",
        members: 180,
        rating: 3,
        description: "Minimalist Scandinavian hospitality with cozy timber interiors, sauna facilities, and guided morning waterfront trails.",
    },
];

const bookingTabs = [
    { key: 'popular', title: 'Popular' },
    { key: 'top_rated', title: 'Top rated' },
    { key: 'best_price', title: 'Best price' },
    { key: 'best_choice', title: 'Best for you' },
];

export default function Home() {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredBookings = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return bookings;
        return bookings.filter(item =>
            item.title.toLowerCase().includes(q) ||
            item.location.toLowerCase().includes(q) ||
            item.tag.toLowerCase().includes(q)
        );
    }, [searchQuery]);

    return <SafeAreaView style={styles.screen}>
        <View style={styles.homeHeader}>
            <Background image={require('../../assets/home/header-bg.png')} />
            <View style={styles.headerWrapper}>
                <TopBar 
                    menuIcon="bars"
                    profileImage={require('../../assets/home/avatar.png')}
                    profileAction={()=>RootNavigation.pop()}
                />
                <Search
                    title="Search your desire hotel"
                    inputPlaceholder="Search the hotel, motel and club"
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
            </View>
        </View>
        <Bookings data={filteredBookings} tabs={bookingTabs} />
    </SafeAreaView>;
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#fff',
    },
    homeHeader: {
        height: height/2,
    },
    headerWrapper: {
        zIndex: 1,
        position: 'absolute',
        width: '100%',
        height: '100%',
    },
});