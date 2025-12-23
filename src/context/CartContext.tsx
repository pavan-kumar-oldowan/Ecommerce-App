import React, { createContext, useContext, useState } from 'react';
import { Product } from '../types/product';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect } from 'react';

export interface CartItem extends Product {
  quantity: number;
}
interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  totalAmount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);


export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [items, setItems] = useState<CartItem[]>([]);
  
  useEffect(() => {
  AsyncStorage.setItem('CART_ITEMS', JSON.stringify(items));
}, [items]);

useEffect(() => {
  const loadCart = async () => {
    try {
      const data = await AsyncStorage.getItem('CART_ITEMS');
      if (data) {
        setItems(JSON.parse(data));
      }
    } catch (error) {
      console.error('Failed to load cart', error);
    }
  };

  loadCart();
}, []);


  const addToCart = (product: Product) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };
  const removeFromCart = (id: string) => {
  setItems((prev) => prev.filter((item) => item.id !== id));
};

const updateQuantity = (id: string, qty: number) => {
  setItems((prev) =>
    prev.map((item) =>
      item.id === id ? { ...item, quantity: Math.max(1, qty) } : item
    )
  );
};
 const totalAmount = items.reduce(
  (total, item) => total + item.price * item.quantity,
  0
);
 
  return (
    <CartContext.Provider
  value={{
    items,
    addToCart,
    removeFromCart,
    updateQuantity,
    totalAmount,
  }}
>


      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
