import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {  
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center fixed w-full z-50 shadow-lg">
      <h1 className="text-2xl font-extrabold">
        <Link to="/" className="hover:text-cyan-400">
          🌍 AI Travel Assistant
        </Link>
      </h1>

      {/* Desktop Menu */}
      <div className="hidden md:flex space-x-8 text-lg font-medium">
        <Link to="/GetStarted" className="hover:text-cyan-400">
          Get Started
        </Link>
      </div>

      {/* Mobile Hamburger */}
      <div className="md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? (
            <X size={28} className="text-cyan-400" />
          ) : (
            <Menu size={28} className="text-cyan-400" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-gray-800 flex flex-col items-center py-6 space-y-6 text-lg">
          <Link to="/GetStarted" className="hover:text-cyan-400">
            Get Started
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
