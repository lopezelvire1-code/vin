import React from 'react';
import { MessageSquare } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const whatsappUrl = `https://wa.me/22995580021?text=${encodeURIComponent(
    'Bonjour, je souhaite passer une commande chez Cave Prestige Cotonou.'
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 group">
      {/* Tooltip on hover */}
      <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 hidden sm:block opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
        <div className="bg-[#1C0D11] border border-[#C9A227]/40 text-[#F8F1E7] px-3.5 py-2 rounded-xl text-xs font-semibold shadow-2xl backdrop-blur-md">
          <span className="text-[#25D366] mr-1.5">●</span>
          <span>Commander en direct (+229 95 58 00 21)</span>
        </div>
      </div>

      {/* Floating Button with Pulsing Ring */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-2xl shadow-[#25D366]/40 hover:scale-110 transition-transform duration-300 animate-pulse-whatsapp"
        aria-label="Commander sur WhatsApp"
      >
        <MessageSquare className="w-7 h-7 fill-current" />
        
        {/* Active Badge dot */}
        <span className="absolute top-0 right-0 w-4 h-4 bg-[#D4AF37] border-2 border-[#120709] rounded-full" />
      </a>
    </div>
  );
};
