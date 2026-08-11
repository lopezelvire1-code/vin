import { REVIEWS_DATA } from '../data/winesData';
import { motion } from 'framer-motion';
import { Star, Quote, MapPin } from 'lucide-react';

export const ReviewsSection = () => {
  return (
    <section id="reviews" className="py-24 bg-[#120709] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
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
            <span>Témoignages & Distinctions</span>
            <span className="w-8 h-[1px] bg-[#D4AF37]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            La Confiance de nos <span className="text-gold-metallic">Clients Connaisseurs</span>
          </h2>

          <p className="text-[#EAE1D3]/80 text-base font-light">
            Découvrez l'expérience vécue par nos clients, hôteliers, chefs et collectionneurs privés à Cotonou.
          </p>
        </motion.div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS_DATA.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="bg-[#F8F1E7] text-[#120709] rounded-2xl p-8 border-2 border-[#C9A227]/40 shadow-xl relative flex flex-col justify-between"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-[#C9A227]/25">
                <Quote className="w-12 h-12" />
              </div>

              <div className="space-y-4 relative z-10">
                {/* Rating Stars */}
                <div className="flex items-center space-x-1 text-[#C9A227]">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C9A227]" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-sm sm:text-base italic text-[#1C0D11]/90 leading-relaxed font-serif">
                  "{review.quote}"
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#C9A227]/30 flex items-center space-x-4 relative z-10">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#C9A227]"
                />
                <div>
                  <h4 className="font-serif font-bold text-base text-[#120709]">
                    {review.name}
                  </h4>
                  <p className="text-xs font-medium text-[#8B263E]">
                    {review.role}
                  </p>
                  <div className="flex items-center text-[11px] text-[#6B1E2E] mt-0.5 space-x-1">
                    <MapPin className="w-3 h-3 text-[#C9A227]" />
                    <span>{review.location}</span>
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
