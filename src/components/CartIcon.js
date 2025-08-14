import React from "react";
import { useCart } from "../context/CartContext";

const CartIcon = () => {
  const { totalItems } = useCart();

  return (
    <div className="cart-icon">
      <span>🛒</span>
      <span className="cart-count">{totalItems}</span>
    </div>
  );
};

export default CartIcon;
