import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-softWhite border-b border-warmSand/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-heading font-bold text-forestGreen">
              AARIVIO
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/search" 
              className="text-charcoal hover:text-forestGreen transition-colors duration-200 font-medium"
            >
              Find a Home
            </Link>
            <Link 
              to="/employers" 
              className="text-charcoal hover:text-forestGreen transition-colors duration-200 font-medium"
            >
              For Employers
            </Link>
            <Link 
              to="/login" 
              className="text-charcoal hover:text-forestGreen transition-colors duration-200 font-medium"
            >
              Login
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-charcoal hover:text-forestGreen transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-warmSand/50">
            <div className="flex flex-col space-y-4">
              <Link 
                to="/search" 
                className="text-charcoal hover:text-forestGreen transition-colors duration-200 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Find a Home
              </Link>
              <Link 
                to="/employers" 
                className="text-charcoal hover:text-forestGreen transition-colors duration-200 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                For Employers
              </Link>
              <Link 
                to="/login" 
                className="text-charcoal hover:text-forestGreen transition-colors duration-200 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
