import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Shield, Sparkles } from "lucide-react";

export function RebirthInstitutePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <section className="pt-40 pb-24 relative overflow-hidden text-center px-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(106,27,154,0.2)_0%,transparent_70%)] pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto relative z-10"
        >
          <h2 className="text-[#D4AF37] font-bold tracking-widest uppercase mb-4">A Program of Abba's Dwelling Place</h2>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8 drop-shadow-[0_0_20px_rgba(106,27,154,0.5)]">Healing Hearts. Restoring Identity. Revealing Christ.</h1>
          <p className="text-xl text-foreground/80 font-light mb-12">A deeply immersive program designed for profound inner healing and deliverance.</p>
          <a 
            href="https://forms.gle/f7otdw9MuBkSAerv8" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-10 py-5 text-xl font-bold text-[#050816] bg-gradient-to-r from-[#D4AF37] to-[#F5C542] rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(212,175,55,0.6)]"
          >
            Start Your Rebirth Journey <ArrowRight className="ml-2 w-6 h-6" />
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
            className="mb-16 rounded-3xl overflow-hidden shadow-[0_0_60px_rgba(106,27,154,0.4)] border border-[#6A1B9A]/30"
          >
            <img
              src="/rebirth-butterfly.jpg"
              alt="Transformation and Rebirth — a butterfly emerging into the light"
              className="w-full h-72 md:h-[420px] object-cover object-center"
            />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/[0.03] p-10 rounded-3xl border border-white/5 hover:border-[#6A1B9A]/50 transition-colors">
              <Heart className="w-12 h-12 text-[#6A1B9A] mb-6" />
              <h3 className="text-2xl font-serif font-bold text-white mb-4">Inner Healing</h3>
              <p className="text-foreground/70 font-light">Unearthing and healing deep-seated wounds through the gentle power of the Holy Spirit.</p>
            </div>
            <div className="bg-white/[0.03] p-10 rounded-3xl border border-white/5 hover:border-[#6A1B9A]/50 transition-colors">
              <Shield className="w-12 h-12 text-[#6A1B9A] mb-6" />
              <h3 className="text-2xl font-serif font-bold text-white mb-4">Deliverance</h3>
              <p className="text-foreground/70 font-light">Breaking generational patterns and stepping into the fullness of freedom that Jesus paid for.</p>
            </div>
            <div className="bg-white/[0.03] p-10 rounded-3xl border border-white/5 hover:border-[#6A1B9A]/50 transition-colors">
              <Sparkles className="w-12 h-12 text-[#6A1B9A] mb-6" />
              <h3 className="text-2xl font-serif font-bold text-white mb-4">Identity Restoration</h3>
              <p className="text-foreground/70 font-light">Discovering and anchoring your true identity and worth in what the Father says about you.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 text-center px-6 bg-gradient-to-b from-[#080b1e] to-[#050816]">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif italic text-3xl md:text-4xl text-[#D4AF37] drop-shadow-md mb-6 leading-relaxed">
            "He has sent me to bind up the brokenhearted, to proclaim freedom for the captives and release from darkness for the prisoners."
          </h2>
          <p className="text-white tracking-widest uppercase font-semibold mb-12">Isaiah 61:1</p>
          <p className="text-xl text-white/70 font-light mb-10">
            Ready to walk into that freedom? Your journey begins with one step.
          </p>
          <a
            href="https://forms.gle/f7otdw9MuBkSAerv8"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-10 py-5 text-xl font-bold text-[#050816] bg-gradient-to-r from-[#D4AF37] to-[#F5C542] rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(212,175,55,0.6)]"
          >
            Start Your Rebirth Journey <ArrowRight className="ml-2 w-6 h-6" />
          </a>
        </div>
      </section>
    </div>
  );
}
