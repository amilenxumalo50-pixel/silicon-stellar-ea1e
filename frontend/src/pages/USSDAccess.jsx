import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-black border-b-2 border-[#00FFFF] backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-[#00FFFF] font-mono tracking-wider">
            VUKA
          </Link>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-[#00FFFF] hover:text-[#FF00FF] transition-colors duration-300 md:hidden"
          >
            <Icon name={isMenuOpen ? 'X' : 'Menu'} size={24} />
          </button>
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-white hover:text-[#00FFFF] transition-colors duration-300 font-mono">
              Home
            </Link>
            <Link to="/skills" className="text-white hover:text-[#00FFFF] transition-colors duration-300 font-mono">
              Skills
            </Link>
            <Link to="/alerts" className="text-white hover:text-[#00FFFF] transition-colors duration-300 font-mono">
              Alerts
            </Link>
            <Link to="/register" className="text-white hover:text-[#00FFFF] transition-colors duration-300 font-mono">
              Register
            </Link>
          </nav>
        </div>
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-[#00FFFF]">
            <nav className="flex flex-col space-y-4 pt-4">
              <Link to="/" className="text-white hover:text-[#00FFFF] transition-colors duration-300 font-mono">
                Home
              </Link>
              <Link to="/skills" className="text-white hover:text-[#00FFFF] transition-colors duration-300 font-mono">
                Skills
              </Link>
              <Link to="/alerts" className="text-white hover:text-[#00FFFF] transition-colors duration-300 font-mono">
                Alerts
              </Link>
              <Link to="/register" className="text-white hover:text-[#00FFFF] transition-colors duration-300 font-mono">
                Register
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black border-t-2 border-[#00FFFF] mt-24">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold text-[#00FFFF] font-mono mb-4">VUKA</h3>
            <p className="text-gray-300 font-mono text-sm">
              Empowering communities through skill exchange and safety networks.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-bold text-[#00FFFF] font-mono mb-4">Quick Links</h4>
            <nav className="space-y-2">
              <Link to="/" className="block text-gray-300 hover:text-[#00FFFF] transition-colors duration-300 font-mono text-sm">
                Home
              </Link>
              <Link to="/skills" className="block text-gray-300 hover:text-[#00FFFF] transition-colors duration-300 font-mono text-sm">
                Skills Marketplace
              </Link>
              <Link to="/alerts" className="block text-gray-300 hover:text-[#00FFFF] transition-colors duration-300 font-mono text-sm">
                Safety Alerts
              </Link>
            </nav>
          </div>
          <div>
            <h4 className="text-lg font-bold text-[#00FFFF] font-mono mb-4">USSD Access</h4>
            <p className="text-gray-300 font-mono text-sm mb-2">Dial: *134*1234#</p>
            <p className="text-gray-400 font-mono text-xs">Available 24/7 offline</p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-400 font-mono text-xs">
            © 2024 VUKA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

const USSDMenuTree = () => {
  const menuStructure = [
    {
      code: '*134*1234#',
      title: 'Main Menu',
      options: [
        { number: '1', text: 'Find Workers', subMenu: 'find-workers' },
        { number: '2', text: 'Post Skill', subMenu: 'post-skill' },
        { number: '3', text: 'Safety Alerts', subMenu: 'safety-alerts' },
        { number: '4', text: 'My Profile', subMenu: 'my-profile' },
        { number: '5', text: 'Help & Support', subMenu: 'help' }
      ]
    },
    {
      code: '*134*1234*1#',
      title: 'Find Workers',
      options: [
        { number: '1', text: 'By Category' },
        { number: '2', text: 'By Location' },
        { number: '3', text: 'Top Rated' },
        { number: '0', text: 'Back to Main' }
      ]
    },
    {
      code: '*134*1234*3#',
      title: 'Safety Alerts',
      options: [
        { number: '1', text: 'Report Incident' },
        { number: '2', text: 'View Alerts' },
        { number: '3', text: 'Subscribe to Alerts' },
        { number: '0', text: 'Back to Main' }
      ]
    }
  ];

  return (
    <div className="space-y-8">
      {menuStructure.map((menu, index) => (
        <div key={index} className="bg-gray-900 border-2 border-[#00FFFF] p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-[#00FFFF] text-black px-3 py-1 font-mono font-bold">
              {menu.code}
            </div>
            <h3 className="text-xl font-bold text-white font-mono">{menu.title}</h3>
          </div>
          <div className="space-y-3">
            {menu.options.map((option, optIndex) => (
              <div key={optIndex} className="flex items-center gap-4 p-3 bg-black border border-gray-700 hover:border-[#00FFFF] transition-colors duration-300">
                <div className="bg-[#FF00FF] text-white w-8 h-8 flex items-center justify-center font-mono font-bold">
                  {option.number}
                </div>
                <span className="text-white font-mono">{option.text}</span>
                {option.subMenu && (
                  <Icon name="ArrowRight" size={16} className="text-[#00FFFF] ml-auto" />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

const ServiceCard = ({ service, icon }) => {
  return (
    <div className="bg-gray-900 border-2 border-[#00FFFF] p-6 hover:border-[#FF00FF] transition-all duration-300">
      <div className="flex items-center gap-4 mb-4">
        <div className="bg-[#00FFFF] text-black p-3">
          <Icon name={icon} size={24} />
        </div>
        <h3 className="text-xl font-bold text-white font-mono">{service.name}</h3>
      </div>
      <p className="text-gray-300 font-mono text-sm mb-4">{service.description}</p>
      <div className="bg-black border border-[#00FFFF] p-3">
        <p className="text-[#00FFFF] font-mono text-sm">USSD Code:</p>
        <p className="text-white font-mono font-bold">{service.code}</p>
      </div>
    </div>
  );
};

const NetworkChecker = () => {
  const [selectedNetwork, setSelectedNetwork] = useState('');
  const [isCompatible, setIsCompatible] = useState(null);

  const networks = [
    { name: 'MTN', compatible: true, color: '#FFCC00' },
    { name: 'Vodacom', compatible: true, color: '#E60000' },
    { name: 'Cell C', compatible: true, color: '#0066CC' },
    { name: 'Telkom', compatible: false, color: '#FF6600' }
  ];

  const checkCompatibility = (network) => {
    setSelectedNetwork(network);
    const net = networks.find(n => n.name === network);
    setIsCompatible(net.compatible);
  };

  return (
    <div className="bg-gray-900 border-2 border-[#00FFFF] p-6">
      <h3 className="text-xl font-bold text-white font-mono mb-4">Network Compatibility</h3>
      <p className="text-gray-300 font-mono text-sm mb-4">
        Select your network provider to check USSD compatibility
      </p>
      <div className="grid grid-cols-2 gap-4 mb-4">
        {networks.map((network) => (
          <button
            key={network.name}
            onClick={() => checkCompatibility(network.name)}
            className={`p-4 border-2 transition-all duration-300 ${
              selectedNetwork === network.name
                ? 'border-[#00FFFF] bg-[#00FFFF] bg-opacity-20'
                : 'border-gray-600 hover:border-[#00FFFF]'
            }`}
          >
            <div
              className="w-8 h-8 rounded-full mx-auto mb-2"
              style={{ backgroundColor: network.color }}
            ></div>
            <p className="text-white font-mono text-sm">{network.name}</p>
          </button>
        ))}
      </div>
      {isCompatible !== null && (
        <div className={`p-4 border ${isCompatible ? 'border-green-500 bg-green-900 bg-opacity-20' : 'border-red-500 bg-red-900 bg-opacity-20'}`}>
          <div className="flex items-center gap-2">
            <Icon
              name={isCompatible ? 'CheckCircle' : 'XCircle'}
              className={isCompatible ? 'text-green-400' : 'text-red-400'}
            />
            <p className={`font-mono ${isCompatible ? 'text-green-400' : 'text-red-400'}`}>
              {selectedNetwork} is {isCompatible ? 'compatible' : 'not compatible'} with VUKA USSD services
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-gray-900 border-2 border-[#00FFFF] mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 text-left flex items-center justify-between hover:bg-[#00FFFF] hover:bg-opacity-10 transition-colors duration-300"
      >
        <h3 className="text-white font-mono font-bold">{question}</h3>
        <Icon
          name={isOpen ? 'ChevronUp' : 'ChevronDown'}
          className="text-[#00FFFF]"
        />
      </button>
      {isOpen && (
        <div className="px-6 pb-6 border-t border-[#00FFFF]">
          <p className="text-gray-300 font-mono text-sm pt-4">{answer}</p>
        </div>
      )}
    </div>
  );
};

export default function USSDAccess() {
  const services = [
    {
      name: 'Find Workers',
      description: 'Browse and connect with skilled workers in your area',
      code: '*134*1234*1#',
      icon: 'Users'
    },
    {
      name: 'Post Skill',
      description: 'Register your skills and offer services to the community',
      code: '*134*1234*2#',
      icon: 'PlusCircle'
    },
    {
      name: 'Safety Alerts',
      description: 'Report incidents and receive community safety updates',
      code: '*134*1234*3#',
      icon: 'AlertTriangle'
    },
    {
      name: 'My Profile',
      description: 'Manage your account and view your activity',
      code: '*134*1234*4#',
      icon: 'User'
    },
    {
      name: 'Help & Support',
      description: 'Get assistance and answers to your questions',
      code: '*134*1234*5#',
      icon: 'HelpCircle'
    },
    {
      name: 'Emergency',
      description: 'Quick access to emergency contacts and services',
      code: '*134*1234*911#',
      icon: 'PhoneCall'
    }
  ];

  const faqs = [
    {
      question: 'Are there any data charges for using USSD?',
      answer: 'USSD uses your network\'s standard rates, typically R0.20 per session. No internet data is required.'
    },
    {
      question: 'Do I need internet access to use USSD?',
      answer: 'No, USSD works completely offline. You only need cellular network signal.'
    },
    {
      question: 'Which phones support USSD?',
      answer: 'All GSM phones support USSD, from basic feature phones to smartphones.'
    },
    {
      question: 'What if my network doesn\'t support USSD?',
      answer: 'Contact your network provider or use our web platform at vuka.app for online access.'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white font-mono">
      <Header />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-[#00FFFF] mb-6">
              USSD Access
            </h1>
            <p className="text-xl text-gray-300 font-mono mb-8">
              Access VUKA services offline with simple USSD codes
            </p>
            <div className="bg-black border-4 border-[#00FFFF] p-8 inline-block">
              <p className="text-[#00FFFF] font-mono text-lg mb-2">Main USSD Code:</p>
              <p className="text-4xl md:text-6xl font-bold text-white font-mono tracking-wider">
                *134*1234#
              </p>
            </div>
          </div>

          {/* USSD Menu Tree */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[#00FFFF] mb-8">USSD Menu Navigation</h2>
            <USSDMenuTree />
          </section>

          {/* Available Services */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[#00FFFF] mb-8">Available Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, index) => (
                <ServiceCard key={index} service={service} icon={service.icon} />
              ))}
            </div>
          </section>

          {/* How to Use */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[#00FFFF] mb-8">How to Use USSD</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gray-900 border-2 border-[#00FFFF] p-6">
                <div className="bg-[#00FFFF] text-black w-12 h-12 flex items-center justify-center font-mono font-bold text-xl mb-4">
                  1
                </div>
                <h3 className="text-xl font-bold text-white font-mono mb-4">Dial the Code</h3>
                <p className="text-gray-300 font-mono text-sm">
                  Open your phone\'s dialer and enter *134*1234# then press call
                </p>
              </div>
              <div className="bg-gray-900 border-2 border-[#00FFFF] p-6">
                <div className="bg-[#00FFFF] text-black w-12 h-12 flex items-center justify-center font-mono font-bold text-xl mb-4">
                  2
                </div>
                <h3 className="text-xl font-bold text-white font-mono mb-4">Navigate Menu</h3>
                <p className="text-gray-300 font-mono text-sm">
                  Follow the on-screen prompts by entering the number for your desired service
                </p>
              </div>
              <div className="bg-gray-900 border-2 border-[#00FFFF] p-6">
                <div className="bg-[#00FFFF] text-black w-12 h-12 flex items-center justify-center font-mono font-bold text-xl mb-4">
                  3
                </div>
                <h3 className="text-xl font-bold text-white font-mono mb-4">Complete Action</h3>
                <p className="text-gray-300 font-mono text-sm">
                  Finish your task and receive confirmation via SMS or on-screen message
                </p>
              </div>
            </div>
          </section>

          {/* Network Compatibility */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[#00FFFF] mb-8">Network Compatibility</h2>
            <NetworkChecker />
          </section>

          {/* Offline Features */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[#00FFFF] mb-8">Offline Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gray-900 border-2 border-[#00FFFF] p-6">
                <div className="flex items-center gap-4 mb-4">
                  <Icon name="Airplay" size={32} className="text-[#00FFFF]" />
                  <h3 className="text-xl font-bold text-white font-mono">No Internet Required</h3>
                </div>
                <p className="text-gray-300 font-mono text-sm">
                  Access all USSD features without data or WiFi connection
                </p>
              </div>
              <div className="bg-gray-900 border-2 border-[#00FFFF] p-6">
                <div className="flex items-center gap-4 mb-4">
                  <Icon name="Clock" size={32} className="text-[#00FFFF]" />
                  <h3 className="text-xl font-bold text-white font-mono">24/7 Availability</h3>
                </div>
                <p className="text-gray-300 font-mono text-sm">
                  Services available round the clock, even during network outages
                </p>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[#00FFFF] mb-8">Frequently Asked Questions</h2>
            <div>
              {faqs.map((faq, index) => (
                <FAQItem key={index} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </section>

          {/* Call to Action */}
          <section className="text-center bg-gray-900 border-2 border-[#00FFFF] p-12">
            <h2 className="text-3xl font-bold text-[#00FFFF] mb-4">Ready to Start?</h2>
            <p className="text-gray-300 font-mono mb-8">
              Dial *134*1234# now and experience the power of offline community connectivity
            </p>
            <div className="bg-black border-4 border-[#00FFFF] p-6 inline-block">
              <p className="text-2xl font-bold text-white font-mono tracking-wider">
                *134*1234#
              </p>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}