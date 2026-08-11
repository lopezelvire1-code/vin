import { motion } from 'framer-motion';
import { ShieldCheck, ThermometerSun, Truck, Award } from 'lucide-react';

export const WhyUsSection = () => {
  const points = [
    {
      icon: ShieldCheck,
      title: 'Sélection Rigoureuse & Direct Domaines',
      description: 'Chaque cuvée est sélectionnée avec rigueur et importée directement auprès des propriétaires récoltants et maisons de négoce établies.'
    },
    {
      icon: ThermometerSun,
      title: 'Cave Climatisée Thermo-Régulée à Cotonou',
      description: 'Nos vins et champagnes sont conservés sans interruption dans une cave fraîche à 15°C et 70% d’hygrométrie pour préserver leurs qualités aromatiques.'
    },
    {
      icon: Truck,
      title: 'Livraison Soignée & Discrète le Jour Même',
      description: 'Livraison express à votre résidence, bureau ou lieu de réception à Cotonou, Calavi et Porto-Novo, dans des emballages sécurisés.'
    },
    {
      icon: Award,
      title: 'Conseil Sommelier Sur Mesure',
      description: 'Notre sommelier vous guide personnellement pour vos accords mets-vins, mariages, cadeaux d’affaires et la création de votre cave personnelle.'
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-[#1C0D11] relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#4A0E17]/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center space-x-2 text-[#D4AF37] uppercase tracking-widest text-xs font-semibold">
            <span className="w-8 h-[1px] bg-[#D4AF37]" />
            <span>Nos Engagements d'Excellence</span>
            <span className="w-8 h-[1px] bg-[#D4AF37]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Pourquoi Choisir <span className="text-gold-metallic">Cave Prestige</span> ?
          </h2>

          <p className="text-[#EAE1D3]/80 text-base font-light">
            Découvrez la différence d’une vraie maison œnologique engagée pour la qualité absolue à Cotonou.
          </p>
        </motion.div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {points.map((point, index) => {
            const IconComponent = point.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
                className="group p-8 rounded-2xl bg-[#250B12] border border-[#C9A227]/25 hover:border-[#D4AF37] hover:shadow-[0_10px_25px_rgba(212,175,55,0.15)] transition-all duration-500 flex flex-col justify-between"
              >
                <div className="space-y-6">
                  {/* Icon with Gold Metallic Frame */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2C0D14] to-[#120709] border border-[#C9A227]/40 flex items-center justify-center text-[#D4AF37] group-hover:scale-110 group-hover:bg-gold-gradient group-hover:text-[#120709] transition-all duration-300 shadow-lg">
                    <IconComponent className="w-7 h-7" />
                  </div>

                  <h3 className="font-serif text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-snug">
                    {point.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#EAE1D3]/75 font-light leading-relaxed">
                    {point.description}
                  </p>
                </div>

                <div className="pt-6 mt-4 border-t border-[#360E18]">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#D4AF37]/60 group-hover:text-[#D4AF37] transition-colors">
                    Standard de Qualité 0{index + 1}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
