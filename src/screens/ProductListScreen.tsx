import React, {
  useLayoutEffect,
  useCallback,
} from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { PRODUCTS } from '../data/products';
import ProductItem from '../components/ProductItem';
import HeaderCartButton from '../components/Header';
import { useNavigation } from '@react-navigation/native';

export default function ProductListScreen(): JSX.Element {
  const navigation = useNavigation<any>();

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => <HeaderCartButton />,
    });
  }, [navigation]);

  const renderItem = useCallback(
    ({ item }: any) => <ProductItem product={item} />,
    []
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        initialNumToRender={6}
        removeClippedSubviews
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
