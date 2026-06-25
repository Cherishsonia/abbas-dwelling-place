import React, { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const desktopNavLinks = [
  { name: "About", href: "/about" },
  { name: "Rebirth Institute", href: "/rebirth-institute" },
  { name: "Dwellers Discipleship", href: "/dwellers-discipleship" },
  { name: "Events", href: "/events" },
  { name: "Resources", href: "/resources" },
  { name: "Community", href: "/community" },
  { name: "Contact", href: "/contact" },
];

const mobileNavLinks = [
  { name: "Home", href: "/" },
  ...desktopNavLinks,
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-[#050816]/90 backdrop-blur-md border-b border-[#D4AF37]/10 py-4" : "bg-transparent py-6"}`}>
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3">
          <img src="/logo.jpeg" alt="Abba's Dwelling Place Logo" className="h-12 w-12 rounded-full object-cover" />
          <span className="text-xl md:text-2xl font-serif font-bold text-primary tracking-wide">
            Abba's Dwelling Place
          </span>
        </Link>
        
        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-5 xl:space-x-6">
          {desktopNavLinks.map((link) => (
            <Link key={link.name} href={link.href} className={`text-xs xl:text-sm hover:text-primary transition-colors uppercase tracking-widest whitespace-nowrap ${location === link.href ? "text-primary font-medium" : "text-foreground/80"}`}>
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Nav Toggle */}
        <button className="lg:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-[#050816] border-b border-[#D4AF37]/20 shadow-2xl py-8 flex flex-col items-center space-y-6 lg:hidden overflow-hidden"
          >
            <img src="/logo.jpeg" alt="Abba's Dwelling Place Logo" className="h-16 w-16 rounded-full object-cover mb-4" />
            {mobileNavLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className={`text-lg hover:text-primary transition-colors font-serif ${location === link.href ? "text-primary font-bold" : "text-foreground"}`}
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
