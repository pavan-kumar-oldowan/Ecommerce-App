import React, { createContext, useContext, useState } from 'react';
import { Product } from '../types/product';

export interface CartItem extends Product {
  quantity: number;
}
interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [items, setItems] = useState<CartItem[]>([]);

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

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQuantity }}>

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
