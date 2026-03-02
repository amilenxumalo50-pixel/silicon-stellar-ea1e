import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const ProgressMeter = ({ percentage }) => (
  <div className="relative w-32 h-32 mx-auto">
    <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
      <circle
        cx="50"
        cy="50"
        r="45"
        stroke="#1a1a1a"
        strokeWidth="8"
        fill="none"
      />
      <circle
        cx="50"
        cy="50"
        r="45"
        stroke="#00ffff"
        strokeWidth="8"
        fill="none"
        strokeDasharray="283"
        strokeDashoffset={283 - (percentage / 100) * 283}
        strokeLinecap="square"
        className="transition-all duration-1000 ease-out"
      />
    </svg>
    <div className="absolute inset-0 flex items-center justify-center">
      <span className="text-3xl font-bold">{percentage}%</span>
    </div>
  </div>
);

const TrustScoreChart = ({ score, history }) => (
  <div className="bg-gray-900 p-6 border-2 border-cyan-400">
    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
      <Icon name="TrendingUp" className="text-green-400" />
      TRUST SCORE HISTORY
    </h3>
    <div className="flex items-end justify-between h-32 mb-4">
      {history.map((value, index) => (
        <div key={index} className="flex flex-col items-center">
          <div
            className="w-8 bg-gradient-to-t from-cyan-400 to-yellow-400"
            style={{ height: `${value}%` }}
          />
          <span className="text-xs mt-2">{index + 1}d</span>
        </div>
      ))}
    </div>
    <div className="text-center">
      <p className="text-3xl font-bold text-green-400">{score}</p>
      <p className="text-sm text-gray-400">Current Score</p>
    </div>
  </div>
);

const VideoUploadItem = ({ upload, onCancel }) => (
  <div className="bg-gray-900 border-2 border-gray-700 p-4 mb-4">
    <div className="flex justify-between items-center mb-3">
      <h4 className="font-bold">{upload.fileName}</h4>
      <button
        onClick={() => onCancel(upload.id)}
        className="text-red-400 hover:text-red-300"
      >
        <Icon name="X" className="w-5 h-5" />
      </button>
    </div>
    
    <div className="mb-3">
      <div className="flex justify-between text-sm mb-1">
        <span>Uploading...</span>
        <span>{upload.progress}%</span>
      </div>
      <div className="w-full bg-gray-800 h-2">
        <div 
          className="bg-cyan-400 h-2 transition-all duration-300"
          style={{ width: `${upload.progress}%` }}
        />
      </div>
    </div>
    
    {upload.compressing && (
      <div className="flex items-center gap-2 text-sm text-yellow-400">
        <Icon name="Loader" className="w-4 h-4 animate-spin" />
        <span>Compressing for mobile data...</span>
      </div>
    )}
    
    {upload.complete && (
      <div className="flex items-center gap-2 text-sm text-green-400">
        <Icon name="CheckCircle" className="w-4 h-4" />
        <span>Ready to share</span>
      </div>
    )}
  </div>
);

const Dashboard = () => {
  const [profileCompletion, setProfileCompletion] = useState(75);
  const [trustScore, setTrustScore] = useState(92);
  const [earnings, setEarnings] = useState(2580);
  const [uploads, setUploads] = useState([
    { id: 1, fileName: 'solar_installation.mp4', progress: 85, compressing: true, complete: false },
    { id: 2, fileName: 'db_board_upgrade.mp4', progress: 100, compressing: false, complete: true },
    { id: 3, fileName: 'wiring_demo.mp4', progress: 45, compressing: false, complete: false }
  ]);
  
  const trustHistory = [78, 82, 85, 88, 90, 89, 92];
  
  const barterRequests = [
    { id: 1, from: "Grace N", skill: "Cooking lessons", offered: "Sewing service", status: "pending", time: "2h ago" },
    { id: 2, from: "John D", skill: "Plumbing help", offered: "Electrical work", status: "accepted", time: "1d ago" },
    { id: 3, from: "Sarah M", skill: "Childcare", offered: "Math tutoring", status: "declined", time: "3d ago" }
  ];

  const handleQuickAction = (action) => {
    // TODO: connect API endpoint using src/config/api.js
    console.log(`Quick action: ${action}`);
  };

  const handleCancelUpload = (uploadId) => {
    setUploads(uploads.filter(upload => upload.id !== uploadId));
  };

  const handleMobileMoney = (amount) => {
    // TODO: connect API endpoint using src/config/api.js
    const ussdCode = `*134*1234*${amount}#`;
    window.open(`tel:${ussdCode.replace(/\*/g, '').replace(/#/g, '')}`);
  };

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setEarnings(prev => prev + Math.floor(Math.random() * 50));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-mono">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">DASHBOARD</h1>
          <p className="text-xl text-cyan-400">WELCOME BACK, THABO</p>
        </div>

        {/* Profile Completion Meter */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center">PROFILE COMPLETION</h2>
          <div className="bg-gray-900 border-2 border-cyan-400 p-8">
            <ProgressMeter percentage={profileCompletion} />
            <div className="text-center mt-6">
              <p className="text-xl mb-4">Complete your profile to unlock more features</p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  to="/profile/edit"
                  className="bg-cyan-400 hover:bg-cyan-500 text-black font-bold px-6 py-3 transform hover:scale-105 active:scale-95 transition-all"
                >
                  ADD SKILLS
                </Link>
                <button
                  onClick={() => handleQuickAction('upload-video')}
                  className="border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black font-bold px-6 py-3 transform hover:scale-105 active:scale-95 transition-all"
                >
                  UPLOAD VIDEO
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gray-900 border-2 border-cyan-400 p-6 text-center">
            <Icon name="Star" className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
            <p className="text-4xl font-bold text-yellow-400 mb-2">{trustScore}</p>
            <p className="text-sm text-gray-400">TRUST SCORE</p>
          </div>
          
          <div className="bg-gray-900 border-2 border-green-400 p-6 text-center">
            <Icon name="DollarSign" className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <p className="text-4xl font-bold text-green-400 mb-2">R{earnings}</p>
            <p className="text-sm text-gray-400">EARNINGS (ZAR)</p>
          </div>
          
          <div className="bg-gray-900 border-2 border-purple-400 p-6 text-center">
            <Icon name="CheckCircle" className="w-12 h-12 text-purple-400 mx-auto mb-4" />
            <p className="text-4xl font-bold text-purple-400 mb-2">47</p>
            <p className="text-sm text-gray-400">JOBS COMPLETED</p>
          </div>
        </div>

        {/* Trust Score & Active Barter Requests */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <TrustScoreChart score={trustScore} history={trustHistory} />
          
          <div className="bg-gray-900 border-2 border-purple-400 p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Icon name="Handshake" className="text-purple-400" />
              ACTIVE BARTER REQUESTS
            </h3>
            <div className="space-y-4">
              {barterRequests.map((request) => (
                <div key={request.id} className="bg-black p-4 border border-gray-700">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold">{request.from}</h4>
                    <span className={`text-xs px-2 py-1 ${
                      request.status === 'pending' ? 'bg-yellow-500 text-black' :
                      request.status === 'accepted' ? 'bg-green-500 text-black' :
                      'bg-red-500 text-black'
                    }`}>
                      {request.status.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm mb-1">Wants: <span className="text-cyan-400">{request.skill}</span></p>
                  <p className="text-sm mb-2">Offers: <span className="text-yellow-400">{request.offered}</span></p>
                  <p className="text-xs text-gray-400">{request.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Video Upload Manager */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">VIDEO UPLOAD MANAGER</h2>
          <div className="bg-gray-900 border-2 border-yellow-400 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Icon name="Video" className="text-yellow-400" />
                ACTIVE UPLOADS
              </h3>
              <button
                onClick={() => handleQuickAction('upload-video')}
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-4 py-2 transform hover:scale-105 active:scale-95 transition-all"
              >
                <Icon name="Plus" className="inline w-4 h-4 mr-2" />
                ADD VIDEO
              </button>
            </div>
            
            {uploads.map((upload) => (
              <VideoUploadItem
                key={upload.id}
                upload={upload}
                onCancel={handleCancelUpload}
              />
            ))}
          </div>
        </section>

        {/* Earnings Tracker */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">EARNINGS TRACKER</h2>
          <div className="bg-gray-900 border-2 border-green-400 p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-green-400 mb-2">R{earnings}</p>
                <p className="text-sm text-gray-400">TOTAL EARNED</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-cyan-400 mb-2">R{Math.floor(earnings * 0.15)}</p>
                <p className="text-sm text-gray-400">THIS WEEK</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-yellow-400 mb-2">12</p>
                <p className="text-sm text-gray-400">PENDING PAYMENTS</p>
              </div>
            </div>
            
            <div className="mt-6 flex flex-wrap gap-4 justify-center">
              <button
                onClick={() => handleMobileMoney(earnings)}
                className="bg-green-500 hover:bg-green-600 text-black font-bold px-6 py-3 transform hover:scale-105 active:scale-95 transition-all"
              >
                <Icon name="Phone" className="inline w-5 h-5 mr-2" />
                CASH OUT VIA USSD
              </button>
              <button
                onClick={() => handleQuickAction('withdraw')}
                className="border-2 border-green-400 text-green-400 hover:bg-green-400 hover:text-black font-bold px-6 py-3 transform hover:scale-105 active:scale-95 transition-all"
              >
                WITHDRAW TO BANK
              </button>
            </div>
          </div>
        </section>

        {/* Quick Action Buttons */}
        <section>
          <h2 className="text-3xl font-bold mb-6">QUICK ACTIONS</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button
              onClick={() => handleQuickAction('upload-video')}
              className="bg-purple-600 hover:bg-purple-700 text-white p-6 transform hover:scale-105 active:scale-95 transition-all"
            >
              <Icon name="Video" className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">UPLOAD VIDEO</h3>
              <p className="text-sm text-gray-300">Share your work proof</p>
            </button>
            
            <button
              onClick={() => handleQuickAction('find-work')}
              className="bg-blue-600 hover:bg-blue-700 text-white p-6 transform hover:scale-105 active:scale-95 transition-all"
            >
              <Icon name="Search" className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">FIND WORK</h3>
              <p className="text-sm text-gray-300">Browse available jobs</p>
            </button>
            
            <button
              onClick={() => handleQuickAction('send-alert')}
              className="bg-red-600 hover:bg-red-700 text-white p-6 transform hover:scale-105 active:scale-95 transition-all"
            >
              <Icon name="AlertTriangle" className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">SEND ALERT</h3>
              <p className="text-sm text-gray-300">Notify community</p>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;