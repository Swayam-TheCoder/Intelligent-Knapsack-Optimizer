export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100 pt-28 pb-16">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-center mb-10 text-rose-400">
          About IntelliKnapsack
        </h1>

        {/* Intro Section */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">🎯 Objective</h2>
          <p className="text-gray-300 leading-relaxed">
            IntelliKnapsack aims to provide an intelligent platform for resource allocation 
            and profit maximization using Knapsack algorithms. The system supports 0/1 Dynamic Programming, 
            Fractional (Greedy) — visualized for better understanding.
          </p>
        </section>

        {/* Algorithms */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">⚙️ Algorithms & Techniques</h2>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li><b>0/1 Knapsack:</b> Bottom-up Dynamic Programming approach for exact optimization.</li>
            <li><b>Fractional Knapsack:</b> Greedy selection based on value/weight ratio.</li>
            {/* <li><b>Firebase Integration:</b> Real-time data storage and retrieval for item and user data.</li> */}
          </ul>
        </section>

        {/* Time Complexity */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">⏱️ Time Complexity</h2>
          <p className="text-gray-300">
            - 0/1 Knapsack (DP): <b>O(n × W)</b><br />
            - Fractional Knapsack (Greedy): <b>O(n log n)</b><br />
          </p>
        </section>

        
      </div>
    </div>
  );
}
