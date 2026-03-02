import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  return (
    <header className="sticky top-0 z-50 bg-black border-b-2 border-cyan-500">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-2xl font-bold text-cyan-400 font-mono">VUKA</Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-white hover:text-cyan-400 transition-colors duration-300">Home</Link>
            <Link to="/skills" className="text-white hover:text-cyan-400 transition-colors duration-300">Skills</Link>
            <Link to="/alerts" className="text-white hover:text-cyan-400 transition-colors duration-300">Alerts</Link>
            <Link to="/dashboard" className="text-white hover:text-cyan-400 transition-colors duration-300">Dashboard</Link>
          </nav>
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Icon name={isMenuOpen ? 'X' : 'Menu'} />
          </button>
        </div>
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-cyan-500">
            <nav className="flex flex-col gap-4">
              <Link to="/" className="text-white hover:text-cyan-400 transition-colors duration-300">Home</Link>
              <Link to="/skills" className="text-white hover:text-cyan-400 transition-colors duration-300">Skills</Link>
              <Link to="/alerts" className="text-white hover:text-cyan-400 transition-colors duration-300">Alerts</Link>
              <Link to="/dashboard" className="text-white hover:text-cyan-400 transition-colors duration-300">Dashboard</Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}