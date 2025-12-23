import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { PRODUCTS } from '../data/products';
import ProductItem from '../components/ProductItem';

export default function ProductListScreen(): JSX.Element {
  return (
    <View style={styles.container}>
      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductItem product={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
