import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const StarRating = ({ rating, numeric = false }) => (
  <div className="flex items-center gap-1">
    {[1, 2, 3, 4, 5].map((star) => (
      <Icon
        key={star}
        name={star <= rating ? 'Star' : 'StarOff'}
        className={`w-4 h-4 ${star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`}
      />
    ))}
    {numeric && <span className="text-yellow-400 font-bold ml-1">{rating}.0</span>}
  </div>
);

const WorkerCard = ({ worker, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      className="bg-gray-900 border-2 border-cyan-400 p-4 hover:border-yellow-400 transition-all duration-300 transform hover:scale-105"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative w-24 h-24 mx-auto mb-4">
        <div className="w-full h-full rounded-full overflow-hidden border-2 border-yellow-400">
          <img
            src={worker.avatar}
            alt={worker.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/400x400/1a1a2e/eaeaea?text=Profile';
            }}
          />
        </div>
        <div className="absolute -bottom-1 -right-1 bg-green-500 text-black text-xs px-2 py-1 font-bold">
          VERIFIED
        </div>
      </div>
      
      <h3 className="font-bold text-center mb-2">{worker.name}</h3>
      <p className="text-cyan-400 text-sm text-center mb-2">{worker.skill}</p>
      <div className="flex justify-center mb-2">
        <StarRating rating={worker.rating} numeric />
      </div>
      <p className="text-gray-400 text-xs text-center mb-3">{worker.location}</p>
      
      <Link
        to={`/profile/${worker.id}`}
        className="block w-full bg-cyan-400 hover:bg-cyan-500 text-black font-bold py-2 text-center transform hover:scale-105 active:scale-95 transition-all"
      >
        VIEW PROFILE
      </Link>
    </div>
  );
};

const SafetyAlert = ({ alert, index }) => (
  <div className="flex-shrink-0 bg-red-900 border border-red-400 px-6 py-3 mx-2">
    <div className="flex items-center gap-3">
      <Icon name="AlertTriangle" className="w-5 h-5 text-red-400" />
      <div>
        <p className="font-bold text-sm">{alert.title}</p>
        <p className="text-xs text-gray-300">{alert.location} • {alert.time}</p>
      </div>
    </div>
  </div>
);

const Home = () => {
  const [currentAlert, setCurrentAlert] = useState(0);
  const [stats, setStats] = useState({ workers: 0, jobs: 0, skills: 0 });

  const featuredWorkers = [
    { id: 1, name: "Thabo M", skill: "Electrician", rating: 4.9, location: "Soweto", avatar: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop&auto=format" },
    { id: 2, name: "Grace N", skill: "Cooking", rating: 4.8, location: "Alexandra", avatar: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop&auto=format" },
    { id: 3, name: "John D", skill: "Plumbing", rating: 4.7, location: "Diepkloof", avatar: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=400&fit=crop&auto=format" },
    { id: 4, name: "Sarah M", skill: "Sewing", rating: 5.0, location: "Orlando", avatar: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=400&fit=crop&auto=format" }
  ];

  const safetyAlerts = [
    { title: "Power outage in Zone 3", location: "Soweto", time: "2 min ago" },
    { title: "Road closure Main Rd", location: "Alexandra", time: "15 min ago" },
    { title: "Water disruption", location: "Diepkloof", time: "1 hour ago" },
    { title: "Community meeting tonight", location: "Orlando", time: "3 hours ago" }
  ];

  const skills = [
    { name: "Electrical", icon: "Zap", count: "234" },
    { name: "Plumbing", icon: "Droplet", count: "189" },
    { name: "Cooking", icon: "ChefHat", count: "156" },
    { name: "Sewing", icon: "Scissors", count: "98" },
    { name: "Carpentry", icon: "Hammer", count: "145" },
    { name: "Teaching", icon: "BookOpen", count: "78" }
  ];

  const steps = [
    { icon: "Phone", title: "DIAL *134*1234#", desc: "Access VUKA via USSD" },
    { icon: "Search", title: "FIND SKILLS", desc: "Browse verified workers" },
    { icon: "Handshake", title: "BARTER TRADE", desc: "Exchange skills safely" }
  ];

  useEffect(() => {
    const alertInterval = setInterval(() => {
      setCurrentAlert((prev) => (prev + 1) % safetyAlerts.length);
    }, 5000);

    // Animate stats
    const animateStats = () => {
      const targetStats = { workers: 1247, jobs: 3420, skills: 56 };
      let current = { workers: 0, jobs: 0, skills: 0 };
      
      const timer = setInterval(() => {
        current.workers = Math.min(current.workers + 25, targetStats.workers);
        current.jobs = Math.min(current.jobs + 70, targetStats.jobs);
        current.skills = Math.min(current.skills + 1, targetStats.skills);
        
        setStats({ ...current });
        
        if (current.workers >= targetStats.workers && 
            current.jobs >= targetStats.jobs && 
            current.skills >= targetStats.skills) {
          clearInterval(timer);
        }
      }, 50);
    };

    animateStats();
    return () => clearInterval(alertInterval);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-mono">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="relative mb-8">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=600&fit=crop&auto=format"
            alt="Community workers"
            className="w-full h-64 object-cover opacity-30"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/1200x600/1a1a2e/eaeaea?text=Community';
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div>
              <h1 className="text-5xl md:text-7xl font-bold mb-4">
                VUKA
              </h1>
              <p className="text-xl md:text-2xl text-cyan-400 mb-8">
                SKILLS • TRUST • COMMUNITY
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-yellow-400 text-black p-6 mb-8 inline-block">
          <p className="text-3xl font-bold">*134*1234#</p>
          <p className="text-sm">DIAL NOW • NO DATA NEEDED</p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Link
            to="/register"
            className="bg-cyan-400 hover:bg-cyan-500 text-black font-bold px-8 py-4 text-lg transform hover:scale-105 active:scale-95 transition-all"
          >
            REGISTER AS WORKER
          </Link>
          <Link
            to="/skills"
            className="border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black font-bold px-8 py-4 text-lg transform hover:scale-105 active:scale-95 transition-all"
          >
            FIND SKILLS
          </Link>
        </div>
      </section>

      {/* Safety Alerts Ticker */}
      <section className="bg-red-900 border-t-2 border-b-2 border-red-400 py-4 mb-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 overflow-hidden">
            <Icon name="AlertTriangle" className="w-6 h-6 text-red-400 flex-shrink-0" />
            <div className="flex-1 overflow-hidden">
              <div className="flex animate-pulse">
                {safetyAlerts.map((alert, index) => (
                  <SafetyAlert key={index} alert={alert} index={index} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Workers */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
          FEATURED WORKERS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredWorkers.map((worker, index) => (
            <WorkerCard key={worker.id} worker={worker} index={index} />
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          HOW IT WORKS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="w-24 h-24 bg-cyan-400 text-black flex items-center justify-center mx-auto mb-4 transform hover:scale-110 transition-transform">
                <Icon name={step.icon} className="w-12 h-12" />
              </div>
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-gray-400">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Marketplace Preview */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
          SKILLS MARKETPLACE
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {skills.map((skill, index) => (
            <Link
              key={index}
              to="/skills"
              className="bg-gray-900 border-2 border-cyan-400 p-6 hover:border-yellow-400 transition-all transform hover:scale-105 text-center"
            >
              <Icon name={skill.icon} className="w-12 h-12 mx-auto mb-3 text-cyan-400" />
              <h3 className="font-bold mb-1">{skill.name}</h3>
              <p className="text-sm text-gray-400">{skill.count} workers</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Community Stats */}
      <section className="bg-gray-900 py-16 mb-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            COMMUNITY IMPACT
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-5xl md:text-6xl font-bold text-cyan-400 mb-2">{stats.workers}</p>
              <p className="text-lg">REGISTERED WORKERS</p>
            </div>
            <div>
              <p className="text-5xl md:text-6xl font-bold text-yellow-400 mb-2">{stats.jobs}</p>
              <p className="text-lg">JOBS COMPLETED</p>
            </div>
            <div>
              <p className="text-5xl md:text-6xl font-bold text-green-400 mb-2">{stats.skills}</p>
              <p className="text-lg">SKILL CATEGORIES</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;