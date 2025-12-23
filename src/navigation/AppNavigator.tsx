import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProductListScreen from '../../src/screens/ProductListScreen';
import ProductDetailScreen from '../../src/screens/ProductDetailScreen';
import CartScreen from '../screens/CartScreen';
import { Product } from '../../src/types/product';
import CheckoutScreen from '../screens/CheckoutScreen';
export type RootStackParamList = {
  ProductList: undefined;
  ProductDetail: { product: Product };
  Cart: undefined;
 Checkout: undefined;

};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator(): JSX.Element {
  return (
  
      <Stack.Navigator>
        <Stack.Screen
          name="ProductList"
          component={ProductListScreen}
          options={{ title: 'Products' }}
        />
        <Stack.Screen
          name="ProductDetail"
          component={ProductDetailScreen}
          options={{ title: 'Product Details' }}
        />
        <Stack.Screen name="Cart" component={CartScreen} options={{title:"cart"}} />
        <Stack.Screen name="Checkout" component={CheckoutScreen} />

      </Stack.Navigator>
   
  );
}
