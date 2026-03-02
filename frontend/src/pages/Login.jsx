import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-black border-b-2 border-cyan-500">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-cyan-500 font-bold text-xl md:text-2xl font-mono">
            VUKA
          </Link>
          <nav className="hidden md:flex space-x-6">
            <Link to="/" className="text-white hover:text-cyan-500 transition-colors duration-300 font-mono">Home</Link>
            <Link to="/skills" className="text-white hover:text-cyan-500 transition-colors duration-300 font-mono">Skills</Link>
            <Link to="/alerts" className="text-white hover:text-cyan-500 transition-colors duration-300 font-mono">Alerts</Link>
            <Link to="/ussd" className="text-white hover:text-cyan-500 transition-colors duration-300 font-mono">USSD</Link>
          </nav>
          <button className="md:hidden text-white">
            <Icon name="Menu" size={24} />
          </button>
        </div>
      </div>
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black border-t-2 border-cyan-500 mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-gray-400 font-mono">
          <p>&copy; 2024 VUKA. Emergency Alert Language Enabled.</p>
        </div>
      </div>
    </footer>
  );
};

const Login = () => {
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [language, setLanguage] = useState('en');
  const [useBiometric, setUseBiometric] = useState(false);
  const [showQR, setShowQR] = useState(false);

  const languages = {
    en: { name: 'English', flag: '🇿🇦' },
    zu: { name: 'Zulu', flag: '🇿🇦' },
    xh: { name: 'Xhosa', flag: '🇿🇦' },
    af: { name: 'Afrikaans', flag: '🇿🇦' }
  };

  const handlePhoneChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.startsWith('0')) {
      value = '+27' + value.slice(1);
    } else if (value.startsWith('27')) {
      value = '+' + value;
    } else if (value.length > 0 && !value.startsWith('+')) {
      value = '+27' + value;
    }
    setPhone(value);
  };

  const handlePinChange = (digit) => {
    if (pin.length < 4) {
      setPin(pin + digit);
    }
  };

  const clearPin = () => {
    setPin('');
  };

  const handleForgotPin = () => {
    window.open('tel:*134*1234*2#', '_self');
  };

  const handleBiometric = () => {
    setUseBiometric(true);
    // TODO: connect API endpoint using src/config/api.js
  };

  const handleLogin = () => {
    // TODO: connect API endpoint using src/config/api.js
    console.log('Login attempt:', { phone, pin, language });
  };

  return (
    <div className="min-h-screen bg-black text-white font-mono">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-cyan-500 mb-2">LOGIN</h1>
            <p className="text-gray-400">Access your VUKA account</p>
          </div>

          <div className="bg-gray-900 border-2 border-cyan-500 p-6 md:p-8">
            {/* Language Selector */}
            <div className="mb-6">
              <label className="block text-cyan-500 mb-2">Language / Ulimi</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-black border-2 border-cyan-500 text-white px-4 py-3 focus:outline-none focus:border-pink-500 transition-colors duration-300"
              >
                {Object.entries(languages).map(([code, lang]) => (
                  <option key={code} value={code}>
                    {lang.flag} {lang.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Phone Number Input */}
            <div className="mb-6">
              <label className="block text-cyan-500 mb-2">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={handlePhoneChange}
                placeholder="+27 82 123 4567"
                className="w-full bg-black border-2 border-cyan-500 text-white px-4 py-3 text-lg focus:outline-none focus:border-pink-500 transition-colors duration-300"
              />
            </div>

            {/* PIN Entry */}
            <div className="mb-6">
              <label className="block text-cyan-500 mb-2">USSD PIN</label>
              <div className="flex justify-center space-x-2 mb-4">
                {[0, 1, 2, 3].map((index) => (
                  <div
                    key={index}
                    className="w-12 h-12 border-2 border-cyan-500 flex items-center justify-center text-xl"
                  >
                    {pin[index] ? (showPin ? pin[index] : '●') : ''}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, '*', 0, '#'].map((digit) => (
                  <button
                    key={digit}
                    onClick={() => typeof digit === 'number' && handlePinChange(digit)}
                    className="bg-black border-2 border-cyan-500 text-white py-3 text-lg hover:bg-cyan-500 hover:text-black active:bg-pink-500 active:text-white transition-all duration-300"
                  >
                    {digit}
                  </button>
                ))}
              </div>
              <div className="flex justify-center space-x-4 mt-4">
                <button
                  onClick={clearPin}
                  className="text-cyan-500 hover:text-pink-500 transition-colors duration-300"
                >
                  Clear
                </button>
                <button
                  onClick={() => setShowPin(!showPin)}
                  className="text-cyan-500 hover:text-pink-500 transition-colors duration-300"
                >
                  {showPin ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {/* Biometric Login */}
            <div className="mb-6">
              <button
                onClick={handleBiometric}
                className="w-full bg-black border-2 border-pink-500 text-pink-500 py-3 flex items-center justify-center space-x-2 hover:bg-pink-500 hover:text-black active:bg-cyan-500 active:text-white transition-all duration-300"
              >
                <Icon name="Fingerprint" size={20} />
                <span>Login with Fingerprint</span>
              </button>
            </div>

            {/* Login Button */}
            <button
              onClick={handleLogin}
              disabled={phone.length < 12 || pin.length !== 4}
              className="w-full bg-cyan-500 text-black py-4 text-lg font-bold hover:bg-pink-500 hover:text-white active:bg-white active:text-black disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed transition-all duration-300"
            >
              LOGIN
            </button>

            {/* Forgot PIN */}
            <div className="mt-4 text-center">
              <button
                onClick={handleForgotPin}
                className="text-cyan-500 hover:text-pink-500 transition-colors duration-300"
              >
                Forgot PIN? Dial *134*1234*2#
              </button>
            </div>

            {/* USSD Alternative */}
            <div className="mt-6 pt-6 border-t-2 border-gray-700">
              <button
                onClick={() => setShowQR(!showQR)}
                className="w-full bg-black border-2 border-gray-600 text-gray-400 py-3 flex items-center justify-center space-x-2 hover:border-cyan-500 hover:text-cyan-500 transition-all duration-300"
              >
                <Icon name="Qrcode" size={20} />
                <span>USSD Alternative Login</span>
              </button>
              {showQR && (
                <div className="mt-4 p-4 bg-black border-2 border-cyan-500">
                  <div className="text-center">
                    <div className="bg-white p-4 inline-block">
                      <div className="grid grid-cols-8 gap-px w-48 h-48">
                        {Array.from({ length: 256 }).map((_, i) => (
                          <div
                            key={i}
                            className={`w-1 h-1 ${Math.random() > 0.5 ? 'bg-black' : 'bg-white'}`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-cyan-500 mt-2 text-sm">Scan to login via USSD</p>
                  </div>
                </div>
              )}
            </div>

            {/* Register Link */}
            <div className="mt-6 text-center">
              <p className="text-gray-400">
                Don't have an account?{' '}
                <Link
                  to="/register"
                  className="text-cyan-500 hover:text-pink-500 transition-colors duration-300"
                >
                  Register here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Login;