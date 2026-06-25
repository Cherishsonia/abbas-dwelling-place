import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, Heart, Flame, Users, BookOpen, Anchor, MapPin, Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Rebirth Institute", href: "#rebirth" },
  { name: "Dwellers Discipleship", href: "#dwellers" },
  { name: "Events", href: "#events" },
  { name: "Resources", href: "#resources" },
  { name: "Community", href: "#dwellers" },
  { name: "Testimonies", href: "#testimonies" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-background/90 backdrop-blur-md border-b border-white/5 py-4" : "bg-transparent py-6"}`}>
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#home" className="text-xl md:text-2xl font-serif font-bold text-primary tracking-wide">
          Abba's Dwelling Place
        </a>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm text-foreground/80 hover:text-primary transition-colors uppercase tracking-widest">
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Nav Toggle */}
        <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-background border-b border-white/10 shadow-2xl py-6 flex flex-col items-center space-y-6 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-lg text-foreground hover:text-primary transition-colors font-serif"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-background z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.15)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1548625361-ec84b3ec0150?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#F5C542] to-primary mb-6 drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]">
            Welcome Home to <br className="hidden md:block"/> God's Presence
          </h1>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-foreground/80 leading-relaxed mb-10 font-light">
            A place of encounter, healing, discipleship, and transformation where believers grow in intimacy with the Father and become carriers of His presence.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button asChild size="lg" className="bg-primary hover:bg-[#F5C542] text-background font-semibold px-8 py-6 text-lg w-full sm:w-auto shadow-[0_0_20px_rgba(212,175,55,0.4)]">
            <a href="https://forms.gle/f7otdw9MuBkSAerv8" target="_blank" rel="noopener noreferrer">
              Explore Rebirth Institute <ArrowRight className="ml-2 w-5 h-5" />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="border-primary/50 text-primary hover:bg-primary/10 px-8 py-6 text-lg w-full sm:w-auto">
            <a href="https://t.me/+ikUx5LEm6BU1ODI0" target="_blank" rel="noopener noreferrer">
              Join Dwellers Community <Users className="ml-2 w-5 h-5" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-background">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-1/2 bg-[radial-gradient(ellipse_at_right,rgba(106,27,154,0.15),transparent_70%)]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8">Our Heart & Vision</h2>
          <p className="text-xl text-foreground/80 leading-relaxed font-light">
            We are more than a community; we are a dwelling place for the Spirit of God. Our vision is to see believers encounter the raw, transformative love of the Father, receive deep inner healing, and be equipped as disciples who carry the Kingdom into every sphere of life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {[
            { icon: Flame, title: "Encounter", desc: "Experience the tangible presence and glory of God through deep, intimate worship and prayer." },
            { icon: Heart, title: "Healing", desc: "Find restoration for your soul as the Father's love heals past wounds and breaks chains." },
            { icon: Anchor, title: "Discipleship", desc: "Grow in the Word and be equipped to live a victorious, purpose-driven life in Christ." }
          ].map((pillar, i) => (
            <motion.div 
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-primary/30 transition-colors group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <pillar.icon className="w-12 h-12 text-primary mb-6" />
              <h3 className="text-2xl font-serif font-bold text-foreground mb-4">{pillar.title}</h3>
              <p className="text-foreground/70 leading-relaxed">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Journey() {
  const steps = [
    { title: "Encounter God", desc: "Step into His presence", icon: Flame },
    { title: "Experience Healing", desc: "Rebirth Institute", icon: Heart },
    { title: "Grow Through Discipleship", desc: "Dwellers Discipleship", icon: BookOpen },
    { title: "Live as a Kingdom Disciple", desc: "Impact your world", icon: Users },
  ];

  return (
    <section className="py-32 relative bg-[#03050a]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(106,27,154,0.1)_0%,transparent_100%)]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">The Ministry Journey</h2>
          <p className="text-foreground/70 font-light tracking-wider uppercase text-sm">A path of transformation</p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent hidden md:block -translate-y-1/2" />
          
          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div 
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="w-20 h-20 rounded-full bg-background border border-primary/40 flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(106,27,154,0.3)] relative z-10 group hover:scale-110 transition-transform duration-500">
                  <step.icon className="w-8 h-8 text-primary group-hover:text-[#F5C542] transition-colors" />
                </div>
                <h3 className="text-xl font-serif font-bold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-foreground/60">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function RebirthInstitute() {
  return (
    <section id="rebirth" className="py-32 relative overflow-hidden">
      <div className="absolute left-0 top-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_left,rgba(106,27,154,0.15),transparent_60%)] pointer-events-none" />
      
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <div className="inline-block px-4 py-1.5 rounded-full border border-primary/30 text-primary text-xs uppercase tracking-widest font-semibold mb-6">
              Program
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">Rebirth Institute</h2>
            <p className="text-lg text-foreground/80 leading-relaxed font-light mb-8">
              A deeply immersive program designed for profound inner healing and deliverance. We walk alongside you as you unearth deep-seated wounds, break generational patterns, and discover your true identity in Christ. Step into the fullness of freedom that Jesus paid for.
            </p>
            <Button asChild size="lg" className="bg-[#6A1B9A] hover:bg-[#8E44AD] text-white px-8 py-6 text-lg shadow-[0_0_20px_rgba(106,27,154,0.4)]">
              <a href="https://forms.gle/f7otdw9MuBkSAerv8" target="_blank" rel="noopener noreferrer">
                Apply to Rebirth Institute
              </a>
            </Button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 w-full"
          >
            <div className="aspect-square rounded-full border border-white/10 relative flex items-center justify-center overflow-hidden">
              <div className="absolute inset-4 rounded-full border border-primary/20 animate-[spin_60s_linear_infinite]" />
              <div className="absolute inset-12 rounded-full border border-[#6A1B9A]/30 animate-[spin_40s_linear_infinite_reverse]" />
              <Heart className="w-24 h-24 text-primary opacity-80" strokeWidth={1} />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(106,27,154,0.2)_0%,transparent_60%)]" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function DwellersDiscipleship() {
  return (
    <section id="dwellers" className="py-32 relative bg-[#03050a]">
      <div className="absolute right-0 top-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_right,rgba(212,175,55,0.1),transparent_60%)] pointer-events-none" />
      
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row-reverse items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <div className="inline-block px-4 py-1.5 rounded-full border border-primary/30 text-primary text-xs uppercase tracking-widest font-semibold mb-6">
              Community
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">Dwellers Discipleship</h2>
            <p className="text-lg text-foreground/80 leading-relaxed font-light mb-8">
              A vibrant, hungry community of believers committed to growing in the Word, prayer, and kingdom lifestyle. Here, we don't just learn about God; we learn how to walk with Him daily. Join a family that pushes you toward your divine destiny.
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-[#F5C542] text-background font-semibold px-8 py-6 text-lg shadow-[0_0_20px_rgba(212,175,55,0.4)]">
              <a href="https://t.me/+ikUx5LEm6BU1ODI0" target="_blank" rel="noopener noreferrer">
                Join Dwellers Discipleship
              </a>
            </Button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 w-full"
          >
            <div className="aspect-[4/3] rounded-2xl bg-white/[0.02] border border-white/5 relative overflow-hidden p-8 flex flex-col justify-center">
              <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/20 blur-[100px] rounded-full" />
              <BookOpen className="w-16 h-16 text-primary mb-6" />
              <blockquote className="font-serif text-2xl md:text-3xl text-foreground italic leading-relaxed">
                "They devoted themselves to the apostles' teaching and to fellowship, to the breaking of bread and to prayer."
                <footer className="text-sm text-primary font-sans not-italic mt-4 uppercase tracking-widest">— Acts 2:42</footer>
              </blockquote>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Testimonies() {
  return (
    <section id="testimonies" className="py-32 relative">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <MessageCircle className="w-12 h-12 text-primary mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">Stories of Encounter</h2>
          <p className="text-lg text-foreground/80 leading-relaxed font-light mb-10">
            God is moving powerfully in our midst. Read the raw, unfiltered testimonies of lives changed, bodies healed, and minds restored through the power of the Holy Spirit.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10 px-8 py-6 text-lg">
              <a href="https://t.me/dwellerstestimony" target="_blank" rel="noopener noreferrer">
                Read Testimonies
              </a>
            </Button>
            <Button asChild size="lg" className="bg-white/10 hover:bg-white/20 text-white px-8 py-6 text-lg backdrop-blur-sm">
              <a href="https://t.me/dwellerstestimony" target="_blank" rel="noopener noreferrer">
                Share Yours
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Events() {
  return (
    <section id="events" className="py-32 relative bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">Upcoming Gatherings</h2>
          <p className="text-foreground/70 font-light tracking-wider uppercase text-sm">Join us in His presence</p>
        </div>
        <div className="max-w-4xl mx-auto bg-white/[0.02] border border-white/5 rounded-2xl p-8 md:p-12 text-center">
          <Flame className="w-12 h-12 text-primary mx-auto mb-6 opacity-80" />
          <h3 className="text-2xl font-serif font-bold text-foreground mb-4">Worship & Encounter Nights</h3>
          <p className="text-foreground/70 leading-relaxed font-light mb-8">
            Our regular gatherings are times of deep worship, prophetic ministry, and teaching. We believe in creating space for the Holy Spirit to move freely. Details for upcoming physical and virtual gatherings are shared within our community channels.
          </p>
          <Button asChild variant="outline" className="border-primary/50 text-primary hover:bg-primary/10">
            <a href="https://t.me/+ikUx5LEm6BU1ODI0" target="_blank" rel="noopener noreferrer">
              Get Event Updates
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

function Resources() {
  return (
    <section id="resources" className="py-32 relative bg-[#03050a] border-t border-white/5">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Spiritual Resources</h2>
        <p className="text-lg text-foreground/80 leading-relaxed font-light mb-12 max-w-2xl mx-auto">
          Equip yourself for the journey. Access teachings, prayer guides, and materials designed to help you grow in intimacy with the Father.
        </p>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-primary/30 transition-colors text-left group">
            <BookOpen className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-serif font-bold text-foreground mb-2">Teaching Archive</h3>
            <p className="text-foreground/60 text-sm mb-4">Deep dives into Scripture and Kingdom principles.</p>
            <span className="text-primary text-sm uppercase tracking-widest cursor-not-allowed opacity-50">Coming Soon</span>
          </div>
          <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-primary/30 transition-colors text-left group">
            <Flame className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-serif font-bold text-foreground mb-2">Prayer Guides</h3>
            <p className="text-foreground/60 text-sm mb-4">Structured guides for personal and corporate intercession.</p>
            <span className="text-primary text-sm uppercase tracking-widest cursor-not-allowed opacity-50">Coming Soon</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactAndNewsletter() {
  return (
    <section id="contact" className="py-32 relative border-t border-white/5 bg-[#03050a]">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-serif font-bold text-primary mb-4">Stay Connected</h2>
            <p className="text-foreground/70 mb-8 font-light leading-relaxed">
              Sign up for our newsletter to receive spiritual insights, ministry updates, and invitations to upcoming encounters directly in your inbox.
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-[#F5C542] text-background font-semibold w-full sm:w-auto">
              <a href="https://forms.gle/eHHpxZjxUv2MjrZV7" target="_blank" rel="noopener noreferrer">
                Join Our Newsletter <Send className="ml-2 w-4 h-4" />
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-3xl font-serif font-bold text-primary mb-4">Reach Out</h2>
            <p className="text-foreground/70 mb-8 font-light leading-relaxed">
              Have questions or need prayer? We would love to hear from you. Connect with our ministry team directly on WhatsApp.
            </p>
            <Button asChild size="lg" className="bg-[#25D366] hover:bg-[#20bd5a] text-white w-full sm:w-auto">
              <a href="https://wa.me/2347073156683" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 w-5 h-5" /> Chat on WhatsApp
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-background text-center relative z-10">
      <div className="container mx-auto px-6">
        <h3 className="text-2xl font-serif font-bold text-primary mb-6">Abba's Dwelling Place</h3>
        <div className="flex justify-center space-x-6 mb-8">
          <a href="https://wa.me/2347073156683" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-primary transition-colors">WhatsApp</a>
          <a href="https://t.me/+ikUx5LEm6BU1ODI0" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-primary transition-colors">Telegram</a>
          <a href="https://forms.gle/eHHpxZjxUv2MjrZV7" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-primary transition-colors">Newsletter</a>
        </div>
        <p className="text-sm text-foreground/40 font-light">
          &copy; {new Date().getFullYear()} Abba's Dwelling Place. All rights reserved. <br/>
          <span className="italic text-primary/70 mt-2 block">Built with faith.</span>
        </p>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-background overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Journey />
        <RebirthInstitute />
        <DwellersDiscipleship />
        <Events />
        <Resources />
        <Testimonies />
        <ContactAndNewsletter />
      </main>
      <Footer />
    </div>
  );
}

export default App;
