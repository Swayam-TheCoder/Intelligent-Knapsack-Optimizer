import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen(!open);

  return (
    <nav className="fixed w-full top-0 z-50 bg-white/10 backdrop-blur-md shadow-lg border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold bg-gradient-to-r from-rose-400 to-pink-500 bg-clip-text text-transparent"
        >
          IntelliKnapsack
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-gray-200 font-medium">
          <Link to="/" className="hover:text-rose-400 transition">Home</Link>
          <Link to="/products" className="hover:text-rose-400 transition">Products</Link>
          <Link to="/optimize" className="hover:text-rose-400 transition">Optimize</Link>
          <Link to="/about" className="hover:text-rose-400 transition">About</Link>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={toggleMenu} className="md:hidden text-gray-200">
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-gray-900/95 backdrop-blur-lg border-r border-white/10 p-6 transform transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold text-rose-400">IntelliKnapsack</h2>
          <button onClick={toggleMenu} className="text-gray-400">
            <X size={24} />
          </button>
        </div>

        <nav className="flex flex-col space-y-6 text-gray-300 font-medium">
          <Link onClick={toggleMenu} to="/" className="hover:text-rose-400 transition">Home</Link>
          <Link onClick={toggleMenu} to="/products" className="hover:text-rose-400 transition">Products</Link>
          <Link onClick={toggleMenu} to="/optimize" className="hover:text-rose-400 transition">Optimize</Link>
          <Link onClick={toggleMenu} to="/about" className="hover:text-rose-400 transition">About</Link>
        </nav>
      </div>
    </nav>
  );
}
