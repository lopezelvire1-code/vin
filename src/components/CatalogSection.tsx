import { useState } from 'react';
import type { Wine, CategoryId } from '../types/wine';
import { WINES_DATA, CATEGORIES } from '../data/winesData';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Search, Eye, Star, Award, Filter } from 'lucide-react';

interface CatalogSectionProps {
  onSelectWine: (wine: Wine) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({ onSelectWine }) => {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('tous');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredWines = WINES_DATA.filter((wine) => {
    const matchesCategory = activeCategory === 'tous' || wine.category === activeCategory;
    const matchesSearch =
      wine.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      wine.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
      wine.country.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="catalog" className="py-24 bg-[#120709] relative">
      {/* Decorative Top Separator Line */}
      <div className="max-w-7xl mx-auto px-4 mb-16">
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#C9A227]/40 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12 space-y-4"
        >
          <div className="inline-flex items-center space-x-2 text-[#D4AF37] uppercase tracking-widest text-xs font-semibold">
            <span className="w-8 h-[1px] bg-[#D4AF37]" />
            <span>Notre Cave Exclusive</span>
            <span className="w-8 h-[1px] bg-[#D4AF37]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Le Catalogue de nos <span className="text-gold-metallic">Cuvées d'Exception</span>
          </h2>

          <p className="text-[#EAE1D3]/80 text-base font-light">
            Découvrez nos flacons rares importés directement des grands domaines. Cliquez sur une bouteille pour ouvrir sa fiche de dégustation ou la commander en direct.
          </p>
        </motion.div>

        {/* Search Bar & Category Filters */}
        <div className="mb-12 space-y-6">
          
          {/* Search Bar Input */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-md mx-auto relative"
          >
            <Search className="w-5 h-5 text-[#C9A227] absolute left-4 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Rechercher une cuvée, un château, une région..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-[#1C0D11] border border-[#C9A227]/30 rounded-full text-sm text-[#F8F1E7] placeholder-[#EAE1D3]/40 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all shadow-inner"
            />
          </motion.div>

          {/* Filter Pills with Motion Layout */}
          <div className="flex items-center justify-start sm:justify-center space-x-2 overflow-x-auto pb-3 pt-2 scrollbar-none px-2">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveCategory(cat.id as CategoryId)}
                  className={`relative px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 flex items-center space-x-1.5 ${
                    isActive
                      ? 'bg-gold-gradient text-[#120709] shadow-lg shadow-[#D4AF37]/25 font-bold scale-105'
                      : 'bg-[#1C0D11] border border-[#C9A227]/25 text-[#EAE1D3]/80 hover:border-[#D4AF37] hover:text-white'
                  }`}
                >
                  {cat.id === 'tous' && <Filter className="w-3.5 h-3.5" />}
                  <span>{cat.name}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Products Grid (Animated with AnimatePresence) */}
        {filteredWines.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 bg-[#1C0D11]/60 rounded-2xl border border-[#C9A227]/20"
          >
            <p className="text-[#EAE1D3]/70 font-serif text-lg">Aucun vin ne correspond à votre recherche.</p>
            <button
              onClick={() => {
                setActiveCategory('tous');
                setSearchQuery('');
              }}
              className="mt-4 text-xs uppercase tracking-wider text-[#D4AF37] hover:underline"
            >
              Réinitialiser les filtres
            </button>
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredWines.map((wine, index) => {
                const formattedPrice = new Intl.NumberFormat('fr-FR').format(wine.priceFcfa) + ' FCFA';
                const whatsappLink = `https://wa.me/22995580021?text=${encodeURIComponent(
                  `Bonjour Cave Prestige, je souhaite commander la bouteille : ${wine.name} (${formattedPrice}).`
                )}`;

                return (
                  <motion.div
                    layout
                    key={wine.id}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    whileHover={{ y: -8, transition: { duration: 0.3 } }}
                    className="group relative bg-[#1C0D11] rounded-2xl border border-[#C9A227]/20 hover:border-[#D4AF37]/60 transition-all duration-500 hover:shadow-[0_20px_40px_rgba(212,175,55,0.2)] flex flex-col overflow-hidden"
                  >
                    {/* Badge */}
                    {wine.badge && (
                      <div className="absolute top-4 left-4 z-10">
                        <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gold-gradient text-[#120709] shadow-md">
                          <Award className="w-3 h-3" />
                          <span>{wine.badge}</span>
                        </span>
                      </div>
                    )}

                    {/* Image Container with Hover Zoom */}
                    <div 
                      onClick={() => onSelectWine(wine)}
                      className="relative h-72 sm:h-80 bg-gradient-to-b from-[#2C0D14]/60 to-[#120709] p-6 flex items-center justify-center cursor-pointer overflow-hidden"
                    >
                      <motion.img
                        src={wine.image}
                        alt={wine.name}
                        className="h-full object-contain filter drop-shadow-[0_15px_15px_rgba(0,0,0,0.7)] group-hover:scale-110 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-[#120709]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="inline-flex items-center space-x-2 bg-[#1C0D11]/90 border border-[#D4AF37] px-4 py-2 rounded-full text-xs font-semibold text-[#D4AF37] shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-transform">
                          <Eye className="w-4 h-4" />
                          <span>Fiche de Dégustation</span>
                        </span>
                      </div>
                    </div>

                    {/* Wine Info Card Body */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex items-center justify-between text-xs text-[#D4AF37] font-medium mb-1">
                          <span className="uppercase tracking-wider">{wine.region}</span>
                          <div className="flex items-center space-x-1">
                            <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
                            <span>{wine.rating}</span>
                          </div>
                        </div>

                        <h3 
                          onClick={() => onSelectWine(wine)}
                          className="font-serif text-lg font-bold text-white group-hover:text-[#D4AF37] transition-colors cursor-pointer line-clamp-2"
                        >
                          {wine.name}
                        </h3>

                        <p className="text-xs text-[#EAE1D3]/60 mt-1">
                          Millésime : {wine.vintage} • Vol: {wine.volume}
                        </p>
                      </div>

                      {/* Price and Action Buttons */}
                      <div className="border-t border-[#360E18] pt-4 flex flex-col space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs uppercase tracking-wider text-[#EAE1D3]/70">Prix à Cotonou</span>
                          <span className="font-serif text-lg font-bold text-gold-metallic">
                            {formattedPrice}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => onSelectWine(wine)}
                            className="w-full py-2.5 px-3 rounded-xl bg-[#2C0D14] hover:bg-[#360E18] border border-[#C9A227]/30 text-xs font-semibold text-[#EAE1D3] hover:text-[#D4AF37] transition-colors flex items-center justify-center space-x-1"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Détails</span>
                          </button>

                          <motion.a
                            whileTap={{ scale: 0.95 }}
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full py-2.5 px-3 rounded-xl bg-gold-gradient hover:bg-gold-gradient-hover text-[#120709] text-xs font-bold uppercase tracking-wider transition-transform flex items-center justify-center space-x-1.5 shadow-md"
                          >
                            <MessageSquare className="w-3.5 h-3.5 fill-current" />
                            <span>Commander</span>
                          </motion.a>
                        </div>
                      </div>

                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

      </div>
    </section>
  );
};
