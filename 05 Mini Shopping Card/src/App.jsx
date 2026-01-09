import { useState } from "react";
import "./App.css";
function ShoppingCart() {
  // products with price and quantity
  const [products, setProducts] = useState([
    { id: 1, name: "Apple", price: 10, qty: 0 },
    { id: 2, name: "Banana", price: 5, qty: 0 },
    { id: 3, name: "Mango", price: 20, qty: 0 },
  ]);

  const addItem = (id) => {
    const updatedProducts = products.map((item) =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    );
    setProducts(updatedProducts);
  };

  const removeItem = (id) => {
    const updatedProducts = products.map((item) =>
      item.id === id && item.qty > 0 ? { ...item, qty: item.qty - 1 } : item
    );
    setProducts(updatedProducts);
  };

  // Total items
  const totalItems = products.reduce((sum, item) => sum + item.qty, 0);

  // Total price
  const totalPrice = products.reduce(
    (sum, item) => sum + item.qty * item.price,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Mini Shopping Cart</h2>

      {products.map((item) => (
        <div key={item.id} style={{ marginBottom: "10px" }}>
          <strong>{item.name}</strong> (₹{item.price}) <br />
          Quantity: {item.qty} <br />
          <button onClick={() => addItem(item.id)}>Add</button>
          <button onClick={() => removeItem(item.id)}>Remove</button>
        </div>
      ))}

      <hr />

      <h3>Total Items: {totalItems}</h3>
      <h3>Total Price: ₹{totalPrice}</h3>
    </div>
  );
}

export default ShoppingCart;
