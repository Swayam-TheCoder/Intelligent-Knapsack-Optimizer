import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 via-gray-950 to-black text-gray-400 border-t border-white/10 py-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        {/* Section 1: About */}
        <div>
          <h3 className="text-rose-400 text-lg font-semibold mb-3">IntelliKnapsack</h3>
          <p className="text-sm">
            Intelligent resource optimization using advanced algorithms like 0/1 DP,
            Fractional — integrated with FastAPI.
          </p>
        </div>

        {/* Section 2: Quick Links */}
        <div>
          <h3 className="text-rose-400 text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-rose-400">Home</a></li>
            <li><a href="/products" className="hover:text-rose-400">Products</a></li>
            <li><a href="/optimize" className="hover:text-rose-400">Optimize</a></li>
            <li><a href="/about" className="hover:text-rose-400">About</a></li>
          </ul>
        </div>

        {/* Section 3: Social */}
        <div>
          <h3 className="text-rose-400 text-lg font-semibold mb-3">Connect</h3>
          <div className="flex justify-center md:justify-start gap-5">
            <a href="#" className="hover:text-rose-400"><Github size={22} /></a>
            <a href="#" className="hover:text-rose-400"><Linkedin size={22} /></a>
            <a href="#" className="hover:text-rose-400"><Mail size={22} /></a>
          </div>
        </div>
      </div>

      <div className="text-center text-gray-500 text-sm mt-8 border-t border-white/10 pt-4">
        © {new Date().getFullYear()} IntelliKnapsack — All Rights Reserved.
      </div>
    </footer>
  );
}
