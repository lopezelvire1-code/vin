import { motion } from 'framer-motion';
import { GlassWater, ShieldCheck, Sparkles } from 'lucide-react';

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-[#1C0D11] relative overflow-hidden">
      {/* Subtle Background Pattern & Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#4A0E17]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#C9A227]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Visual / Image Side with Motion Slide & Scale */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#C9A227]/30 group">
              <motion.img
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.6 }}
                src="https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=1000&auto=format&fit=crop"
                alt="La Cave Prestige à Cotonou - Flacons d'exception"
                className="w-full h-[480px] sm:h-[550px] object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#120709] via-transparent to-transparent opacity-80" />

              {/* Floating Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="absolute bottom-6 left-6 right-6 p-6 glass-card rounded-xl border border-[#C9A227]/40 shadow-xl"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-full bg-gold-gradient text-[#120709]">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-bold text-white">L'Art de la Conservation</h4>
                    <p className="text-xs text-[#EAE1D3]/80">Cave thermo-régulée 15°C continue à Cotonou</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Decorative Backing Frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-[#C9A227]/20 rounded-2xl -z-10 hidden sm:block" />
          </motion.div>

          {/* Text Content Side with Staggered Entrance */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center space-x-2 text-[#D4AF37] uppercase tracking-widest text-xs font-semibold">
              <span className="w-8 h-[1px] bg-[#D4AF37]" />
              <span>Notre Histoire & Philosophie</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
              Une Passion Dédiée à l'Élégance du <span className="text-gold-metallic">Vin d'Auteur</span>
            </h2>

            <p className="text-[#EAE1D3]/90 text-base sm:text-lg leading-relaxed font-light">
              Fondée au cœur de Cotonou, <strong className="text-white font-medium">Cave Prestige</strong> est née d’un engagement sans concession : offrir aux passionnés et fins connaisseurs du Bénin l’accès aux plus grands trésors des vignobles français et internationaux.
            </p>

            <p className="text-[#EAE1D3]/80 text-sm sm:text-base leading-relaxed font-light">
              Parce qu’un grand vin requiert un respect absolu de sa chaîne de conservation sous le climat tropical, nous avons équipé notre cave de Cotonou d'un système de thermo-régulation de pointe. Chaque bouteille conserve ainsi toute la pureté, la fraîcheur et la complexité voulues par le vigneron.
            </p>

            {/* Core Values List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-start space-x-3 p-4 rounded-xl bg-[#250B12] border border-[#C9A227]/20"
              >
                <ShieldCheck className="w-5 h-5 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-serif font-semibold text-white text-sm">Authenticité Certifiée</h4>
                  <p className="text-xs text-[#EAE1D3]/70">Directement approvisionné auprès des propriétés châteaux.</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-start space-x-3 p-4 rounded-xl bg-[#250B12] border border-[#C9A227]/20"
              >
                <GlassWater className="w-5 h-5 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-serif font-semibold text-white text-sm">Conseil Sommelier</h4>
                  <p className="text-xs text-[#EAE1D3]/70">Accompagnement personnalisé pour mariages et banquets.</p>
                </div>
              </motion.div>
            </div>

            <div className="pt-4">
              <a
                href="#catalog"
                className="inline-flex items-center space-x-2 text-sm font-semibold uppercase tracking-wider text-[#D4AF37] hover:text-white border-b border-[#D4AF37] hover:border-white pb-1 transition-colors"
              >
                <span>Explorer notre sélection d'exception</span>
                <span>→</span>
              </a>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
