import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Footer() {
  return (
    <footer className="bg-black border-t-2 border-cyan-500 mt-24">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold text-cyan-400 font-mono mb-4">VUKA</h3>
            <p className="text-gray-300">Empowering communities through skill exchange</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300">Home</Link>
              <Link to="/skills" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300">Skills</Link>
              <Link to="/alerts" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300">Safety Alerts</Link>
            </nav>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Emergency</h4>
            <p className="text-gray-300 mb-2">USSD: *134*1234#</p>
            <p className="text-gray-300">Available 24/7</p>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 VUKA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}