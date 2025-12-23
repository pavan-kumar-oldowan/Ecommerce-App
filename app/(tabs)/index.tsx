import React from 'react';
import AppNavigator from '../../src/navigation/AppNavigator';
import { CartProvider } from '../../src/context/CartContext';

export default function App(): JSX.Element {
  return (
    <CartProvider>
      <AppNavigator/>
    </CartProvider>
  );
}
