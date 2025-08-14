import React, { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import QuantityControl from "./QuantityControl";

const MAX_QUANTITY = 20;

const ProductCard = ({ product }) => {
  const [quantity, setQuantity] = useState(0);
  const { updateCart } = useCart();

  useEffect(() => {
    updateCart(product, quantity);
  }, [quantity, product, updateCart]);

  const handleAddClick = () => {
    setQuantity(1); 
  };

  return (
    <div className="product-container">
      <img src={product.image} alt={product.name} className="product-image" />
      <h3 className="product-name">{product.name}</h3>
      <div className="product-price">
        <span>₹{product.price}</span>
        <span className="mrp">₹{product.mrp}</span>
      </div>

      <div className="card-footer">
        {quantity === 0 ? (
          <button className="add-button" onClick={handleAddClick}>
            Add
          </button>
        ) : (
          <QuantityControl
            quantity={quantity}
            setQuantity={setQuantity}
            maxQuantity={MAX_QUANTITY}
          />
        )}
        {quantity >= MAX_QUANTITY && (
          <p className="error-message">
            Maximum 20 allowed per order. Please place another order if
            required.
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
