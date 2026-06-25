import React from "react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="py-16 border-t border-[#D4AF37]/10 bg-[#050816] relative z-10">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
        {/* Logo & Info */}
        <div className="flex flex-col items-center md:items-start">
          <img src="/logo.jpeg" alt="Abba's Dwelling Place Logo" className="h-20 w-20 rounded-full object-cover mb-6" />
          <h3 className="text-2xl font-serif font-bold text-primary mb-4">Abba's Dwelling Place</h3>
          <p className="text-foreground/70 font-light leading-relaxed max-w-xs">
            A place of encounter, healing, discipleship, and transformation where believers grow in intimacy with the Father.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col items-center md:items-start">
          <h4 className="text-lg font-serif font-bold text-foreground mb-6 uppercase tracking-widest">Explore</h4>
          <div className="flex flex-col space-y-4">
            <Link href="/about" className="text-foreground/60 hover:text-primary transition-colors">About Us</Link>
            <Link href="/rebirth-institute" className="text-foreground/60 hover:text-primary transition-colors">Rebirth Institute</Link>
            <Link href="/dwellers-discipleship" className="text-foreground/60 hover:text-primary transition-colors">Dwellers Discipleship</Link>
            <Link href="/events" className="text-foreground/60 hover:text-primary transition-colors">Events</Link>
            <Link href="/resources" className="text-foreground/60 hover:text-primary transition-colors">Resources</Link>
          </div>
        </div>

        {/* Connect */}
        <div className="flex flex-col items-center md:items-start">
          <h4 className="text-lg font-serif font-bold text-foreground mb-6 uppercase tracking-widest">Connect</h4>
          <div className="flex flex-col space-y-4">
            <Link href="/contact" className="text-foreground/60 hover:text-primary transition-colors">Contact</Link>
            <a href="https://wa.me/2347073156683" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-primary transition-colors">WhatsApp</a>
            <a href="https://t.me/+ikUx5LEm6BU1ODI0" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-primary transition-colors">Telegram Community</a>
            <a href="https://forms.gle/eHHpxZjxUv2MjrZV7" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-primary transition-colors">Newsletter</a>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 mt-16 pt-8 border-t border-white/5 text-center">
        <p className="text-sm text-foreground/40 font-light">
          &copy; {new Date().getFullYear()} Abba's Dwelling Place. All rights reserved. <br/>
          <span className="italic text-primary/70 mt-2 block font-serif text-base">Built with faith.</span>
        </p>
      </div>
    </footer>
  );
}
