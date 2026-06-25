import React from "react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-[#050816]">
      <img
        src="/logo.jpeg"
        alt="Abba's Dwelling Place"
        className="w-24 h-24 rounded-full object-cover mb-8 opacity-60"
      />
      <p className="text-[#D4AF37] font-bold tracking-widest uppercase text-sm mb-4">
        404 — Page Not Found
      </p>
      <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6">
        This path leads nowhere.
      </h1>
      <p className="text-xl text-white/60 font-light max-w-xl mb-10">
        But every step toward the Father leads somewhere. Let's take you back home.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center px-10 py-5 text-lg font-bold text-[#050816] bg-gradient-to-r from-[#D4AF37] to-[#F5C542] rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(212,175,55,0.5)]"
      >
        Return Home
      </Link>
    </div>
  );
}
