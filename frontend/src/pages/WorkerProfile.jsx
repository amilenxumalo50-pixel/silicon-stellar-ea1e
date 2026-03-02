import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const TrustScoreRing = ({ score }) => {
  const [animatedScore, setAnimatedScore] = useState(0);
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (animatedScore / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedScore(score), 500);
    return () => clearTimeout(timer);
  }, [score]);

  return (
    <div className="relative w-32 h-32">
      <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r="45"
          stroke="#1a1a1a"
          strokeWidth="6"
          fill="none"
        />
        <circle
          cx="50"
          cy="50"
          r="45"
          stroke="#00ffff"
          strokeWidth="6"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - (animatedScore / 100) * circumference}
          strokeLinecap="square"
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-3xl font-mono font-bold text-white">{Math.round(animatedScore)}%</span>
      </div>
    </div>
  );
};

const VideoThumbnail = ({ src, alt, onClick }) => (
  <div className="relative group cursor-pointer overflow-hidden" onClick={onClick}>
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = 'https://placehold.co/400x300/1a1a2e/eaeaea?text=Video';
      }}
    />
    <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <Icon name="Play" className="w-12 h-12 text-white" />
    </div>
  </div>
);

const StarRating = ({ rating, reviews }) => (
  <div className="flex items-center gap-2">
    <div className="flex">
      {[1, 2, 3, 4, 5].map((star) => (
        <Icon
          key={star}
          name={star <= rating ? 'Star' : 'StarOff'}
          className={`w-5 h-5 ${star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`}
        />
      ))}
    </div>
    <span className="text-gray-400 text-sm">({reviews})</span>
  </div>
);

const WorkerProfile = () => {
  const { id } = useParams();
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [profileVideoPlaying, setProfileVideoPlaying] = useState(false);

  const worker = {
    id,
    name: "Thabo Mbeki",
    title: "Master Electrician & Solar Expert",
    trustScore: 92,
    rating: 4.8,
    totalReviews: 127,
    location: "Soweto, Johannesburg",
    memberSince: "2023",
    profileVideo: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop&auto=format",
    skills: [
      { name: "Electrical Wiring", videos: 8 },
      { name: "Solar Installation", videos: 12 },
      { name: "Appliance Repair", videos: 5 },
      { name: "Generator Setup", videos: 3 }
    ],
    workHistory: [
      { date: "2024-01-15", job: "Solar geyser installation", location: "Orlando West", rating: 5 },
      { date: "2024-01-10", job: "House rewiring", location: "Diepkloof", rating: 5 },
      { date: "2024-01-08", job: "Stove repair", location: "Meadowlands", rating: 4 },
      { date: "2024-01-05", job: "DB board upgrade", location: "Protea Glen", rating: 5 }
    ],
    videoProofs: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=300&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=300&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop&auto=format"
    ]
  };

  const handleHireMe = () => {
    const ussdCode = `*134*1234*${id}#`;
    window.open(`tel:${ussdCode.replace(/\*/g, '').replace(/#/g, '')}`);
  };

  return (
    <div className="min-h-screen bg-black text-white font-mono">
      <div className="container mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-12">
          <div className="relative group">
            <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-cyan-400">
              <img
                src={worker.profileVideo}
                alt={worker.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/400x400/1a1a2e/eaeaea?text=Profile';
                }}
              />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-green-500 text-black px-3 py-1 text-sm font-bold">
              VERIFIED
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold mb-2">{worker.name}</h1>
            <p className="text-xl text-cyan-400 mb-4">{worker.title}</p>
            <div className="flex items-center justify-center md:justify-start gap-4 mb-4">
              <StarRating rating={worker.rating} reviews={worker.totalReviews} />
            </div>
            <p className="text-gray-400 mb-2">
              <Icon name="MapPin" className="inline w-4 h-4 mr-1" />
              {worker.location}
            </p>
            <p className="text-gray-400">
              <Icon name="Calendar" className="inline w-4 h-4 mr-1" />
              Member since {worker.memberSince}
            </p>
          </div>
          
          <div className="flex flex-col items-center gap-4">
            <TrustScoreRing score={worker.trustScore} />
            <p className="text-cyan-400 text-sm">TRUST SCORE</p>
          </div>
        </div>

        {/* Skills Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <Icon name="Zap" className="text-yellow-400" />
            SKILLS & EXPERTISE
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {worker.skills.map((skill, index) => (
              <div key={index} className="bg-gray-900 border border-cyan-400 p-4 hover:border-yellow-400 transition-colors duration-300">
                <h3 className="text-lg font-bold mb-2">{skill.name}</h3>
                <p className="text-gray-400 text-sm">{skill.videos} video proofs</p>
                <div className="mt-2 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-4 h-1 bg-cyan-400" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Video Proof Gallery */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <Icon name="Video" className="text-cyan-400" />
            WORK PROOF VIDEOS
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 masonry-grid">
            {worker.videoProofs.map((video, index) => (
              <div key={index} className={index % 3 === 0 ? 'md:row-span-2' : ''}>
                <VideoThumbnail
                  src={video}
                  alt={`Work proof ${index + 1}`}
                  onClick={() => setSelectedVideo(video)}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Work History Timeline */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <Icon name="Clock" className="text-yellow-400" />
            RECENT WORK
          </h2>
          <div className="space-y-4">
            {worker.workHistory.map((job, index) => (
              <div key={index} className="flex items-center gap-4 bg-gray-900 p-4 border-l-4 border-cyan-400">
                <div className="flex-shrink-0">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold">{job.job}</h3>
                  <p className="text-gray-400 text-sm">{job.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-400">{job.date}</p>
                  <div className="flex">
                    {[...Array(job.rating)].map((_, i) => (
                      <Icon key={i} name="Star" className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Reviews Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <Icon name="MessageSquare" className="text-cyan-400" />
            CUSTOMER REVIEWS
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { name: "Sarah Molefe", rating: 5, comment: "Excellent work on my solar installation. Very professional and knowledgeable." },
              { name: "John Dube", rating: 5, comment: "Fixed my electrical issues quickly and safely. Highly recommended!" },
              { name: "Grace Ndlovu", rating: 4, comment: "Good communication and fair pricing. Will use again." },
              { name: "Mike Smith", rating: 5, comment: "Outstanding service! Went above and beyond expectations." }
            ].map((review, index) => (
              <div key={index} className="bg-gray-900 p-4 border border-gray-800">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold flex items-center gap-2">
                    {review.name}
                    <Icon name="CheckCircle" className="w-4 h-4 text-green-500" />
                  </h4>
                  <StarRating rating={review.rating} reviews={1} />
                </div>
                <p className="text-gray-300 text-sm">{review.comment}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section className="text-center">
          <button
            onClick={handleHireMe}
            className="bg-green-500 hover:bg-green-600 text-black font-bold text-xl px-12 py-4 transform hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg"
            style={{
              clipPath: 'polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)'
            }}
          >
            <Icon name="Phone" className="inline w-6 h-6 mr-2" />
            HIRE ME NOW - *134*1234*{id}#
          </button>
          <p className="text-gray-400 mt-4 text-sm">
            USSD charges apply. Standard network rates.
          </p>
        </section>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl w-full">
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute -top-12 right-0 text-white hover:text-cyan-400 transition-colors"
            >
              <Icon name="X" className="w-8 h-8" />
            </button>
            <img
              src={selectedVideo}
              alt="Work proof video"
              className="w-full h-auto border-4 border-cyan-400"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Video+Player';
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkerProfile;