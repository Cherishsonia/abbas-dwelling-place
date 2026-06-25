import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Video } from "lucide-react";

export function EventsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-[#D4AF37] mb-8 drop-shadow-[0_0_20px_rgba(212,175,55,0.3)]">Upcoming Gatherings</h1>
          <p className="text-xl text-foreground/80 leading-relaxed font-light">
            Join us in His presence. Our gatherings are times of deep worship, prophetic ministry, and teaching.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Event 1 */}
          <div className="bg-[#080b1e] border border-white/10 rounded-3xl overflow-hidden hover:border-[#D4AF37]/50 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] transition-all duration-300">
            <div className="h-48 bg-gradient-to-br from-[#6A1B9A]/40 to-[#050816] flex items-center justify-center border-b border-white/5">
               <Calendar className="w-16 h-16 text-[#D4AF37] opacity-80" />
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-serif font-bold text-white mb-2">Night of Encounter</h3>
              <div className="flex items-center text-foreground/60 text-sm mb-4">
                <Video className="w-4 h-4 mr-2" /> Virtual Gathering
              </div>
              <p className="text-foreground/70 font-light mb-6">Extended worship, waiting on the Lord, and corporate prayer.</p>
              <a href="https://t.me/+ikUx5LEm6BU1ODI0" target="_blank" rel="noopener noreferrer" className="text-[#D4AF37] font-bold hover:underline">Get Details →</a>
            </div>
          </div>

          {/* Event 2 */}
          <div className="bg-[#080b1e] border border-white/10 rounded-3xl overflow-hidden hover:border-[#D4AF37]/50 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] transition-all duration-300">
            <div className="h-48 bg-gradient-to-br from-[#D4AF37]/20 to-[#050816] flex items-center justify-center border-b border-white/5">
               <Calendar className="w-16 h-16 text-[#D4AF37] opacity-80" />
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-serif font-bold text-white mb-2">Healing Prayer Night</h3>
              <div className="flex items-center text-foreground/60 text-sm mb-4">
                <Video className="w-4 h-4 mr-2" /> Virtual Gathering
              </div>
              <p className="text-foreground/70 font-light mb-6">Specific focus on physical and emotional healing prayer.</p>
              <a href="https://t.me/+ikUx5LEm6BU1ODI0" target="_blank" rel="noopener noreferrer" className="text-[#D4AF37] font-bold hover:underline">Get Details →</a>
            </div>
          </div>

          {/* Event 3 */}
          <div className="bg-[#080b1e] border border-white/10 rounded-3xl overflow-hidden hover:border-[#D4AF37]/50 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] transition-all duration-300">
            <div className="h-48 bg-gradient-to-br from-[#080b1e] to-[#6A1B9A]/30 flex items-center justify-center border-b border-white/5">
               <Calendar className="w-16 h-16 text-[#D4AF37] opacity-80" />
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-serif font-bold text-white mb-2">Kingdom Workshop</h3>
              <div className="flex items-center text-foreground/60 text-sm mb-4">
                <MapPin className="w-4 h-4 mr-2" /> TBA
              </div>
              <p className="text-foreground/70 font-light mb-6">Practical teaching on applying Kingdom principles in daily life.</p>
              <a href="https://t.me/+ikUx5LEm6BU1ODI0" target="_blank" rel="noopener noreferrer" className="text-[#D4AF37] font-bold hover:underline">Get Details →</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
