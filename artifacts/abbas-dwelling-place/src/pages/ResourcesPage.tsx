import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Book, Headphones, FileText, Send } from "lucide-react";

export function ResourcesPage() {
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
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-[#D4AF37] mb-8 drop-shadow-[0_0_20px_rgba(212,175,55,0.3)]">Spiritual Resources</h1>
          <p className="text-xl text-foreground/80 leading-relaxed font-light">
            Equip yourself for the journey. Access teachings, prayer guides, and materials designed to help you grow in intimacy with the Father.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
          <div className="bg-white/[0.02] border border-white/10 p-10 rounded-3xl text-center opacity-75">
            <Headphones className="w-12 h-12 text-[#D4AF37] mx-auto mb-6" />
            <h3 className="text-2xl font-serif font-bold text-white mb-4">Teaching Archive</h3>
            <p className="text-foreground/70 font-light mb-6">Deep dives into Scripture and Kingdom principles.</p>
            <span className="text-[#D4AF37] text-sm uppercase tracking-widest border border-[#D4AF37] px-4 py-1 rounded-full">Coming Soon</span>
          </div>
          <div className="bg-white/[0.02] border border-white/10 p-10 rounded-3xl text-center opacity-75">
            <Book className="w-12 h-12 text-[#D4AF37] mx-auto mb-6" />
            <h3 className="text-2xl font-serif font-bold text-white mb-4">Prayer Guides</h3>
            <p className="text-foreground/70 font-light mb-6">Structured guides for personal and corporate intercession.</p>
            <span className="text-[#D4AF37] text-sm uppercase tracking-widest border border-[#D4AF37] px-4 py-1 rounded-full">Coming Soon</span>
          </div>
          <div className="bg-white/[0.02] border border-white/10 p-10 rounded-3xl text-center opacity-75">
            <FileText className="w-12 h-12 text-[#D4AF37] mx-auto mb-6" />
            <h3 className="text-2xl font-serif font-bold text-white mb-4">Devotionals</h3>
            <p className="text-foreground/70 font-light mb-6">Daily reading materials to keep your spirit nourished.</p>
            <span className="text-[#D4AF37] text-sm uppercase tracking-widest border border-[#D4AF37] px-4 py-1 rounded-full">Coming Soon</span>
          </div>
        </div>

        <div className="max-w-3xl mx-auto bg-gradient-to-br from-[#6A1B9A]/30 to-[#050816] border border-[#D4AF37]/30 rounded-3xl p-10 text-center">
          <h3 className="text-3xl font-serif font-bold text-white mb-4">Get Resources Delivered</h3>
          <p className="text-foreground/80 font-light mb-8">Join our newsletter to receive teachings and devotionals directly in your inbox.</p>
          <a 
            href="https://forms.gle/eHHpxZjxUv2MjrZV7" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-[#050816] bg-[#D4AF37] rounded-full hover:bg-[#F5C542] transition-colors shadow-[0_0_20px_rgba(212,175,55,0.4)]"
          >
            Subscribe Now <Send className="ml-2 w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  );
}
