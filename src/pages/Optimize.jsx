import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import KnapsackResult from "../components/KnapsackResult";

export default function Optimize() {
  const { cartItems, removeFromCart, clearCart } = useCart();
  const [capacity, setCapacity] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleOptimize = async (method) => {
    if (!capacity) return alert("Enter knapsack capacity!");
    if (cartItems.length === 0) return alert("Add items from Products page!");

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch(`https://knapsack-optimizer-2.onrender.com/api/optimize/${method}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          capacity: parseFloat(capacity),
          items: cartItems.map((item) => ({
            name: item.name,
            weight: item.weight,
            value: item.value,
          })),
        }),
      });

      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error("Backend error:", err);
      alert("Error connecting to backend!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white flex flex-col items-center pt-28 pb-10 px-4">
      <h1 className="text-3xl md:text-4xl font-bold text-indigo-400 mb-6 text-center">
        🧠 Intelligent Knapsack Optimizer
      </h1>

      {/* Capacity Input */}
      <div className="bg-gray-900/40 p-6 rounded-xl shadow-lg border border-gray-700 w-full max-w-lg mb-6">
        <label className="block text-sm font-medium mb-2">Enter Knapsack Capacity:</label>
        <input
          type="number"
          value={capacity}
          onChange={(e) => setCapacity(e.target.value)}
          placeholder="e.g. 50"
          className="w-full mb-4 p-2 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Cart Items */}
      {cartItems.length > 0 ? (
        <div className="w-full max-w-lg mt-2 bg-gray-900/40 p-4 rounded-xl border border-gray-700">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold text-indigo-300">🛒 Selected Items</h3>
            <button
              onClick={clearCart}
              className="text-sm text-rose-400 hover:text-rose-500"
            >
              Clear All
            </button>
          </div>
          <ul className="space-y-2">
            {cartItems.map((item) => (
              <li
                key={item.id}
                className="flex justify-between items-center bg-gray-800 rounded-lg px-3 py-2"
              >
                <span>
                  {item.name} — ⚖️ {item.weight} | 💰 {item.value}
                </span>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-rose-400 hover:text-rose-500"
                >
                  ❌
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="text-gray-500 mt-4 text-center">
          No items yet. Go to the Products page to add some!
        </p>
      )}

      {/* Optimize Buttons */}
      {cartItems.length > 0 && (
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          <button
            onClick={() => handleOptimize("dp")}
            className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-md text-white transition"
          >
            0/1 Knapsack
          </button>
          <button
            onClick={() => handleOptimize("fractional")}
            className="bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-md text-white transition"
          >
            Fractional
          </button>
          
        </div>
      )}

      {loading && <p className="mt-6 text-gray-400 animate-pulse">⏳ Optimizing...</p>}
      {result && (
        <div className="w-full max-w-4xl mt-8">
          <KnapsackResult result={result} />
        </div>
      )}
    </div>
  );
}
