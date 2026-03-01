import { useState, useEffect, useMemo } from 'react';
import { Clock, Calendar, User, Quote, ExternalLink } from 'lucide-react';

// Quotes about time, machinery, and human limitation
const timeQuotes = [
  { text: "The real problem is not whether machines think but whether men do.", author: "B.F. Skinner" },
  { text: "We are running out of time. The future is not what it used to be.", author: "Yogi Berra" },
  { text: "The machine does not isolate man from the great problems of nature but plunges him more deeply into them.", author: "Antoine de Saint-Exupéry" },
  { text: "Time is the coin of your life. It is the only coin you have, and only you can determine how it will be spent.", author: "Carl Sandburg" },
  { text: "The question of whether a computer can think is no more interesting than the question of whether a submarine can swim.", author: "Edsger Dijkstra" },
  { text: "We must use time as a tool, not as a couch.", author: "John F. Kennedy" },
  { text: "The future belongs to those who prepare for it today.", author: "Malcolm X" },
  { text: "Man is a slow, sloppy, and brilliant thinker; the machine is fast, accurate, and stupid.", author: "William M. Kelly" },
  { text: "Time is the school in which we learn, time is the fire in which we burn.", author: "Delmore Schwartz" },
  { text: "The saddest aspect of life right now is that science gathers knowledge faster than society gathers wisdom.", author: "Isaac Asimov" },
  { text: "We are stuck with technology when what we really want is just stuff that works.", author: "Douglas Adams" },
  { text: "The advance of technology is based on making it fit in so that you don't really even notice it.", author: "Bill Gates" },
  { text: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs" },
  { text: "The real danger is not that computers will begin to think like men, but that men will begin to think like computers.", author: "Sydney J. Harris" },
  { text: "Time is what we want most, but what we use worst.", author: "William Penn" },
  { text: "The greatest glory in living lies not in never falling, but in rising every time we fall.", author: "Nelson Mandela" },
  { text: "It is not that I'm so smart, it is just that I stay with problems longer.", author: "Albert Einstein" },
  { text: "The only way to predict the future is to create it.", author: "Peter Drucker" },
  { text: "We are becoming the servants in thought, as in action, of the machine we have created to serve us.", author: "John Kenneth Galbraith" },
  { text: "Lost time is never found again.", author: "Benjamin Franklin" },
];

// Singularity predictions from experts with source links
const predictions = [
  { year: 2026, predictor: "Dario Amodei", role: "CEO, Anthropic", note: "AI smarter than Nobel Prize winners", source: "https://www.anthropic.com/news/anthropic-2025-roadmap" },
  { year: 2026, predictor: "Elon Musk", role: "CEO, Tesla/xAI", note: "AGI smarter than smartest human", source: "https://x.com/elonmusk/status/1886129005759262966" },
  { year: 2027, predictor: "Masayoshi Son", role: "CEO, SoftBank", note: "2-3 years from Feb 2025", source: "https://www.reuters.com/technology/artificial-intelligence/softbank-ceo-says-artificial-super-intelligence-coming-2027-2025-02-27/" },
  { year: 2028, predictor: "Shane Legg", role: "Co-founder, DeepMind", note: "50% chance of minimal AGI", source: "https://www.youtube.com/watch?v=8yr8Ki_8Eew" },
  { year: 2029, predictor: "Ray Kurzweil", role: "Futurist & Inventor", note: "AGI arrival", source: "https://www.wired.com/story/ray-kurzweil-google-ai-futurist/" },
  { year: 2029, predictor: "Sam Altman", role: "CEO, OpenAI", note: "Digital superintelligence", source: "https://www.reddit.com/r/singularity/comments/1h9t1t5/sam_altman_on_his_blog/" },
  { year: 2029, predictor: "Jensen Huang", role: "CEO, NVIDIA", note: "AI matches human performance", source: "https://www.cnbc.com/2025/03/19/nvidia-ceo-jensen-huang-says-ai-will-match-human-intelligence-within-5-years.html" },
  { year: 2030, predictor: "Louis Rosenberg", role: "Computer Scientist", note: "Full AGI", source: "https://www.louisrosenberg.com/" },
  { year: 2030, predictor: "Demis Hassabis", role: "CEO, DeepMind", note: "50% chance by decade end", source: "https://time.com/7204664/demis-hassabis-ai-deepmind/" },
  { year: 2032, predictor: "Ray Kurzweil", role: "Futurist & Inventor", note: "Previously predicted", source: "https://www.kurzweilai.net/" },
  { year: 2035, predictor: "Sam Altman", role: "CEO, OpenAI", note: "'Few thousand days' estimate", source: "https://ia.samaltman.com/" },
  { year: 2040, predictor: "Ajeya Cotra", role: "AI Researcher", note: "50% chance of human-like AI", source: "https://www.alignmentforum.org/posts/AfH2oPHCApdL6Mkgz/forecasting-timelines-with-quantitative-models" },
  { year: 2040, predictor: "Expert Consensus", role: "AI Researchers", note: "Median prediction", source: "https://www.metaculus.com/questions/3479/date-of-artificial-general-intelligence/" },
  { year: 2045, predictor: "Ray Kurzweil", role: "Futurist & Inventor", note: "The Singularity - millionfold intelligence", source: "https://www.kurzweilai.net/the-singularity-is-near" },
  { year: 2050, predictor: "Jürgen Schmidhuber", role: "Co-founder, NNAISENSE", note: "AGI arrival", source: "https://people.idsia.ch/~juergen/" },
  { year: 2060, predictor: "Expert Consensus", role: "AI Researchers", note: "Conservative estimate", source: "https://www.metaculus.com/questions/3479/date-of-artificial-general-intelligence/" },
];

function App() {
  const [useMonths, setUseMonths] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [randomQuote, setRandomQuote] = useState(timeQuotes[0]);

  // Target date: December 31, 2026 (closest prediction)
  const targetDate = useMemo(() => new Date('2026-12-31T23:59:59'), []);

  // Update current date every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Select random quote on mount
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * timeQuotes.length);
    setRandomQuote(timeQuotes[randomIndex]);
  }, []);

  // Calculate time remaining
  const timeRemaining = useMemo(() => {
    const diff = targetDate.getTime() - currentDate.getTime();
    
    if (diff <= 0) {
      return { days: 0, months: 0, years: 0, remainingMonths: 0, isReached: true };
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const totalMonths = Math.floor(days / 30.44); // Average days per month
    const years = Math.floor(totalMonths / 12);
    const remainingMonths = totalMonths % 12;
    
    return { days, months: totalMonths, years, remainingMonths, isReached: false };
  }, [currentDate, targetDate]);

  // Format display value and label
  const getDisplayValue = () => {
    if (!useMonths) {
      return { value: timeRemaining.days.toLocaleString(), label: 'Days' };
    }
    
    // If more than 12 months, show years and months
    if (timeRemaining.months > 12) {
      return { 
        value: `${timeRemaining.years}y ${timeRemaining.remainingMonths}m`, 
        label: 'Remaining' 
      };
    }
    
    return { value: timeRemaining.months.toString(), label: 'Months' };
  };

  const display = getDisplayValue();

  // Generate stars for background
  const stars = useMemo(() => {
    return Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 2 + 1,
      delay: Math.random() * 3,
      duration: Math.random() * 3 + 2,
    }));
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Aurora Background */}
      <div className="aurora-bg" />
      
      {/* Starfield */}
      <div className="starfield">
        {stars.map((star) => (
          <div
            key={star.id}
            className="star"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: `${star.delay}s`,
              animationDuration: `${star.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Human Silhouette - Looking at the stars */}
      <div className="fixed bottom-0 left-8 md:left-16 z-10 opacity-40 pointer-events-none">
        <svg 
          viewBox="0 0 120 200" 
          className="w-24 md:w-32 h-auto"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Human silhouette looking up */}
          <ellipse cx="60" cy="35" rx="18" ry="20" fill="currentColor" className="text-slate-600" />
          <path 
            d="M60 55 L60 100 M60 70 L35 90 M60 70 L85 90 M60 100 L40 160 M60 100 L80 160" 
            stroke="currentColor" 
            strokeWidth="12" 
            strokeLinecap="round"
            className="text-slate-600"
          />
          {/* Head tilted up looking at stars */}
          <ellipse cx="65" cy="30" rx="5" ry="6" fill="currentColor" className="text-slate-800" />
        </svg>
      </div>

      {/* AI/Cyborg on the Moon - Watching */}
      <div className="fixed top-16 right-8 md:right-24 z-10 opacity-60 pointer-events-none">
        <div className="relative">
          {/* Moon */}
          <div className="w-20 md:w-28 h-20 md:h-28 rounded-full bg-gradient-to-br from-slate-300 via-slate-400 to-slate-600 shadow-2xl">
            {/* Moon craters */}
            <div className="absolute top-4 left-5 w-4 h-4 rounded-full bg-slate-500/30" />
            <div className="absolute top-10 left-3 w-2 h-2 rounded-full bg-slate-500/20" />
            <div className="absolute bottom-5 right-6 w-5 h-5 rounded-full bg-slate-500/25" />
          </div>
          {/* AI/Cyborg silhouette standing on moon */}
          <svg 
            viewBox="0 0 60 80" 
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-10 md:w-14 h-auto"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Robotic head with glowing eye */}
            <rect x="20" y="5" width="20" height="18" rx="3" fill="currentColor" className="text-slate-700" />
            {/* Glowing red eye */}
            <circle cx="35" cy="14" r="3" className="fill-red-500 animate-pulse" />
            {/* Antenna */}
            <line x1="30" y1="5" x2="30" y2="0" stroke="currentColor" strokeWidth="2" className="text-slate-700" />
            <circle cx="30" cy="0" r="2" className="fill-red-400 animate-pulse" />
            {/* Mechanical body */}
            <rect x="22" y="25" width="16" height="25" rx="2" fill="currentColor" className="text-slate-600" />
            {/* Mechanical arms */}
            <rect x="8" y="28" width="12" height="6" rx="2" fill="currentColor" className="text-slate-600" />
            <rect x="40" y="28" width="12" height="6" rx="2" fill="currentColor" className="text-slate-600" />
            {/* Mechanical legs */}
            <rect x="23" y="52" width="6" height="20" rx="2" fill="currentColor" className="text-slate-600" />
            <rect x="31" y="52" width="6" height="20" rx="2" fill="currentColor" className="text-slate-600" />
          </svg>
          {/* Glow effect around AI */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-16 bg-red-500/20 blur-xl rounded-full" />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 min-h-screen flex flex-col items-center justify-center px-4 py-12">
        
        {/* Header */}
        <div className="text-center mb-8 fade-in">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-violet-300 text-sm tracking-widest uppercase font-medium">
              Countdown to
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-white glow-text mb-2">
            SINGULARITY
          </h1>
          <p className="text-slate-400 text-sm md:text-base max-w-md mx-auto">
            The moment when artificial intelligence surpasses human cognition
          </p>
        </div>

        {/* Main Countdown */}
        <div className="glass rounded-3xl px-8 md:px-16 py-10 md:py-14 mb-8 fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Clock className="w-5 h-5 text-violet-400" />
              <span className="text-slate-400 text-sm uppercase tracking-wider">
                Nearest Prediction: 2026
              </span>
            </div>
            
            <div className="count-pulse">
              <span className="font-display text-6xl md:text-8xl lg:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-purple-300 to-blue-300 glow-text">
                {display.value}
              </span>
            </div>
            
            <div className="text-slate-500 text-lg md:text-xl mt-2 uppercase tracking-widest">
              {display.label} Remaining
            </div>
          </div>

          {/* Toggle Switch */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className={`text-sm transition-colors ${!useMonths ? 'text-violet-300' : 'text-slate-500'}`}>
              Days
            </span>
            <button
              onClick={() => setUseMonths(!useMonths)}
              className={`toggle-btn ${useMonths ? 'active' : ''}`}
              aria-label="Toggle between days and months"
            >
              <span className="toggle-thumb" />
            </button>
            <span className={`text-sm transition-colors ${useMonths ? 'text-violet-300' : 'text-slate-500'}`}>
              Months
            </span>
          </div>
        </div>

        {/* Predictor Info */}
        <div className="text-center mb-10 fade-in" style={{ animationDelay: '0.4s' }}>
          <p className="text-slate-400 text-sm">
            Based on predictions by <span className="text-violet-300 font-medium">Dario Amodei</span> & <span className="text-violet-300 font-medium">Elon Musk</span>
          </p>
        </div>

        {/* Quote Section */}
        <div className="glass rounded-2xl px-6 md:px-10 py-6 max-w-2xl mx-auto mb-12 fade-in" style={{ animationDelay: '0.6s' }}>
          <div className="flex items-start gap-4">
            <Quote className="w-6 h-6 text-violet-400 flex-shrink-0 mt-1" />
            <div>
              <p className="text-slate-300 italic text-base md:text-lg leading-relaxed mb-3">
                "{randomQuote.text}"
              </p>
              <p className="text-slate-500 text-sm">
                — {randomQuote.author}
              </p>
            </div>
          </div>
        </div>

        {/* All Predictions */}
        <div className="w-full max-w-3xl fade-in" style={{ animationDelay: '0.8s' }}>
          <div className="flex items-center gap-3 mb-6">
            <Calendar className="w-5 h-5 text-violet-400" />
            <h2 className="font-display text-xl md:text-2xl font-semibold text-white">
              All Predictions
            </h2>
          </div>

          <div className="glass rounded-2xl overflow-hidden">
            <div className="max-h-80 overflow-y-auto">
              {predictions.map((pred, index) => (
                <div
                  key={`${pred.predictor}-${pred.year}-${index}`}
                  className="prediction-card px-5 py-4 border-b border-white/5 last:border-b-0"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/20 to-purple-600/20 flex items-center justify-center flex-shrink-0">
                        <span className="font-display text-lg font-bold text-violet-300">
                          {pred.year}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <User className="w-3.5 h-3.5 text-slate-500" />
                          <a 
                            href={pred.source}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white font-medium text-base hover:text-violet-300 transition-colors inline-flex items-center gap-1"
                          >
                            {pred.predictor}
                            <ExternalLink className="w-3 h-3 opacity-50" />
                          </a>
                        </div>
                        <p className="text-slate-500 text-sm mt-0.5">
                          {pred.role}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-slate-400 text-base italic">
                        {pred.note}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center fade-in" style={{ animationDelay: '1s' }}>
          <p className="text-slate-600 text-xs">
            The future is uncertain. Prepare accordingly.
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
