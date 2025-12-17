import { StyleSheet, Text, View, FlatList } from 'react-native';
import React from 'react';

const AllItems = ( {data} ) => {
  return (
    <View>
      <View style={styles.headingContainer}>
        <Text style={styles.headingText}>Items</Text>
        <Text style={styles.headingText}>Quantity</Text>
      </View>

      <FlatList
        data={data}
        keyExtractor={item => item.toString()}
        renderItem={({item}) => (
          <View style={[styles.itemContainer, {backgroundColor: item.stock < 10 ? "#FFCCCC" : "#D7F6BFFF"} ]}>
            <Text style={styles.itemText}>{item.name}</Text>
            <Text style={styles.itemText}>{item.stock}</Text>
          </View>
        )}

        contentContainerStyle={{gap:10}}
      />
    </View>
  );
};

export default AllItems;

const styles = StyleSheet.create({
  headingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 10,
  },

  headingText: {
    fontWeight: '600',
    fontSize: 15.5,
    marginHorizontal: 5,
  },

  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginHorizontal: 10,
    paddingVertical: 15,
    borderRadius: 10
  },

  itemText: {
    fontWeight: '400',
    fontSize: 15,
  },
});
