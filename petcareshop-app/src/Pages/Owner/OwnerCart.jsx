import React, { useEffect, useState } from 'react';
import axios from 'axios';

function OwnerCart() {
  const ownerId = localStorage.getItem('userId');
  const [cart, setCart] = useState([]);

  const fetchCart = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/api/cart/${ownerId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setCart(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const removeItem = async (productId) => {
    try {
      await axios.delete(`http://localhost:8080/api/cart/${ownerId}/product/${productId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">My Cart</h2>
      <ul className="space-y-2">
        {cart.map(item => (
          <li key={item.productId} className="p-2 bg-white rounded shadow flex justify-between items-center">
            <span>{item.productName} - ${item.price}</span>
            <button onClick={() => removeItem(item.productId)} className="btn btn-danger">Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default OwnerCart;
