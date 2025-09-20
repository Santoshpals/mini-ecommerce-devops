import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");

  // Fetch products from backend (updated port 5500)
  useEffect(() => {
    axios.get("http://localhost:5500/products").then((res) => {
      setProducts(res.data);
    });
  }, []);

  const handleCheckout = () => {
    axios.post("http://localhost:5500/checkout").then((res) => {
      setMessage(res.data.message);
    });
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🛒 Mini E-Commerce</h1>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} - ₹{p.price}
          </li>
        ))}
      </ul>
      <button
        onClick={handleCheckout}
        style={{ marginTop: "10px", padding: "10px", cursor: "pointer" }}
      >
        Checkout
      </button>
      {message && <p>{message}</p>}
    </div>
  );
}

export default App;
