import { useEffect } from 'react';
import type { Wine } from '../types/wine';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageSquare, Star, Thermometer, Utensils, Sparkles, Award } from 'lucide-react';

interface WineDetailModalProps {
  wine: Wine | null;
  onClose: () => void;
}

export const WineDetailModal: React.FC<WineDetailModalProps> = ({ wine, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (wine) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [wine, onClose]);

  const formattedPrice = wine ? new Intl.NumberFormat('fr-FR').format(wine.priceFcfa) + ' FCFA' : '';
  const whatsappMsg = wine
    ? encodeURIComponent(
        `Bonjour Cave Prestige, je souhaite commander la bouteille suivante :\n🍷 *${wine.name}* (${wine.vintage})\nPrix : *${formattedPrice}*\nMerci de me préciser la disponibilité et le délai de livraison à Cotonou.`
      )
    : '';

  return (
    <AnimatePresence>
      {wine && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Animated Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#120709]/85 backdrop-blur-md transition-opacity"
          />

          {/* Animated Modal Card Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl bg-[#1C0D11] border border-[#C9A227]/40 rounded-2xl shadow-2xl overflow-hidden z-10 my-8 text-[#F8F1E7]"
          >
            
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#2C0D14]/80 text-[#EAE1D3] hover:text-[#D4AF37] hover:bg-[#360E18] transition-colors border border-[#C9A227]/30"
              aria-label="Fermer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 max-h-[85vh] overflow-y-auto">
              
              {/* Bottle Image Column */}
              <div className="md:col-span-5 bg-gradient-to-b from-[#2C0D14] to-[#120709] p-8 flex flex-col items-center justify-center relative border-b md:border-b-0 md:border-r border-[#C9A227]/20">
                {wine.badge && (
                  <span className="absolute top-4 left-4 inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-gold-gradient text-[#120709]">
                    <Award className="w-3.5 h-3.5" />
                    <span>{wine.badge}</span>
                  </span>
                )}

                <div className="relative group my-4">
                  <motion.img
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    src={wine.image}
                    alt={wine.name}
                    className="max-h-80 sm:max-h-96 object-contain filter drop-shadow-[0_20px_25px_rgba(0,0,0,0.8)] rounded-xl"
                  />
                </div>

                <div className="w-full text-center mt-2">
                  <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-medium block">
                    {wine.region} • {wine.country}
                  </span>
                  <div className="flex items-center justify-center space-x-4 text-xs text-[#EAE1D3]/70 mt-1">
                    <span>Millésime : {wine.vintage}</span>
                    <span>•</span>
                    <span>Alcool : {wine.alcohol}</span>
                    <span>•</span>
                    <span>Format : {wine.volume}</span>
                  </div>
                </div>
              </div>

              {/* Details & Tasting Sheet Column */}
              <div className="md:col-span-7 p-6 sm:p-8 space-y-6">
                <div>
                  <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-[#D4AF37] font-medium mb-1">
                    <span>{wine.categoryName}</span>
                    <span>•</span>
                    <div className="flex items-center text-[#D4AF37]">
                      <Star className="w-3.5 h-3.5 fill-[#D4AF37] mr-1" />
                      <span>{wine.rating} ({wine.reviewsCount} avis)</span>
                    </div>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
                    {wine.name}
                  </h2>

                  <div className="text-2xl font-bold text-gold-metallic mt-2 font-serif">
                    {formattedPrice}
                  </div>
                </div>

                <p className="text-sm text-[#EAE1D3]/90 leading-relaxed font-light border-t border-b border-[#C9A227]/20 py-3">
                  {wine.description}
                </p>

                {/* Fiche de Dégustation */}
                <div className="space-y-3">
                  <h3 className="font-serif text-base font-bold text-white flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                    <span>Fiche de Dégustation</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-lg bg-[#250B12] border border-[#C9A227]/15">
                      <span className="font-bold text-[#D4AF37] uppercase block mb-0.5">Nez (Arômes)</span>
                      <p className="text-[#EAE1D3]/80">{wine.tastingNotes.nez}</p>
                    </div>

                    <div className="p-3 rounded-lg bg-[#250B12] border border-[#C9A227]/15">
                      <span className="font-bold text-[#D4AF37] uppercase block mb-0.5">En Bouche</span>
                      <p className="text-[#EAE1D3]/80">{wine.tastingNotes.bouche}</p>
                    </div>

                    <div className="p-3 rounded-lg bg-[#250B12] border border-[#C9A227]/15">
                      <span className="font-bold text-[#D4AF37] uppercase block mb-0.5">La Robe</span>
                      <p className="text-[#EAE1D3]/80">{wine.tastingNotes.robe}</p>
                    </div>

                    <div className="p-3 rounded-lg bg-[#250B12] border border-[#C9A227]/15 flex items-start space-x-2">
                      <Thermometer className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="font-bold text-[#D4AF37] uppercase block mb-0.5">Température</span>
                        <p className="text-[#EAE1D3]/80">{wine.tastingNotes.temperature}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Food Pairing */}
                <div>
                  <h4 className="font-serif text-xs font-bold text-[#D4AF37] uppercase tracking-wider flex items-center space-x-1.5 mb-2">
                    <Utensils className="w-3.5 h-3.5" />
                    <span>Accords Mets & Vins Suggérés</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {wine.foodPairing.map((food, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md bg-[#2C0D14] border border-[#C9A227]/30 text-xs text-[#F8F1E7]"
                      >
                        {food}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Sommelier Tip */}
                <div className="p-3 rounded-lg bg-[#2C0D14]/70 border-l-2 border-[#D4AF37] text-xs">
                  <span className="font-bold text-white block mb-0.5">💡 Le Conseil de notre Sommelier à Cotonou :</span>
                  <p className="text-[#EAE1D3]/80 italic">{wine.sommelierTip}</p>
                </div>

                {/* WhatsApp CTA Action */}
                <div className="pt-2">
                  <motion.a
                    whileTap={{ scale: 0.98 }}
                    href={`https://wa.me/22995580021?text=${whatsappMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-3 w-full py-3.5 px-6 rounded-xl bg-gold-gradient hover:bg-gold-gradient-hover text-[#120709] font-bold text-sm uppercase tracking-wider shadow-lg shadow-[#D4AF37]/20 transition-transform transform hover:scale-[1.01]"
                  >
                    <MessageSquare className="w-5 h-5 fill-current" />
                    <span>Commander cette cuvée sur WhatsApp</span>
                  </motion.a>
                </div>

              </div>

            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
