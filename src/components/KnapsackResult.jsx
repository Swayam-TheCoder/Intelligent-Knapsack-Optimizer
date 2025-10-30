import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function KnapsackResult({ result }) {
  if (!result) return null;

  const data = result.items.map((item) => ({
    name: item.name,
    value: item.value,
    weight: item.weight,
  }));

  return (
    <div className="w-full max-w-3xl bg-gray-900/40 backdrop-blur-md mt-8 p-6 rounded-xl border border-gray-700 shadow-lg">
      <h2 className="text-2xl font-semibold text-indigo-400 mb-4">
        {result.method.toUpperCase()} Optimization Results
      </h2>

      <p className="text-gray-300 mb-2">
        💰 Total Profit:{" "}
        <span className="text-green-400 font-semibold">
          ₹{result.profit.toFixed(2)}
        </span>
      </p>
      <p className="text-gray-300 mb-6">
        ⚖️ Used Capacity: {result.usedCapacity}/{result.capacity}
      </p>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="value" fill="#60a5fa" name="Value" />
          <Bar dataKey="weight" fill="#f87171" name="Weight" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
