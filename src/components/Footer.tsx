import { Wine, Phone, Mail, MapPin, ArrowUp } from 'lucide-react';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#120709] text-[#F8F1E7] border-t border-[#C9A227]/30 pt-16 pb-12 relative overflow-hidden">
      
      {/* Decorative Top Accent Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#360E18]">
          
          {/* Brand Info (Col 1-4) */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#hero" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-full bg-gold-gradient p-[1.5px]">
                <div className="w-full h-full bg-[#1C0D11] rounded-full flex items-center justify-center">
                  <Wine className="w-5 h-5 text-[#D4AF37]" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-wider text-gold-metallic">
                  CAVE PRESTIGE
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#EAE1D3]/70 font-medium">
                  Cotonou • Bénin
                </span>
              </div>
            </a>

            <p className="text-xs sm:text-sm text-[#EAE1D3]/75 font-light leading-relaxed">
              La référence œnologique haut de gamme à Cotonou. Vins d'auteurs, grands crus classés, champagnes et spiritueux d'exception conservés en cave contrôlée.
            </p>

            {/* Social Icons (Facebook, TikTok, Instagram) */}
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37] block">
                Suivez-nous sur les Réseaux
              </span>
              <div className="flex items-center space-x-3">
                {/* Facebook SVG */}
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#250B12] border border-[#C9A227]/30 hover:border-[#D4AF37] flex items-center justify-center text-[#D4AF37] hover:bg-gold-gradient hover:text-[#120709] transition-all"
                  aria-label="Facebook Cave Prestige"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>

                {/* TikTok SVG */}
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#250B12] border border-[#C9A227]/30 hover:border-[#D4AF37] flex items-center justify-center text-[#D4AF37] hover:bg-gold-gradient hover:text-[#120709] transition-all"
                  aria-label="TikTok Cave Prestige"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-5.2-1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V5.8a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 12a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.78a8.16 8.16 0 0 0 3.91 1.41V6.69z"/>
                  </svg>
                </a>

                {/* Instagram SVG */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#250B12] border border-[#C9A227]/30 hover:border-[#D4AF37] flex items-center justify-center text-[#D4AF37] hover:bg-gold-gradient hover:text-[#120709] transition-all"
                  aria-label="Instagram Cave Prestige"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Links (Col 5-7) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-lg font-bold text-white border-b border-[#360E18] pb-2">
              Navigation Rapide
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#EAE1D3]/80">
              <li><a href="#hero" className="hover:text-[#D4AF37] transition-colors">Accueil</a></li>
              <li><a href="#about" className="hover:text-[#D4AF37] transition-colors">Présentation de la Cave</a></li>
              <li><a href="#catalog" className="hover:text-[#D4AF37] transition-colors">Catalogue des Vins</a></li>
              <li><a href="#why-us" className="hover:text-[#D4AF37] transition-colors">Pourquoi Nous Choisir</a></li>
              <li><a href="#reviews" className="hover:text-[#D4AF37] transition-colors">Avis Clients Cotonou</a></li>
              <li><a href="#contact" className="hover:text-[#D4AF37] transition-colors">Contact & Horaires</a></li>
            </ul>
          </div>

          {/* Categories Links (Col 8-9) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-lg font-bold text-white border-b border-[#360E18] pb-2">
              Nos Cuvées
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#EAE1D3]/80">
              <li><a href="#catalog" className="hover:text-[#D4AF37] transition-colors">Grands Crus Rouges</a></li>
              <li><a href="#catalog" className="hover:text-[#D4AF37] transition-colors">Vins Blancs Rares</a></li>
              <li><a href="#catalog" className="hover:text-[#D4AF37] transition-colors">Rosés de Provence</a></li>
              <li><a href="#catalog" className="hover:text-[#D4AF37] transition-colors">Champagnes d'Élite</a></li>
              <li><a href="#catalog" className="hover:text-[#D4AF37] transition-colors">Whiskies & Cognacs</a></li>
            </ul>
          </div>

          {/* Contact Direct (Col 10-12) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-lg font-bold text-white border-b border-[#360E18] pb-2">
              Boutique Cotonou
            </h4>
            <div className="space-y-3 text-xs text-[#EAE1D3]/80">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                <span>Avenue Jean-Paul II, quartier Haie Vive, Cotonou, Bénin</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                <span>+229 95 58 00 21 / +229 97 00 00 00</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                <span>contact@caveprestige-bj.com</span>
              </div>
            </div>

            {/* Accepted Payments Badge */}
            <div className="pt-2">
              <span className="text-[11px] font-semibold text-[#D4AF37] block mb-1">
                Paiements acceptés à Cotonou :
              </span>
              <p className="text-[10px] text-[#EAE1D3]/60">
                MTN Mobile Money • Moov Money • Carte Visa • Espèces à la livraison
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#EAE1D3]/60 gap-4">
          <p>© {new Date().getFullYear()} Cave Prestige Cotonou. Tous droits réservés. L'abus d'alcool est dangereux pour la santé, à consommer avec modération.</p>
          
          <button
            onClick={scrollToTop}
            className="flex items-center space-x-1 text-[#D4AF37] hover:text-white transition-colors"
          >
            <span>Haut de page</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};
