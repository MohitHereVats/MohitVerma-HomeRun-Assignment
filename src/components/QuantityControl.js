import React from "react";

const QuantityControl = ({ quantity, setQuantity, maxQuantity }) => {
  const handleDecrement = () => setQuantity((q) => Math.max(0, q - 1));
  const handleIncrement = () =>
    setQuantity((q) => Math.min(maxQuantity, q + 1));
  const handleBulkDecrement = () => setQuantity((q) => Math.max(0, q - 5));
  const handleBulkIncrement = () =>
    setQuantity((q) => Math.min(maxQuantity, q + 5));

  const isMax = quantity >= maxQuantity;

  return (
    <div className="quantity-controls">
      <button onClick={handleBulkDecrement}>&lt;&lt;</button>
      <button onClick={handleDecrement}>-</button>
      <span className="quantity-display">{quantity}</span>
      <button onClick={handleIncrement} disabled={isMax}>
        +
      </button>
      <button onClick={handleBulkIncrement} disabled={isMax}>
        &gt;&gt;
      </button>
    </div>
  );
};

export default QuantityControl;
