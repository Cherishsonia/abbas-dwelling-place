import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Flame, Users, BookOpen, Star } from "lucide-react";
import { Link } from "wouter";

export function HomePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const steps = [
    { title: "Encounter God", desc: "Step into His transforming presence", icon: Flame },
    { title: "Experience Healing", desc: "Healing Hearts. Restoring Identity. Revealing Christ.", icon: Heart },
    { title: "Grow Through Discipleship", desc: "Rooted in His Presence. Established in His Word.", icon: BookOpen },
    { title: "Live as a Kingdom Disciple", desc: "Carry His presence into every sphere of life", icon: Star },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden pt-24 pb-16">
        <div className="absolute inset-0 bg-[#050816] z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.15)_0%,transparent_60%)] animate-pulse opacity-80" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[radial-gradient(circle,rgba(106,27,154,0.2)_0%,transparent_70%)] rounded-full mix-blend-screen" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[radial-gradient(circle,rgba(212,175,55,0.15)_0%,transparent_70%)] rounded-full mix-blend-screen" />
        </div>

        <div className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center">
          <motion.img 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            src="/logo.jpeg" 
            alt="Abba's Dwelling Place" 
            className="w-48 h-48 md:w-56 md:h-56 rounded-full object-cover mb-8 shadow-[0_0_40px_rgba(212,175,55,0.6)] border-2 border-[#D4AF37]/50" 
          />
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F5C542] to-[#D4AF37] mb-6 drop-shadow-[0_0_20px_rgba(212,175,55,0.4)]"
          >
            Welcome Home to <br className="hidden md:block"/> God's Presence
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="max-w-3xl mx-auto text-lg md:text-2xl text-foreground/80 leading-relaxed mb-12 font-light"
          >
            A place of encounter, healing, discipleship, and transformation where believers grow in intimacy with the Father and become carriers of His presence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full sm:w-auto"
          >
            <a 
              href="https://forms.gle/f7otdw9MuBkSAerv8" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center w-full sm:w-auto px-8 py-5 text-lg font-bold text-[#050816] bg-gradient-to-r from-[#D4AF37] to-[#F5C542] rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_0_25px_rgba(212,175,55,0.5)]"
            >
              Start Your Rebirth Journey <ArrowRight className="ml-2 w-5 h-5" />
            </a>
            <a 
              href="https://t.me/+ikUx5LEm6BU1ODI0" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center w-full sm:w-auto px-8 py-5 text-lg font-bold text-[#D4AF37] bg-transparent border-2 border-[#D4AF37]/50 rounded-full hover:bg-[#D4AF37]/10 transition-colors duration-300"
            >
              Join Dwellers Community <Users className="ml-2 w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Scripture Banner */}
      <section className="bg-gradient-to-r from-[#6A1B9A]/20 via-[#D4AF37]/10 to-[#6A1B9A]/20 py-12 border-y border-[#D4AF37]/20">
        <div className="container mx-auto px-6 text-center">
          <p className="font-serif italic text-2xl md:text-3xl text-foreground/90 max-w-4xl mx-auto drop-shadow-md">
            "Lord, I love the house where you live, the place where your glory dwells."
          </p>
          <p className="mt-4 text-[#D4AF37] tracking-widest uppercase text-sm font-semibold">Psalm 26:8</p>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-24 bg-[#050816] relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#D4AF37] mb-6">Our Foundation</h2>
            <p className="text-xl text-foreground/70 font-light max-w-3xl mx-auto">The core pillars that define our ministry and approach to spiritual growth.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
            {[
              { icon: Flame, title: "Encounter", desc: "Experience the tangible presence and glory of God through deep, intimate worship and prayer." },
              { icon: Heart, title: "Healing", desc: "Find restoration for your soul as the Father's love heals past wounds and breaks chains." },
              { icon: BookOpen, title: "Discipleship", desc: "Grow in the Word and be equipped to live a victorious, purpose-driven life in Christ." }
            ].map((pillar, i) => (
              <motion.div 
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="p-10 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-[#D4AF37]/50 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] transition-all duration-500 group text-center"
              >
                <div className="mx-auto w-20 h-20 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-[#D4AF37]/20 transition-all duration-500">
                  <pillar.icon className="w-10 h-10 text-[#D4AF37]" />
                </div>
                <h3 className="text-3xl font-serif font-bold text-foreground mb-4">{pillar.title}</h3>
                <p className="text-foreground/70 leading-relaxed font-light text-lg">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ministry Journey - KEY FEATURE */}
      <section className="py-32 relative bg-[#080b1e]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(106,27,154,0.1)_0%,transparent_100%)]" />
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-[#D4AF37] mb-6 drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]">The Ministry Journey</h2>
            <p className="text-[#F5C542] font-semibold tracking-widest uppercase text-lg">A path of transformation</p>
          </motion.div>

          <div className="relative max-w-6xl mx-auto">
            {/* Connecting Line (Desktop) */}
            <div className="absolute top-24 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent hidden lg:block" />
            
            <div className="grid lg:grid-cols-4 gap-12 lg:gap-8">
              {steps.map((step, i) => (
                <motion.div 
                  key={step.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.2 }}
                  className="relative flex flex-col items-center text-center group"
                >
                  <div className="w-12 h-12 rounded-full bg-[#6A1B9A] text-white flex items-center justify-center font-bold text-xl mb-6 shadow-[0_0_15px_rgba(106,27,154,0.5)] z-20">
                    {i + 1}
                  </div>
                  <div className="w-28 h-28 rounded-full bg-[#050816] border-2 border-[#D4AF37]/40 flex items-center justify-center mb-8 shadow-[0_0_20px_rgba(212,175,55,0.2)] group-hover:border-[#D4AF37] group-hover:shadow-[0_0_30px_rgba(106,27,154,0.6)] transition-all duration-500 z-10 bg-gradient-to-br from-[#050816] to-[#080b1e]">
                    <step.icon className="w-12 h-12 text-[#D4AF37] group-hover:text-[#F5C542] group-hover:scale-110 transition-all duration-500" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-foreground mb-4">{step.title}</h3>
                  <p className="text-lg text-foreground/70 font-light">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-20 flex flex-col sm:flex-row justify-center items-center gap-6"
          >
            <Link href="/rebirth-institute" className="w-full sm:w-auto px-8 py-4 text-lg font-bold text-white bg-[#6A1B9A] rounded-full hover:bg-[#8E44AD] transition-colors shadow-[0_0_20px_rgba(106,27,154,0.4)] text-center">
              Explore Rebirth Institute
            </Link>
            <Link href="/dwellers-discipleship" className="w-full sm:w-auto px-8 py-4 text-lg font-bold text-[#050816] bg-[#D4AF37] rounded-full hover:bg-[#F5C542] transition-colors shadow-[0_0_20px_rgba(212,175,55,0.4)] text-center">
              Discover Dwellers Discipleship
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonies Preview */}
      <section className="py-24 bg-[#050816]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#D4AF37] mb-6">Lives Transformed</h2>
            <p className="text-xl text-foreground/70 font-light max-w-2xl mx-auto">Witness the power of God's love moving through our community.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white/[0.03] p-8 rounded-3xl border border-white/5 relative">
                <div className="text-[#D4AF37] text-6xl font-serif absolute top-4 left-6 opacity-20">"</div>
                <p className="text-foreground/80 relative z-10 italic font-light leading-relaxed mb-6 mt-4">
                  "The Rebirth Institute opened my eyes to the depth of the Father's love. I found healing for wounds I didn't even know I carried."
                </p>
                <p className="text-[#D4AF37] font-semibold tracking-wider">— Community Member</p>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <a href="https://t.me/dwellerstestimony" target="_blank" rel="noopener noreferrer" className="inline-flex items-center font-bold text-[#D4AF37] hover:text-[#F5C542] transition-colors text-lg group">
              Read More Testimonies <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* Newsletter Banner */}
      <section className="py-24 bg-gradient-to-br from-[#6A1B9A]/80 to-[#050816] relative overflow-hidden border-t border-[#D4AF37]/20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1548625361-ec84b3ec0150?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 drop-shadow-lg">Stay Connected to the Vision</h2>
          <p className="text-xl text-white/80 font-light max-w-2xl mx-auto mb-10">Sign up for our newsletter to receive spiritual insights, ministry updates, and devotionals.</p>
          <a 
            href="https://forms.gle/eHHpxZjxUv2MjrZV7" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block px-10 py-5 text-xl font-bold text-[#050816] bg-gradient-to-r from-[#D4AF37] to-[#F5C542] rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(212,175,55,0.6)]"
          >
            Join Our Newsletter
          </a>
        </div>
      </section>
    </div>
  );
}
