import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { CartItem as Item } from '../context/CartContext';

interface Props {
  item: Item;
  onRemove: () => void;
  onIncrease: () => void;
  onDecrease: () => void;
}

export default function CartItem({
  item,
  onRemove,
  onIncrease,
  onDecrease,
}: Props): JSX.Element {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{item.title}</Text>
      <Text>₹ {item.price}</Text>

      <View style={styles.row}>
        <Button title="-" onPress={onDecrease} />
        <Text style={styles.qty}>{item.quantity}</Text>
        <Button title="+" onPress={onIncrease} />
      </View>

      <Button title="Remove" color="red" onPress={onRemove} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: '#fff',
    marginBottom: 10,
    borderRadius: 8,
  },
  title: {
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
  },
  qty: {
    marginHorizontal: 12,
  },
});
