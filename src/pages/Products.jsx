import React from "react";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      value: 60000,
      image:
        "https://www.cnet.com/a/img/resize/9bb401cd904e9ae8ee3fce8827a4a341ad7e7c3d/hub/2015/04/07/b35f1174-696c-4d25-8a4f-fa16a2842338/macbook-air-gold-2015-16.jpg?auto=webp&fit=crop&height=1200&width=1200",
    },
    {
      id: 2,
      name: "Gaming Console",
      value: 35000,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgg56yfmOe9ZY6nA3nS87C9u2aEEALM5O8dQ&s",
    },
    {
      id: 3,
      name: "Headphones",
      value: 10000,
      image:
        "https://storage.googleapis.com/shy-pub/305289/SKU-1621_0-1730978221394.webp",
    },
    {
      id: 4,
      name: "Smartwatch",
      value: 5000,
      image:
        "https://gourban.in/cdn/shop/files/Pulse.jpg?v=1749553994&width=2048",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white pt-24 pb-10 px-6">
      <h1 className="text-3xl font-bold text-indigo-400 mb-6 text-center">
        🛍️ Available Products
      </h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
