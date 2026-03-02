import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const ProgressBar = ({ currentStep, totalSteps }) => (
  <div className="w-full bg-gray-800 h-2 mb-8">
    <div 
      className="bg-cyan-400 h-2 transition-all duration-500"
      style={{ width: `${(currentStep / totalSteps) * 100}%` }}
    />
  </div>
);

const skillsData = [
  { name: "Electrical", zulu: "Ugesi", icon: "Zap" },
  { name: "Plumbing", zulu: "Amanzi", icon: "Droplet" },
  { name: "Carpentry", zulu: "Ukwakha", icon: "Hammer" },
  { name: "Cooking", zulu: "Ukwephekela", icon: "ChefHat" },
  { name: "Sewing", zulu: "Ukusivila", icon: "Scissors" },
  { name: "Farming", zulu: "Ukulima", icon: "Sprout" },
  { name: "Teaching", zulu: "Ukufundisa", icon: "BookOpen" },
  { name: "Driving", zulu: "Ukushayela", icon: "Car" },
  { name: "Painting", zulu: "Ukupenda", icon: "Brush" },
  { name: "Cleaning", zulu: "Ukucoca", icon: "Sparkles" }
];

const Register = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    phone: '',
    otp: '',
    firstName: '',
    lastName: '',
    idNumber: '',
    location: '',
    skills: [],
    pin: '',
    confirmPin: ''
  });
  const [videoStream, setVideoStream] = useState(null);
  const [isBlinking, setIsBlinking] = useState(false);
  const [blinkCount, setBlinkCount] = useState(0);
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const totalSteps = 6;

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSkillToggle = (skill) => {
    if (selectedSkills.includes(skill.name)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill.name));
    } else if (selectedSkills.length < 5) {
      setSelectedSkills([...selectedSkills, skill.name]);
    }
  };

  const filteredSkills = skillsData.filter(skill => 
    skill.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    skill.zulu.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const startVideoVerification = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      setVideoStream(stream);
      // Simulate blink detection
      const blinkInterval = setInterval(() => {
        setIsBlinking(true);
        setBlinkCount(prev => prev + 1);
        setTimeout(() => setIsBlinking(false), 300);
      }, 2000);
      
      setTimeout(() => {
        clearInterval(blinkInterval);
        if (blinkCount >= 3) {
          handleNext();
        }
        stream.getTracks().forEach(track => track.stop());
      }, 8000);
    } catch (error) {
      console.error('Camera access denied:', error);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.pin === formData.confirmPin && formData.pin.length === 4) {
      // TODO: connect API endpoint using src/config/api.js
      console.log('Registration data:', { ...formData, skills: selectedSkills });
      navigate('/');
    }
  };

  useEffect(() => {
    return () => {
      if (videoStream) {
        videoStream.getTracks().forEach(track => track.stop());
      }
    };
  }, [videoStream]);

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center">PHONE VERIFICATION</h2>
            <div>
              <label className="block text-sm font-bold mb-2">PHONE NUMBER</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                placeholder="+27 81 234 5678"
                className="w-full bg-black border-2 border-cyan-400 text-white px-4 py-4 text-lg focus:outline-none focus:border-yellow-400"
              />
            </div>
            <button
              onClick={handleNext}
              className="w-full bg-cyan-400 hover:bg-cyan-500 text-black font-bold py-4 text-lg transform hover:scale-105 active:scale-95 transition-all"
            >
              SEND OTP
            </button>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center">ENTER OTP</h2>
            <p className="text-center text-gray-400">We sent a code to {formData.phone}</p>
            <div>
              <label className="block text-sm font-bold mb-2">4-DIGIT CODE</label>
              <input
                type="text"
                value={formData.otp}
                onChange={(e) => setFormData({...formData, otp: e.target.value})}
                maxLength="4"
                placeholder="1234"
                className="w-full bg-black border-2 border-cyan-400 text-white px-4 py-4 text-lg text-center tracking-widest focus:outline-none focus:border-yellow-400"
              />
            </div>
            <button
              onClick={handleNext}
              className="w-full bg-green-500 hover:bg-green-600 text-black font-bold py-4 text-lg transform hover:scale-105 active:scale-95 transition-all"
            >
              VERIFY CODE
            </button>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center">PERSONAL DETAILS</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold mb-2">FIRST NAME</label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  className="w-full bg-black border-2 border-cyan-400 text-white px-4 py-4 focus:outline-none focus:border-yellow-400"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">LAST NAME</label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  className="w-full bg-black border-2 border-cyan-400 text-white px-4 py-4 focus:outline-none focus:border-yellow-400"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">ID NUMBER</label>
              <input
                type="text"
                value={formData.idNumber}
                onChange={(e) => setFormData({...formData, idNumber: e.target.value})}
                maxLength="13"
                placeholder="8801015678088"
                className="w-full bg-black border-2 border-cyan-400 text-white px-4 py-4 focus:outline-none focus:border-yellow-400"
              />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">LOCATION</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                placeholder="Soweto, Johannesburg"
                className="w-full bg-black border-2 border-cyan-400 text-white px-4 py-4 focus:outline-none focus:border-yellow-400"
              />
            </div>
            <div className="flex gap-4">
              <button
                onClick={handlePrev}
                className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-bold py-4 transform hover:scale-105 active:scale-95 transition-all"
              >
                BACK
              </button>
              <button
                onClick={handleNext}
                className="flex-1 bg-cyan-400 hover:bg-cyan-500 text-black font-bold py-4 transform hover:scale-105 active:scale-95 transition-all"
              >
                NEXT
              </button>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center">VIDEO SELFIE VERIFICATION</h2>
            <p className="text-center text-gray-400">Look at the camera and blink 3 times</p>
            
            <div className="relative w-64 h-64 mx-auto bg-gray-900 border-4 border-cyan-400 overflow-hidden">
              {videoStream ? (
                <video
                  autoPlay
                  muted
                  className="w-full h-full object-cover"
                  ref={(video) => {
                    if (video && videoStream) video.srcObject = videoStream;
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Icon name="Camera" className="w-24 h-24 text-gray-600" />
                </div>
              )}
              {isBlinking && (
                <div className="absolute inset-0 bg-white bg-opacity-30" />
              )}
            </div>
            
            <div className="text-center">
              <p className="text-lg font-bold">Blinks detected: {blinkCount}/3</p>
            </div>
            
            <button
              onClick={startVideoVerification}
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-4 text-lg transform hover:scale-105 active:scale-95 transition-all"
            >
              START CAMERA
            </button>
            
            <div className="flex gap-4">
              <button
                onClick={handlePrev}
                className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-bold py-4 transform hover:scale-105 active:scale-95 transition-all"
              >
                BACK
              </button>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center">SELECT YOUR SKILLS (MAX 5)</h2>
            
            <div className="relative">
              <input
                type="text"
                placeholder="Search skills... / Sesha amakhono..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-black border-2 border-cyan-400 text-white px-4 py-4 mb-4 focus:outline-none focus:border-yellow-400"
              />
              <Icon name="Search" className="absolute right-4 top-5 text-gray-400" />
            </div>
            
            <div className="grid grid-cols-2 gap-3 max-h-64 overflow-y-auto">
              {filteredSkills.map((skill) => (
                <button
                  key={skill.name}
                  onClick={() => handleSkillToggle(skill)}
                  disabled={!selectedSkills.includes(skill.name) && selectedSkills.length >= 5}
                  className={`p-4 border-2 transition-all transform hover:scale-105 ${
                    selectedSkills.includes(skill.name)
                      ? 'border-yellow-400 bg-yellow-400 bg-opacity-20'
                      : 'border-gray-700 hover:border-cyan-400'
                  } ${!selectedSkills.includes(skill.name) && selectedSkills.length >= 5 ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <Icon name={skill.icon} className="w-8 h-8 mx-auto mb-2" />
                  <p className="font-bold text-sm">{skill.name}</p>
                  <p className="text-xs text-gray-400">{skill.zulu}</p>
                </button>
              ))}
            </div>
            
            <div className="text-center">
              <p className="text-sm text-gray-400">Selected: {selectedSkills.length}/5</p>
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={handlePrev}
                className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-bold py-4 transform hover:scale-105 active:scale-95 transition-all"
              >
                BACK
              </button>
              <button
                onClick={handleNext}
                disabled={selectedSkills.length === 0}
                className="flex-1 bg-cyan-400 hover:bg-cyan-500 text-black font-bold py-4 transform hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                NEXT
              </button>
            </div>
          </div>
        );

      case 6:
        return (
          <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-2xl font-bold text-center">CREATE USSD PIN</h2>
            <p className="text-center text-gray-400">4-digit numeric PIN for USSD access</p>
            
            <div>
              <label className="block text-sm font-bold mb-2">ENTER PIN</label>
              <input
                type="password"
                inputMode="numeric"
                pattern="[0-9]{4}"
                maxLength="4"
                value={formData.pin}
                onChange={(e) => setFormData({...formData, pin: e.target.value})}
                placeholder="••••"
                className="w-full bg-black border-2 border-cyan-400 text-white px-4 py-4 text-2xl text-center tracking-widest focus:outline-none focus:border-yellow-400"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-bold mb-2">CONFIRM PIN</label>
              <input
                type="password"
                inputMode="numeric"
                pattern="[0-9]{4}"
                maxLength="4"
                value={formData.confirmPin}
                onChange={(e) => setFormData({...formData, confirmPin: e.target.value})}
                placeholder="••••"
                className="w-full bg-black border-2 border-cyan-400 text-white px-4 py-4 text-2xl text-center tracking-widest focus:outline-none focus:border-yellow-400"
                required
              />
            </div>
            
            {formData.pin !== formData.confirmPin && formData.confirmPin && (
              <p className="text-red-400 text-sm">PINs do not match</p>
            )}
            
            <div className="flex gap-4">
              <button
                type="button"
                onClick={handlePrev}
                className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-bold py-4 transform hover:scale-105 active:scale-95 transition-all"
              >
                BACK
              </button>
              <button
                type="submit"
                disabled={formData.pin.length !== 4 || formData.pin !== formData.confirmPin}
                className="flex-1 bg-green-500 hover:bg-green-600 text-black font-bold py-4 transform hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                COMPLETE REGISTRATION
              </button>
            </div>
          </form>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-mono flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">VUKA</h1>
          <p className="text-cyan-400">WORKER REGISTRATION</p>
        </div>
        
        <ProgressBar currentStep={step} totalSteps={totalSteps} />
        
        <div className="bg-gray-900 border-2 border-cyan-400 p-8">
          {renderStep()}
        </div>
        
        <div className="text-center mt-6">
          <p className="text-gray-400 text-sm">
            Step {step} of {totalSteps}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;