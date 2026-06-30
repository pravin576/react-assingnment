import { useState } from "react";

function ProductQuantity() {
  const price = 50000;

  const [quantity, setQuantity] = useState(1);

  const increase = () => {
    setQuantity(quantity + 1);
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="container">
      <h1>Assignment 2: Product Quantity Selector</h1>

      <h2>Product Name: Laptop</h2>
      <h2>Price: ₹{price}</h2>

      <br />

      <button onClick={decrease}>-</button>

      <span className="qty">{quantity}</span>

      <button onClick={increase}>+</button>

      <hr />

      <h2>Display</h2>

      <p><b>Product:</b> Laptop</p>

      <p><b>Price:</b> ₹{price}</p>

      <p><b>Quantity:</b> {quantity}</p>

      <p><b>Total Price:</b> ₹{price * quantity}</p>
    </div>
  );
}

export default ProductQuantity;