import React, {useState, useMemo} from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';

import Slider from './slider';
import TabBar from './TabBar';
import colors from '../../../theme/colors';

const {height} = Dimensions.get('screen');

export default function Bookings(props) {
  const {data, tabs} = props;

  const [selectedTab, setSelectedTab] = useState(tabs.length ? tabs[0].key : undefined);

  const filteredData = useMemo(() => {
    const items = [...data];
    switch (selectedTab) {
      case 'top_rated':
        return items.sort((a, b) => b.rating - a.rating);
      case 'best_price':
        return items.sort((a, b) => a.priceValue - b.priceValue);
      case 'best_choice':
        return items.sort((a, b) => b.members - a.members);
      case 'popular':
      default:
        return items;
    }
  }, [data, selectedTab]);

  return <View style={styles.container}>
    <TabBar
      tabs={tabs}
      selected={selectedTab}
      choose={(tab)=> setSelectedTab(tab)}
    />
    {filteredData.length > 0 ? (
      <Slider key={selectedTab} items={filteredData}/>
    ) : (
      <View style={styles.emptyState}>
        <Text style={styles.emptyText}>No hotels match your search.</Text>
      </View>
    )}
  </View>;
}

const styles = StyleSheet.create({
  container:{
      zIndex: 2,
      flex: 1,
      minHeight: height/1.8,
      marginTop: -52,
      backgroundColor: colors.background,
      borderTopLeftRadius: 50,
      borderTopRightRadius: 50,
  },
  emptyState: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingBottom: 60,
  },
  emptyText: {
      color: colors.textSecondary,
      fontSize: 16,
  },
});