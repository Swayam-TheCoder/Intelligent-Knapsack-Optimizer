import React from "react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-gray-900/60 border border-gray-700 rounded-xl p-4 shadow-lg flex flex-col justify-between">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-contain rounded-lg mb-3"
      />
      <h3 className="text-lg font-semibold text-white">{product.name}</h3>
      <p className="text-gray-400">💰 {product.value}</p>
      <button
        onClick={() => addToCart(product)}
        className="mt-3 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg"
      >
        ➕ Add to Optimizer
      </button>
    </div>
  );
}
