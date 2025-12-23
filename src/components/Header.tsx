import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useCart } from '../context/CartContext';

export default function HeaderCartButton(): JSX.Element {
  const navigation = useNavigation<any>();
  const { totalItems } = useCart();

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => navigation.navigate('Cart')}
    >
      <Text style={styles.text}>🛒 {totalItems}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginRight: 16,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
});
