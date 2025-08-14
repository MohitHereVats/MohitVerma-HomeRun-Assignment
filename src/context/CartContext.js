import React, { createContext, useState, useContext } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const updateCart = (product, quantity) => {
    setCartItems((currentItems) => {
      const itemIndex = currentItems.findIndex(
        (item) => item.id === product.id
      );

      if (itemIndex > -1) {
        const newItems = [...currentItems];
        if (quantity > 0) {
          newItems[itemIndex].quantity = quantity;
          return newItems;
        } else {
          return newItems.filter((item) => item.id !== product.id);
        }
      } else if (quantity > 0) {
        return [...currentItems, { ...product, quantity }];
      }
      return currentItems;
    });
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const value = {
    cartItems,
    updateCart,
    totalItems,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
