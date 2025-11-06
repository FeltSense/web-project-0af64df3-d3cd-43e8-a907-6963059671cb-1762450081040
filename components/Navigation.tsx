'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-slate-950 via-slate-950 to-transparent backdrop-blur-md border-b border-slate-800/50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex items-center justify-between h-16 md:h-20">
      {/* Logo */}
      <div className="flex-shrink-0 group cursor-pointer">
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 md:w-12 md:h-12">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 rounded-lg opacity-75 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">C</span>
            </div>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg md:text-xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-indigo-300 bg-clip-text text-transparent">
              Catalyst
            </h1>
            <p className="text-xs text-slate-400 -mt-1">Creative</p>
          </div>
        </div>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-1">
        <Link href="/" className="px-4 py-2 text-slate-300 hover:text-white font-medium transition-colors duration-200 relative group">
          Home
          <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
        </Link>
        
        <a href="#about" className="px-4 py-2 text-slate-300 hover:text-white font-medium transition-colors duration-200 relative group">
          About
          <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
        </a>
        
        <a href="#services" className="px-4 py-2 text-slate-300 hover:text-white font-medium transition-colors duration-200 relative group">
          Services
          <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
        </a>
      </div>

      {/* CTA Button + Mobile Menu Toggle */}
      <div className="flex items-center gap-3">
        <button className="hidden sm:inline-flex px-6 py-2.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105 text-sm">
          Get Started
        </button>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 rounded-lg hover:bg-slate-800/50 transition-colors duration-200 group"
          aria-label="Toggle menu"
        >
          <div className="w-6 h-5 flex flex-col justify-between">
            <span className="w-full h-0.5 bg-slate-300 group-hover:bg-cyan-400 transition-all duration-300 transform group-hover:translate-y-1.5 group-hover:rotate-45"></span>
            <span className="w-full h-0.5 bg-slate-300 group-hover:bg-cyan-400 transition-all duration-300 opacity-100 group-hover:opacity-0"></span>
            <span className="w-full h-0.5 bg-slate-300 group-hover:bg-cyan-400 transition-all duration-300 transform group-hover:-translate-y-1.5 group-hover:-rotate-45"></span>
          </div>
        </button>
      </div>
    </div>
  </div>

  {/* Mobile Menu - Managed by template state */}
  <div className="md:hidden border-t border-slate-800/50 bg-slate-950/95 backdrop-blur-md hidden" id="mobile-menu">
    <div className="px-4 py-4 space-y-2">
      <Link href="/" className="block px-4 py-3 text-slate-300 hover:text-cyan-400 font-medium rounded-lg hover:bg-slate-800/50 transition-all duration-200">
        Home
      </Link>
      <a href="#about" className="block px-4 py-3 text-slate-300 hover:text-cyan-400 font-medium rounded-lg hover:bg-slate-800/50 transition-all duration-200">
        About
      </a>
      <a href="#services" className="block px-4 py-3 text-slate-300 hover:text-cyan-400 font-medium rounded-lg hover:bg-slate-800/50 transition-all duration-200">
        Services
      </a>
      <button className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300">
        Get Started
      </button>
    </div>
  </div>
</nav>
  );
}