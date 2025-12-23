import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from "../../src/navigation/AppNavigator";
import { Button } from 'react-native';
import { useCart } from '../context/CartContext';

type Props = {
  route: RouteProp<RootStackParamList, 'ProductDetail'>;
};

export default function ProductDetailScreen({ route }: Props): JSX.Element {
  const { product } = route.params;
  const { addToCart } = useCart();

  return (
    <View style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.price}>₹ {product.price}</Text>
      <Text style={styles.desc}>{product.description}</Text>
      <Button title="Add to Cart" onPress={() => addToCart(product)} />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  image: {
    height: 220,
    borderRadius: 12,
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  price: {
    fontSize: 18,
    color: 'green',
    marginVertical: 8,
  },
  desc: {
    fontSize: 14,
    color: '#555',
  },
});
