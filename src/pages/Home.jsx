import { Link } from "react-router-dom";
import { Brain, BarChart3, Package, Rocket } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white flex flex-col">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto px-6 pt-32 pb-20">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-rose-400 to-pink-500 bg-clip-text text-transparent">
            Intelligent Knapsack Optimizer
          </h1>
          <p className="text-gray-300 mb-6 text-lg leading-relaxed">
            Optimize your resources efficiently using AI-powered algorithms.
            Explore how smart computation can boost profit and reduce waste.
          </p>
          <Link
            to="/optimize"
            className="bg-rose-500 hover:bg-rose-600 px-6 py-3 rounded-xl font-semibold shadow-md transition-all"
          >
            Try Optimization →
          </Link>
        </div>

        <div className="flex-1 flex justify-center mt-10 md:mt-0"></div>
      </section>

      {/* Features Section */}
      <section className="bg-white/5 backdrop-blur-md border-t border-white/10 py-16">
        <h2 className="text-center text-3xl font-bold mb-10 text-rose-400">
          Why Choose IntelliKnapsack?
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
          <FeatureCard
            icon={<Brain size={36} className="text-rose-400" />}
            title="Smart Algorithms"
            desc="Implements Dynamic, Greedy, and Backtracking Knapsack algorithms to find the best solutions."
          />
          <FeatureCard
            icon={<BarChart3 size={36} className="text-rose-400" />}
            title="Real-Time Visualization"
            desc="Get instant graphical feedback on weight vs profit with intuitive charts."
          />
          <FeatureCard
            icon={<Rocket size={36} className="text-rose-400" />}
            title="Seamless Integration"
            desc="Connected with Firebase and FastAPI for smooth data flow and scalability."
          />
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 text-center">
        <h3 className="text-2xl font-semibold mb-4">
          Ready to Experience the Power of Optimization?
        </h3>
        <Link
          to="/products"
          className="bg-gradient-to-r from-rose-500 to-pink-600 px-8 py-3 rounded-xl text-lg font-semibold shadow-md hover:shadow-xl transition-all"
        >
          Explore Products
        </Link>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="p-6 bg-gray-900/70 rounded-2xl border border-white/10 hover:shadow-xl transition-all hover:-translate-y-1">
      <div className="flex items-center gap-3 mb-3">
        {icon}
        <h3 className="text-xl font-semibold">{title}</h3>
      </div>
      <p className="text-gray-400">{desc}</p>
    </div>
  );
}
