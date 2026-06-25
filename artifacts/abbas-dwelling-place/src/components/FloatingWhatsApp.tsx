import React from "react";
import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/2347073156683"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="Chat on WhatsApp"
    >
      <div className="relative flex items-center justify-center w-14 h-14 bg-[#25D366] rounded-full text-white shadow-lg hover:scale-110 transition-transform duration-300">
        <div className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-pulse opacity-75"></div>
        <MessageCircle size={28} />
        
        {/* Tooltip */}
        <span className="absolute right-full mr-4 bg-[#050816] text-white text-xs px-3 py-1.5 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10 pointer-events-none">
          Chat on WhatsApp
        </span>
      </div>
    </a>
  );
}
