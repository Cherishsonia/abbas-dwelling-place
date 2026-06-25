import React, { useEffect } from "react";
import { motion } from "framer-motion";

export function AboutPage() {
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
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-[#D4AF37] mb-8 drop-shadow-[0_0_20px_rgba(212,175,55,0.3)]">Our Vision & Heart</h1>
          <p className="text-xl text-foreground/80 leading-relaxed font-light">
            We are more than a community; we are a dwelling place for the Spirit of God. Our vision is to see believers encounter the raw, transformative love of the Father, receive deep inner healing, and be equipped as disciples who carry the Kingdom into every sphere of life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto mt-20">
          <div className="bg-white/[0.02] border border-white/10 p-8 rounded-3xl text-center">
            <h3 className="text-2xl font-serif font-bold text-[#D4AF37] mb-4">Intimacy</h3>
            <p className="text-foreground/70 font-light leading-relaxed">Prioritizing the presence of God above all else through deep worship and prayer.</p>
          </div>
          <div className="bg-white/[0.02] border border-white/10 p-8 rounded-3xl text-center">
            <h3 className="text-2xl font-serif font-bold text-[#D4AF37] mb-4">Wholeness</h3>
            <p className="text-foreground/70 font-light leading-relaxed">Believing in total restoration of the soul, mind, and body through Christ.</p>
          </div>
          <div className="bg-white/[0.02] border border-white/10 p-8 rounded-3xl text-center">
            <h3 className="text-2xl font-serif font-bold text-[#D4AF37] mb-4">Impact</h3>
            <p className="text-foreground/70 font-light leading-relaxed">Equipping believers to naturally manifest the supernatural in their daily lives.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
