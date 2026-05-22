import { useState } from "react";
import { Camera, ArrowLeft, ArrowRight, Image as ImageIcon, Circle, CheckCircle, ShieldAlert } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const IMAGE_ASSETS = [
  {
    path: "/input_file_0.png",
    fallbackColor: "from-blue-600/20 to-indigo-600/30",
    title: "Official Academic Profile",
    description: "Parth Dhanaji Bankar — First-year BTech student in AI & Data Science.",
    tag: "PORTRAIT"
  },
  {
    path: "/input_file_1.png",
    fallbackColor: "from-purple-600/20 to-pink-600/30",
    title: "Vathar Campus Session",
    description: "Standing proud near Ashokrao Mane Group of Institutions.",
    tag: "CAMPUS"
  },
  {
    path: "/input_file_2.png",
    fallbackColor: "from-emerald-600/20 to-teal-600/30",
    title: "Leaning on Karizma Bike",
    description: "Parth finding creative inspiration on outdoor trails with his motorcycle.",
    tag: "OUTDOOR"
  },
  {
    path: "/input_file_3.png",
    fallbackColor: "from-cyan-600/20 to-blue-600/30",
    title: "Technical Lead Attitude",
    description: "Focused engineering student representative during workshop debates.",
    tag: "TECHNICAL"
  },
  {
    path: "/input_file_4.png",
    fallbackColor: "from-amber-600/20 to-rose-600/30",
    title: "Motorcycle Adventure",
    description: "Riding active paths; symbolizing Parth's swift adaptation and progress.",
    tag: "EXPLORE"
  }
];

export default function ImageGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({});

  const handleImageError = (index: number) => {
    setImageErrors((prev) => ({ ...prev, [index]: true }));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % IMAGE_ASSETS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + IMAGE_ASSETS.length) % IMAGE_ASSETS.length);
  };

  const current = IMAGE_ASSETS[activeIndex];
  const isFailed = imageErrors[activeIndex];

  return (
    <div id="visual-showcase" className="p-6 bg-slate-900/50 border border-white/5 rounded-2xl glow-card backdrop-blur-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-3">
        <div className="w-2 h-2 rounded-full bg-sky-500 shadow-[0_0_8px_#38bdf8]"></div>
      </div>

      <div className="flex items-center justify-between mb-5 pr-6">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-sky-500/10 border border-sky-500/30 rounded-lg text-sky-400">
            <Camera className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-display font-medium text-white tracking-wide">
              Parth Bankar in Focus
            </h3>
            <p className="text-[10px] text-slate-400 font-sans">
              Personal photographs and visual timeline
            </p>
          </div>
        </div>
        <span className="text-[10px] font-mono bg-sky-500/10 text-sky-400 border border-sky-500/30 rounded-md px-2.5 py-1">
          IMAGE {activeIndex + 1}/{IMAGE_ASSETS.length}
        </span>
      </div>

      {/* Main Image Stage */}
      <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-950 border border-white/5 flex items-center justify-center group">
        <AnimatePresence mode="wait">
          {!isFailed ? (
            <motion.img
              key={current.path}
              src={current.path}
              alt={current.title}
              onError={() => handleImageError(activeIndex)}
              referrerPolicy="no-referrer"
              initial={{ scale: 1.05, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full h-full object-cover"
            />
          ) : (
            /* Cybernetic fallback vector if user hasn't completed mock image configuration */
            <motion.div
              key={`fallback-${activeIndex}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={`w-full h-full bg-gradient-to-br ${current.fallbackColor} flex flex-col justify-end p-8 relative overflow-hidden`}
            >
              <div className="absolute inset-0 cyber-grid opacity-[0.12] pointer-events-none"></div>
              <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-slate-900/80 border border-white/10 rounded-full px-3 py-1 text-[10px] font-mono text-sky-400">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>STANDBY NODE</span>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-sky-400 mb-6">
                <ImageIcon className="w-8 h-8" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Tag */}
        <div className="absolute top-4 left-4 bg-slate-900 border border-white/10 rounded-md px-2.5 py-1 text-[9px] font-mono text-slate-300 font-bold tracking-wider">
          {current.tag}
        </div>

        {/* Carousel Overlay Nav Buttons */}
        <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full bg-slate-900 border border-white/10 hover:border-sky-500 text-slate-400 hover:text-white flex items-center justify-center pointer-events-auto cursor-pointer shadow-lg backdrop-blur"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-full bg-slate-900 border border-white/10 hover:border-sky-500 text-slate-400 hover:text-white flex items-center justify-center pointer-events-auto cursor-pointer shadow-lg backdrop-blur"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Frame details info panel */}
      <div className="mt-4 p-4 bg-slate-800/40 border border-white/5 rounded-xl">
        <h4 className="text-xs font-display font-semibold text-white">
          {current.title}
        </h4>
        <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
          {current.description}
        </p>
      </div>

      {/* Thumbnails Navigation Grid */}
      <div className="mt-4 flex items-center justify-between gap-2.5">
        <div className="flex gap-1.5">
          {IMAGE_ASSETS.map((asset, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`relative rounded-md overflow-hidden bg-slate-950 border transition-all h-[36px] w-[50px] cursor-pointer ${
                activeIndex === idx
                  ? "border-sky-500 ring-1 ring-sky-500"
                  : "border-white/5 hover:border-slate-700"
              }`}
            >
              {!imageErrors[idx] ? (
                <img
                  src={asset.path}
                  alt={asset.title}
                  onError={() => handleImageError(idx)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-75 hover:opacity-100"
                />
              ) : (
                <div className={`w-full h-full bg-gradient-to-br ${asset.fallbackColor} opacity-75 hover:opacity-100`}></div>
              )}
            </button>
          ))}
        </div>

        {/* Direct Bullet Indicator */}
        <div className="flex gap-1 hidden sm:flex">
          {IMAGE_ASSETS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className="p-0.5 cursor-pointer"
            >
              {activeIndex === idx ? (
                <CheckCircle className="w-2.5 h-2.5 text-blue-400" />
              ) : (
                <Circle className="w-2.5 h-2.5 text-zinc-600" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
