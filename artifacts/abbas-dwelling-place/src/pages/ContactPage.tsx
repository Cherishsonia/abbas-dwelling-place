import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Send, Mail } from "lucide-react";

export function ContactPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <section className="pt-40 pb-24 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-[#D4AF37] mb-8 drop-shadow-[0_0_20px_rgba(212,175,55,0.3)]">Get in Touch</h1>
          <p className="text-xl text-foreground/80 font-light mb-12">
            Have questions, need prayer, or want to learn more? We are here to connect with you.
          </p>
        </motion.div>
      </section>

      <section className="pb-24">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <a 
                href="https://wa.me/2347073156683" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center p-6 bg-white/[0.03] border border-white/10 rounded-2xl hover:border-[#25D366] transition-colors group"
              >
                <div className="w-14 h-14 bg-[#25D366]/20 text-[#25D366] flex items-center justify-center rounded-full mr-6 group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">WhatsApp Chat</h3>
                  <p className="text-foreground/60 text-sm">Fastest way to reach our team</p>
                </div>
              </a>

              <a 
                href="https://t.me/+ikUx5LEm6BU1ODI0" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center p-6 bg-white/[0.03] border border-white/10 rounded-2xl hover:border-[#2AABEE] transition-colors group"
              >
                <div className="w-14 h-14 bg-[#2AABEE]/20 text-[#2AABEE] flex items-center justify-center rounded-full mr-6 group-hover:scale-110 transition-transform">
                  <Send className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Telegram Community</h3>
                  <p className="text-foreground/60 text-sm">Join the public group</p>
                </div>
              </a>

              <a 
                href="https://forms.gle/eHHpxZjxUv2MjrZV7" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center p-6 bg-white/[0.03] border border-white/10 rounded-2xl hover:border-[#D4AF37] transition-colors group"
              >
                <div className="w-14 h-14 bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center rounded-full mr-6 group-hover:scale-110 transition-transform">
                  <Mail className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Newsletter</h3>
                  <p className="text-foreground/60 text-sm">Subscribe to updates</p>
                </div>
              </a>
            </div>

            <div className="bg-gradient-to-br from-[#6A1B9A]/30 to-[#050816] p-12 rounded-3xl border border-[#D4AF37]/20 text-center flex flex-col justify-center h-full">
              <h2 className="font-serif italic text-3xl text-[#D4AF37] drop-shadow-md mb-6 leading-relaxed">
                "The Lord bless you and keep you; the Lord make his face shine on you and be gracious to you."
              </h2>
              <p className="text-white tracking-widest uppercase font-semibold">Numbers 6:24-25</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
