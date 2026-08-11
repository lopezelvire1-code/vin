import React, { useState, useEffect } from 'react';
import { Wine, Menu, X, Phone, MessageSquare } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '#hero' },
    { name: 'Présentation', href: '#about' },
    { name: 'Catalogue', href: '#catalog' },
    { name: 'Pourquoi Nous', href: '#why-us' },
    { name: 'Avis Clients', href: '#reviews' },
    { name: 'Contact & Accès', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#120709]/90 backdrop-blur-xl border-b border-[#C9A227]/25 shadow-2xl py-3'
          : 'bg-gradient-to-b from-[#120709]/90 via-[#120709]/50 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4AF37] via-[#C9A227] to-[#8B263E] p-[1.5px] shadow-lg shadow-[#D4AF37]/20 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-[#1C0D11] rounded-full flex items-center justify-center">
                <Wine className="w-5 h-5 text-[#D4AF37]" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-gold-metallic">
                CAVE PRESTIGE
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#EAE1D3]/70 font-medium">
                Cotonou • Bénin
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#F8F1E7]/80 hover:text-[#D4AF37] transition-colors duration-300 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#D4AF37] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Header Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="https://wa.me/22995580021?text=Bonjour%20Cave%20Prestige%2C%20je%20souhaite%20des%20renseignements%20sur%20vos%20vins."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-[#120709] bg-gold-gradient hover:bg-gold-gradient-hover px-4 py-2.5 rounded-full shadow-lg shadow-[#D4AF37]/20 transition-all duration-300 hover:scale-105"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Commander WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center space-x-3">
            <a
              href="https://wa.me/22995580021"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-[#2C0D14] border border-[#C9A227]/40 text-[#D4AF37]"
              aria-label="Contacter sur WhatsApp"
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#F8F1E7] hover:text-[#D4AF37] hover:bg-[#2C0D14] transition-colors"
              aria-label="Ouvrir le menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#120709]/98 border-b border-[#C9A227]/30 px-6 py-6 space-y-4 shadow-2xl backdrop-blur-2xl animate-fade-in">
          <nav className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-serif tracking-wide text-[#F8F1E7] hover:text-[#D4AF37] transition-colors py-2 border-b border-[#360E18]"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="pt-2">
            <a
              href="https://wa.me/22995580021?text=Bonjour%20Cave%20Prestige%2C%20je%20souhaite%20passer%20une%20commande."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center space-x-2 w-full text-sm font-semibold uppercase tracking-wider text-[#120709] bg-gold-gradient py-3 rounded-xl shadow-lg shadow-[#D4AF37]/20"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Commander sur WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
