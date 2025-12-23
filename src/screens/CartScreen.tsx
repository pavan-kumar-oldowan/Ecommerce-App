import React from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import CartItem from '../components/CartItem';
import { useCart } from '../context/CartContext';
import { Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
export default function CartScreen(): JSX.Element {
  const { items, removeFromCart, updateQuantity,totalAmount } = useCart();
  const navigation = useNavigation<any>();

  if (items.length === 0) {
    return (
      <View style={styles.center}>
        <Text>Your cart is empty</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CartItem
            item={item}
            onRemove={() => removeFromCart(item.id)}
            onIncrease={() =>
              updateQuantity(item.id, item.quantity + 1)
            }
            onDecrease={() =>
              updateQuantity(item.id, item.quantity - 1)
            }
          />
        )}
      />
      <Text style={styles.total}>
        Total Amount: ₹ {totalAmount}
      </Text>
     <Button
       title="Go to Checkout"
       onPress={() => navigation.navigate('Checkout')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  total: {
  fontSize: 18,
  fontWeight: '700',
  marginTop: 12,
  textAlign: 'right',
},

});
