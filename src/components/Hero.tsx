import { motion, type Variants } from 'framer-motion';
import { Wine, MessageSquare, ArrowDown, Award, ShieldCheck, Truck } from 'lucide-react';

export const Hero = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.215, 0.61, 0.355, 1] as const },
    },
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Image with Luxury Overlay & Parallax scale effect */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.5, ease: 'easeOut' }}
          src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1920&auto=format&fit=crop"
          alt="Cave à vin haut de gamme Cotonou"
          className="w-full h-full object-cover object-center filter brightness-50 contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120709] via-[#120709]/80 to-[#360E18]/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#120709]/60 to-[#120709]" />
      </div>

      {/* Decorative Animated Gold Ambient Rays */}
      <motion.div
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#C9A227]/10 rounded-full blur-[150px] pointer-events-none z-0"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        {/* Luxury Badge */}
        <motion.div variants={itemVariants} className="inline-block">
          <div className="inline-flex items-center space-x-2 bg-[#2C0D14]/80 border border-[#C9A227]/40 backdrop-blur-md px-4 py-1.5 rounded-full mb-8 shadow-xl">
            <Wine className="w-4 h-4 text-[#D4AF37] animate-pulse" />
            <span className="text-xs uppercase tracking-[0.2em] text-[#F8F1E7] font-medium">
              Maison Oenologique & Sommelerie • Cotonou
            </span>
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          variants={itemVariants}
          className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.15]"
        >
          L'Excellence <span className="text-gold-metallic italic">Œnologique</span> <br className="hidden sm:block" />
          au Cœur de Cotonou
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-[#EAE1D3]/90 font-light leading-relaxed mb-10"
        >
          Une sélection d'exception de grands crus classés, champagnes prestigieux et spiritueux d'envergure, 
          conservés en cave thermo-régulée et livrés avec discrétion à votre domicile ou événement.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <motion.a
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(212,175,55,0.4)' }}
            whileTap={{ scale: 0.98 }}
            href="#catalog"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-3 px-8 py-4 bg-gold-gradient text-[#120709] font-bold text-sm uppercase tracking-wider rounded-full shadow-2xl transition-all"
          >
            <span>Découvrir nos vins</span>
            <ArrowDown className="w-4 h-4" />
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.05, borderColor: '#D4AF37' }}
            whileTap={{ scale: 0.98 }}
            href="https://wa.me/22995580021?text=Bonjour%20Cave%20Prestige%2C%20je%20souhaite%20commander%20un%20vin%20ou%20obtenir%20des%20conseils."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-3 px-8 py-4 bg-[#2C0D14]/90 text-[#F8F1E7] border border-[#C9A227]/50 font-semibold text-sm uppercase tracking-wider rounded-full backdrop-blur-md shadow-xl transition-all"
          >
            <MessageSquare className="w-4 h-4 text-[#25D366]" />
            <span>Commander sur WhatsApp</span>
          </motion.a>
        </motion.div>

        {/* Feature Highlights Ticker */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto border-t border-[#C9A227]/20 pt-8"
        >
          <motion.div whileHover={{ y: -3 }} className="flex items-center justify-center space-x-3 text-left">
            <Award className="w-8 h-8 text-[#D4AF37] flex-shrink-0" />
            <div>
              <h4 className="font-serif font-bold text-lg text-white">+500 Cuvées</h4>
              <p className="text-xs text-[#EAE1D3]/70">Grands Crus & Millésimes Rares</p>
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -3 }} className="flex items-center justify-center space-x-3 text-left">
            <ShieldCheck className="w-8 h-8 text-[#D4AF37] flex-shrink-0" />
            <div>
              <h4 className="font-serif font-bold text-lg text-white">100% Authentique</h4>
              <p className="text-xs text-[#EAE1D3]/70">Importation Directe des Domaines</p>
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -3 }} className="flex items-center justify-center space-x-3 text-left">
            <Truck className="w-8 h-8 text-[#D4AF37] flex-shrink-0" />
            <div>
              <h4 className="font-serif font-bold text-lg text-white">Livraison Express</h4>
              <p className="text-xs text-[#EAE1D3]/70">Soignée à Cotonou & environs</p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};
