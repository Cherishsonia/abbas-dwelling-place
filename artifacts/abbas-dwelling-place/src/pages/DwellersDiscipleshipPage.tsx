import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Users, Zap, Anchor } from "lucide-react";

export function DwellersDiscipleshipPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <section className="pt-40 pb-24 relative overflow-hidden text-center px-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.15)_0%,transparent_70%)] pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto relative z-10"
        >
          <h2 className="text-[#F5C542] font-bold tracking-widest uppercase mb-4">A Community of Kingdom Carriers</h2>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8 drop-shadow-[0_0_20px_rgba(212,175,55,0.4)]">Rooted in His Presence. Established in His Word.</h1>
          <p className="text-xl text-foreground/80 font-light mb-12">A vibrant, hungry community committed to growing in the Word, prayer, and kingdom lifestyle.</p>
          <a 
            href="https://t.me/+ikUx5LEm6BU1ODI0" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-10 py-5 text-xl font-bold text-[#050816] bg-gradient-to-r from-[#D4AF37] to-[#F5C542] rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(212,175,55,0.6)]"
          >
            Join Dwellers Discipleship <ArrowRight className="ml-2 w-6 h-6" />
          </a>
        </motion.div>
      </section>

      <section className="py-24 bg-[#080b1e]">
        <div className="container mx-auto px-6 max-w-6xl">
          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="mb-16 rounded-3xl overflow-hidden shadow-[0_0_60px_rgba(212,175,55,0.3)] border border-[#D4AF37]/20"
          >
            <img
              src="/discipleship-study.jpg"
              alt="Believers gathered around the Word — Dwellers Discipleship"
              className="w-full h-72 md:h-[420px] object-cover object-top"
            />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="bg-white/[0.03] p-8 rounded-3xl border border-white/5 hover:border-[#D4AF37]/50 transition-colors">
              <BookOpen className="w-10 h-10 text-[#D4AF37] mb-6" />
              <h3 className="text-xl font-serif font-bold text-white mb-3">Word Immersion</h3>
              <p className="text-foreground/70 font-light text-sm">Deep, systematic study of Scripture to build a solid theological foundation.</p>
            </div>
            <div className="bg-white/[0.03] p-8 rounded-3xl border border-white/5 hover:border-[#D4AF37]/50 transition-colors">
              <Zap className="w-10 h-10 text-[#D4AF37] mb-6" />
              <h3 className="text-xl font-serif font-bold text-white mb-3">Spiritual Gifts</h3>
              <p className="text-foreground/70 font-light text-sm">Learning to hear God's voice and steward spiritual gifts responsibly.</p>
            </div>
            <div className="bg-white/[0.03] p-8 rounded-3xl border border-white/5 hover:border-[#D4AF37]/50 transition-colors">
              <Users className="w-10 h-10 text-[#D4AF37] mb-6" />
              <h3 className="text-xl font-serif font-bold text-white mb-3">Accountability</h3>
              <p className="text-foreground/70 font-light text-sm">Walking together in transparency and mutual encouragement.</p>
            </div>
            <div className="bg-white/[0.03] p-8 rounded-3xl border border-white/5 hover:border-[#D4AF37]/50 transition-colors">
              <Anchor className="w-10 h-10 text-[#D4AF37] mb-6" />
              <h3 className="text-xl font-serif font-bold text-white mb-3">Kingdom Lifestyle</h3>
              <p className="text-foreground/70 font-light text-sm">Translating spiritual truth into practical daily living and influence.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 text-center px-6">
        <h2 className="font-serif italic text-3xl md:text-4xl text-[#D4AF37] max-w-4xl mx-auto drop-shadow-md mb-6">
          "They devoted themselves to the apostles' teaching and to fellowship, to the breaking of bread and to prayer."
        </h2>
        <p className="text-white tracking-widest uppercase font-semibold">Acts 2:42</p>
      </section>
    </div>
  );
}
