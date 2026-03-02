import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const SkillCard = ({ skill, onSwipe, index }) => {
  const [isPressed, setIsPressed] = useState(false);
  
  const skillData = {
    'Electrical': { zulu: 'Ugesi', icon: 'Zap', color: 'border-yellow-400', bgColor: 'bg-yellow-900' },
    'Plumbing': { zulu: 'Amanzi', icon: 'Droplet', color: 'border-blue-400', bgColor: 'bg-blue-900' },
    'Cooking': { zulu: 'Ukwephekela', icon: 'ChefHat', color: 'border-orange-400', bgColor: 'bg-orange-900' },
    'Sewing': { zulu: 'Ukusivila', icon: 'Scissors', color: 'border-pink-400', bgColor: 'bg-pink-900' },
    'Carpentry': { zulu: 'Ukwakha', icon: 'Hammer', color: 'border-brown-400', bgColor: 'bg-amber-900' },
    'Teaching': { zulu: 'Ukufundisa', icon: 'BookOpen', color: 'border-green-400', bgColor: 'bg-green-900' }
  };
  
  const data = skillData[skill.category] || { zulu: skill.category, icon: 'Wrench', color: 'border-cyan-400', bgColor: 'bg-gray-900' };
  
  return (
    <div 
      className={`bg-gray-900 border-2 ${data.color} p-6 transform transition-all duration-300 ${
        isPressed ? 'scale-95' : 'hover:scale-105'
      } hover:shadow-lg hover:shadow-cyan-400/50`}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onTouchStart={() => setIsPressed(true)}
      onTouchEnd={() => setIsPressed(false)}
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`w-16 h-16 ${data.bgColor} flex items-center justify-center`}>
          <Icon name={data.icon} className="w-8 h-8" />
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 mb-1">
            <Icon name="Star" className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="text-sm font-bold">{skill.rating}</span>
          </div>
          <div className="bg-green-500 text-black px-2 py-1 text-xs font-bold">
            {skill.trustScore}%
          </div>
        </div>
      </div>
      
      <h3 className="font-bold text-lg mb-1">{skill.name}</h3>
      <p className="text-cyan-400 text-sm mb-2">{skill.category}</p>
      <p className="text-xs text-gray-400 mb-3">{skill.location} • {skill.distance}</p>
      
      <div className="mb-4">
        <p className="text-sm font-bold text-yellow-400 mb-2">WILL SWAP FOR:</p>
        <div className="flex flex-wrap gap-1">
          {skill.swapFor.map((item, idx) => (
            <span key={idx} className="bg-gray-800 text-xs px-2 py-1">
              {item}
            </span>
          ))}
        </div>
      </div>
      
      <div className="flex gap-2">
        <Link
          to={`/profile/${skill.id}`}
          className="flex-1 bg-cyan-400 hover:bg-cyan-500 text-black font-bold py-2 text-sm text-center transform hover:scale-105 active:scale-95 transition-all"
        >
          VIEW PROFILE
        </Link>
        <button className="flex-1 border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black font-bold py-2 text-sm transform hover:scale-105 active:scale-95 transition-all">
          REQUEST SWAP
        </button>
      </div>
    </div>
  );
};

const VoiceSearch = ({ onSearch }) => {
  const [isListening, setIsListening] = useState(false);
  
  const handleVoiceSearch = () => {
    setIsListening(!isListening);
    // TODO: connect API endpoint using src/config/api.js
    if (!isListening) {
      // Simulate voice recognition
      setTimeout(() => {
        setIsListening(false);
        onSearch('electrical');
      }, 3000);
    }
  };
  
  return (
    <button
      onClick={handleVoiceSearch}
      className={`p-4 border-2 transition-all transform hover:scale-105 ${
        isListening ? 'border-red-400 bg-red-900 animate-pulse' : 'border-cyan-400 hover:border-yellow-400'
      }`}
    >
      <Icon name={isListening ? 'Mic' : 'MicOff'} className="w-6 h-6" />
    </button>
  );
};

const SkillsMarketplace = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [location, setLocation] = useState('Current Location');
  const [useGPS, setUseGPS] = useState(true);
  
  const skills = [
    {
      id: 1,
      name: "Thabo Mbeki",
      category: "Electrical",
      rating: 4.9,
      trustScore: 92,
      location: "Soweto",
      distance: "2.5km",
      swapFor: ["Plumbing", "Cooking", "Teaching"]
    },
    {
      id: 2,
      name: "Grace Ndlovu",
      category: "Cooking",
      rating: 4.8,
      trustScore: 88,
      location: "Alexandra",
      distance: "5.1km",
      swapFor: ["Sewing", "Childcare", "Cleaning"]
    },
    {
      id: 3,
      name: "John Dube",
      category: "Plumbing",
      rating: 4.7,
      trustScore: 85,
      location: "Diepkloof",
      distance: "3.2km",
      swapFor: ["Electrical", "Carpentry", "Painting"]
    },
    {
      id: 4,
      name: "Sarah Molefe",
      category: "Sewing",
      rating: 5.0,
      trustScore: 96,
      location: "Orlando",
      distance: "1.8km",
      swapFor: ["Hair styling", "Nail art", "Cooking"]
    },
    {
      id: 5,
      name: "Mike Smith",
      category: "Carpentry",
      rating: 4.6,
      trustScore: 81,
      location: "Meadowlands",
      distance: "4.7km",
      swapFor: ["Electrical", "Welding", "Auto repair"]
    },
    {
      id: 6,
      name: "Linda Khumalo",
      category: "Teaching",
      rating: 4.9,
      trustScore: 94,
      location: "Protea Glen",
      distance: "6.3km",
      swapFor: ["Math tutoring", "Computer lessons", "Music"]
    }
  ];
  
  const categories = ['All', 'Electrical', 'Plumbing', 'Cooking', 'Sewing', 'Carpentry', 'Teaching'];
  
  const filteredSkills = skills.filter(skill => {
    const matchesSearch = skill.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         skill.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         skill.swapFor.some(item => item.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || skill.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  
  const handleLocationDetect = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation(`GPS: ${position.coords.latitude.toFixed(2)}, ${position.coords.longitude.toFixed(2)}`);
          setUseGPS(true);
        },
        (error) => {
          setLocation('Location access denied');
          setUseGPS(false);
        }
      );
    }
  };
  
  return (
    <div className="min-h-screen bg-black text-white font-mono">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">SKILLS MARKETPLACE</h1>
          <p className="text-xl text-cyan-400">BARTER • TRADE • EXCHANGE</p>
        </div>
        
        {/* Search Bar */}
        <div className="mb-8">
          <div className="flex gap-4 mb-4">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Search skills in Zulu, Xhosa or English..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-black border-2 border-cyan-400 text-white px-6 py-4 text-lg focus:outline-none focus:border-yellow-400"
              />
              <Icon name="Search" className="absolute right-4 top-5 text-gray-400" />
            </div>
            <VoiceSearch onSearch={setSearchTerm} />
          </div>
          
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 font-bold transition-all transform hover:scale-105 ${
                  selectedCategory === category
                    ? 'bg-cyan-400 text-black'
                    : 'border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          
          {/* Location Filter */}
          <div className="flex gap-4 items-center">
            <div className="flex-1 relative">
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter location manually..."
                className="w-full bg-black border-2 border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-cyan-400"
              />
              <Icon name="MapPin" className="absolute right-4 top-4 text-gray-400" />
            </div>
            <button
              onClick={handleLocationDetect}
              className={`px-6 py-3 font-bold transition-all transform hover:scale-105 ${
                useGPS ? 'bg-green-500 text-black' : 'border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black'
              }`}
            >
              <Icon name="Navigation" className="inline w-5 h-5 mr-2" />
              USE GPS
            </button>
          </div>
        </div>
        
        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredSkills.map((skill, index) => (
            <SkillCard key={skill.id} skill={skill} index={index} />
          ))}
        </div>
        
        {/* No Results */}
        {filteredSkills.length === 0 && (
          <div className="text-center py-16">
            <Icon name="SearchX" className="w-24 h-24 text-gray-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">NO SKILLS FOUND</h3>
            <p className="text-gray-400">Try searching with different keywords or browse all categories</p>
          </div>
        )}
        
        {/* Trending Skills */}
        <div className="bg-gray-900 border-2 border-yellow-400 p-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <Icon name="TrendingUp" className="text-yellow-400" />
            TRENDING SKILLS THIS WEEK
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { skill: 'Solar Installation', demand: '+45%', icon: 'Sun' },
              { skill: 'Mobile Repair', demand: '+32%', icon: 'Smartphone' },
              { skill: 'Childcare', demand: '+28%', icon: 'Baby' }
            ].map((trend, index) => (
              <div key={index} className="bg-black p-4 border border-gray-700 hover:border-yellow-400 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <Icon name={trend.icon} className="w-6 h-6 text-yellow-400" />
                  <span className="text-green-400 font-bold">{trend.demand}</span>
                </div>
                <h3 className="font-bold">{trend.skill}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsMarketplace;