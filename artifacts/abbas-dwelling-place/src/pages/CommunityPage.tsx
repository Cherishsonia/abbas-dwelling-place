import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { MessageCircle, MessageSquare, Send } from "lucide-react";

export function CommunityPage() {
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
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-[#D4AF37] mb-8 drop-shadow-[0_0_20px_rgba(212,175,55,0.3)]">Connect With Us</h1>
          <p className="text-xl text-foreground/80 leading-relaxed font-light">
            We are meant to walk this journey together. Find your place in our community spaces.
          </p>
        </motion.div>

        {/* Community Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="max-w-4xl mx-auto mb-16 rounded-3xl overflow-hidden shadow-[0_0_60px_rgba(212,175,55,0.25)] border border-[#D4AF37]/20"
        >
          <img
            src="/community-gathering.jpg"
            alt="The Abba's Dwelling Place community gathered in worship"
            className="w-full h-72 md:h-[400px] object-cover object-top"
          />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <a 
            href="https://t.me/+ikUx5LEm6BU1ODI0" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-white/[0.03] border border-white/10 hover:border-[#D4AF37] hover:shadow-[0_0_30px_rgba(212,175,55,0.2)] p-10 rounded-3xl text-center transition-all duration-300 group block"
          >
            <div className="mx-auto w-20 h-20 bg-[#2AABEE]/10 text-[#2AABEE] flex items-center justify-center rounded-full mb-6 group-hover:scale-110 transition-transform">
              <Send className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-white mb-4">Telegram Community</h3>
            <p className="text-foreground/70 font-light">Join the main Dwellers Discipleship group for daily interaction and updates.</p>
          </a>

          <a 
            href="https://t.me/dwellerstestimony" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-white/[0.03] border border-white/10 hover:border-[#D4AF37] hover:shadow-[0_0_30px_rgba(212,175,55,0.2)] p-10 rounded-3xl text-center transition-all duration-300 group block"
          >
            <div className="mx-auto w-20 h-20 bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center rounded-full mb-6 group-hover:scale-110 transition-transform">
              <MessageSquare className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-white mb-4">Testimonies Channel</h3>
            <p className="text-foreground/70 font-light">Read and share stories of God's transforming power in our midst.</p>
          </a>

          <a 
            href="https://wa.me/2347073156683" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-white/[0.03] border border-white/10 hover:border-[#D4AF37] hover:shadow-[0_0_30px_rgba(212,175,55,0.2)] p-10 rounded-3xl text-center transition-all duration-300 group block"
          >
            <div className="mx-auto w-20 h-20 bg-[#25D366]/10 text-[#25D366] flex items-center justify-center rounded-full mb-6 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-white mb-4">WhatsApp Support</h3>
            <p className="text-foreground/70 font-light">Reach out directly for prayer, guidance, or questions about the ministry.</p>
          </a>
        </div>
      </div>
    </div>
  );
}
