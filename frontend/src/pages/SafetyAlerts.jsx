import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const SafetyAlerts = () => {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      title: "Power outage in Zone 3",
      description: "Electricity down for 3 hours, technicians on site",
      severity: "medium",
      location: "Soweto, Orlando West",
      time: "2 min ago",
      status: "active",
      coordinates: { lat: -26.2341, lng: 27.9257 },
      zone: "red"
    },
    {
      id: 2,
      title: "Road closure Main Rd",
      description: "Construction work, use alternative route via Diepkloof",
      severity: "low",
      location: "Alexandra",
      time: "15 min ago",
      status: "active",
      coordinates: { lat: -26.1034, lng: 28.1013 },
      zone: "yellow"
    },
    {
      id: 3,
      title: "Water disruption",
      description: "Burst pipe being repaired, expect 2 hour delay",
      severity: "high",
      location: "Diepkloof",
      time: "1 hour ago",
      status: "active",
      coordinates: { lat: -26.2567, lng: 27.9557 },
      zone: "red"
    }
  ]);

  const [currentTip, setCurrentTip] = useState(0);
  const [showReportForm, setShowReportForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    severity: 'medium',
    location: '',
    hasEvidence: false
  });

  const safetyTips = [
    "Always verify worker profiles before hiring",
    "Meet in public places for first exchanges",
    "Use USSD codes for secure transactions",
    "Report suspicious activity immediately",
    "Keep emergency contacts updated",
    "Share your location with trusted contacts"
  ];

  const emergencyContacts = [
    { name: "Police", number: "10111", icon: "PhoneCall" },
    { name: "Ambulance", number: "10177", icon: "Ambulance" },
    { name: "Fire", number: "10111", icon: "Flame" },
    { name: "Community Watch", number: "0800 111 333", icon: "Users" }
  ];

  useEffect(() => {
    const tipInterval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % safetyTips.length);
    }, 5000);

    return () => clearInterval(tipInterval);
  }, []);

  const handleSubmitReport = (e) => {
    e.preventDefault();
    // TODO: connect API endpoint using src/config/api.js
    const newAlert = {
      id: alerts.length + 1,
      title: formData.title,
      description: formData.description,
      severity: formData.severity,
      location: formData.location,
      time: "Just now",
      status: "active",
      coordinates: { lat: -26.2041, lng: 28.0473 },
      zone: formData.severity === 'high' ? 'red' : formData.severity === 'medium' ? 'yellow' : 'green'
    };
    setAlerts([newAlert, ...alerts]);
    setShowReportForm(false);
    setFormData({ title: '', description: '', severity: 'medium', location: '', hasEvidence: false });
  };

  const handleCall = (number) => {
    window.open(`tel:${number.replace(/\s/g, '')}`);
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'border-red-400 bg-red-900';
      case 'medium': return 'border-yellow-400 bg-yellow-900';
      case 'low': return 'border-green-400 bg-green-900';
      default: return 'border-gray-400 bg-gray-900';
    }
  };

  const getZoneColor = (zone) => {
    switch (zone) {
      case 'red': return 'bg-red-500';
      case 'yellow': return 'bg-yellow-500';
      case 'green': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-mono">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">SAFETY ALERTS</h1>
          <p className="text-xl text-cyan-400">REAL-TIME COMMUNITY UPDATES</p>
        </div>

        {/* USSD Subscription Banner */}
        <div className="bg-yellow-400 text-black p-6 mb-8 text-center">
          <h2 className="text-2xl font-bold mb-2">GET ALERTS VIA USSD</h2>
          <p className="text-3xl font-bold mb-2">*134*1234*1#</p>
          <p className="text-sm">Dial now to subscribe • R1 per alert</p>
        </div>

        {/* Alert Submission Form */}
        <div className="bg-gray-900 border-2 border-cyan-400 p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
            <Icon name="AlertTriangle" className="text-yellow-400" />
            REPORT INCIDENT
          </h2>
          
          {!showReportForm ? (
            <button
              onClick={() => setShowReportForm(true)}
              className="w-full bg-red-500 hover:bg-red-600 text-black font-bold py-4 text-lg transform hover:scale-105 active:scale-95 transition-all"
            >
              <Icon name="Plus" className="inline w-6 h-6 mr-2" />
              SUBMIT NEW ALERT
            </button>
          ) : (
            <form onSubmit={handleSubmitReport} className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-2">ALERT TITLE</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="What's happening?"
                  className="w-full bg-black border-2 border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-cyan-400"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold mb-2">DESCRIPTION</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Provide more details..."
                  rows="3"
                  className="w-full bg-black border-2 border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-cyan-400"
                  required
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-2">SEVERITY</label>
                  <select
                    value={formData.severity}
                    onChange={(e) => setFormData({...formData, severity: e.target.value})}
                    className="w-full bg-black border-2 border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-cyan-400"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-bold mb-2">LOCATION</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    placeholder="Area/Township"
                    className="w-full bg-black border-2 border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-cyan-400"
                    required
                  />
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="evidence"
                  checked={formData.hasEvidence}
                  onChange={(e) => setFormData({...formData, hasEvidence: e.target.checked})}
                  className="w-4 h-4"
                />
                <label htmlFor="evidence" className="text-sm">I have photo/video evidence</label>
              </div>
              
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setShowReportForm(false)}
                  className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 transform hover:scale-105 active:scale-95 transition-all"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-red-500 hover:bg-red-600 text-black font-bold py-3 transform hover:scale-105 active:scale-95 transition-all"
                >
                  SUBMIT ALERT
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Active Alerts Map */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <Icon name="Map" className="text-cyan-400" />
            ACTIVE ALERTS MAP
          </h2>
          
          <div className="bg-gray-900 border-2 border-gray-700 p-4 h-96 relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=1200&h=800&fit=crop&auto=format"
              alt="Map background"
              className="w-full h-full object-cover opacity-20"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/1200x800/1a1a2e/eaeaea?text=Map+View';
              }}
            />
            
            {/* Simulated alert zones */}
            {alerts.map((alert, index) => (
              <div
                key={alert.id}
                className={`absolute w-16 h-16 ${getZoneColor(alert.zone)} rounded-full opacity-60 animate-pulse`}
                style={{
                  top: `${20 + index * 30}%`,
                  left: `${15 + index * 25}%`,
                  animationDelay: `${index * 0.5}s`
                }}
              >
                <div className="w-full h-full flex items-center justify-center">
                  <Icon name="AlertTriangle" className="w-8 h-8 text-white" />
                </div>
              </div>
            ))}
            
            <div className="absolute bottom-4 left-4 bg-black bg-opacity-80 p-4">
              <p className="text-sm font-bold mb-2">LEGEND:</p>
              <div className="flex gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-500 rounded-full" />
                  <span>High Risk</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-yellow-500 rounded-full" />
                  <span>Medium Risk</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-500 rounded-full" />
                  <span>Low Risk</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Active Alerts List */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6">CURRENT ALERTS</h2>
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div key={alert.id} className={`border-2 p-6 ${getSeverityColor(alert.severity)}`}>
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold flex items-center gap-3">
                    <Icon name="AlertTriangle" className="text-yellow-400" />
                    {alert.title}
                  </h3>
                  <span className="text-sm text-gray-400">{alert.time}</span>
                </div>
                <p className="text-gray-300 mb-3">{alert.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Icon name="MapPin" className="w-4 h-4" />
                    <span>{alert.location}</span>
                  </div>
                  <span className={`px-3 py-1 text-xs font-bold uppercase ${
                    alert.severity === 'high' ? 'bg-red-500 text-white' :
                    alert.severity === 'medium' ? 'bg-yellow-500 text-black' :
                    'bg-green-500 text-black'
                  }`}>
                    {alert.severity}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Safety Tips Carousel */}
        <div className="bg-gray-900 border-2 border-cyan-400 p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <Icon name="Lightbulb" className="text-yellow-400" />
            SAFETY TIPS
          </h2>
          <div className="bg-black p-6 border border-gray-700">
            <p className="text-lg text-center transition-all duration-500">
              {safetyTips[currentTip]}
            </p>
          </div>
          <div className="flex justify-center mt-4 gap-2">
            {safetyTips.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentTip ? 'bg-yellow-400 w-8' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6">EMERGENCY CONTACTS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {emergencyContacts.map((contact, index) => (
              <button
                key={index}
                onClick={() => handleCall(contact.number)}
                className="bg-red-600 hover:bg-red-700 text-white p-6 transform hover:scale-105 active:scale-95 transition-all"
              >
                <Icon name={contact.icon} className="w-8 h-8 mx-auto mb-3" />
                <h3 className="font-bold mb-1">{contact.name}</h3>
                <p className="text-sm">{contact.number}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Fixed Report Button */}
      <button
        onClick={() => setShowReportForm(true)}
        className="fixed bottom-8 right-8 bg-red-500 hover:bg-red-600 text-black font-bold px-6 py-4 text-lg transform hover:scale-110 active:scale-95 transition-all shadow-lg z-50"
        style={{
          clipPath: 'polygon(20% 0%, 100% 0%, 80% 100%, 0% 100%)'
        }}
      >
        <Icon name="Phone" className="inline w-6 h-6 mr-2" />
        REPORT NOW
      </button>
    </div>
  );
};

export default SafetyAlerts;