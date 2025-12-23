import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { useCart } from '../context/CartContext';

export default function CheckoutScreen(): JSX.Element {
  const { items, totalAmount } = useCart();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Order Summary</Text>

      {items.map((item) => (
        <Text key={item.id}>
          {item.title} × {item.quantity}
        </Text>
      ))}

      <Text style={styles.total}>Total: ₹ {totalAmount}</Text>

      <Button title="Place Order" onPress={() => alert('Order placed!')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  total: {
    fontSize: 16,
    fontWeight: '600',
    marginVertical: 16,
  },
});
