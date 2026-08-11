import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

interface ContactSectionProps {
  onShowToast: (msg: string, type: 'success' | 'error') => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onShowToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Demande de renseignement / Réservation',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) {
      onShowToast('Veuillez remplir tous les champs obligatoires (Nom, Téléphone, Message).', 'error');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onShowToast('Votre message a été transmis avec succès à l\'équipe de Cave Prestige Cotonou !', 'success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'Demande de renseignement / Réservation',
        message: ''
      });
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-[#1C0D11] relative overflow-hidden">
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
            <span>Nous Rendre Visite ou Écrire</span>
            <span className="w-8 h-[1px] bg-[#D4AF37]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Contact & <span className="text-gold-metallic">Localisation à Cotonou</span>
          </h2>

          <p className="text-[#EAE1D3]/80 text-base font-light">
            Une question sur un millésime, une commande spéciale ou l'organisation d'une dégustation privée ? Notre sommelier est à votre entière disposition.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Info & Map Column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-8"
          >
            {/* Info Cards */}
            <div className="bg-[#250B12] rounded-2xl border border-[#C9A227]/30 p-8 space-y-6 shadow-xl">
              <h3 className="font-serif text-2xl font-bold text-white border-b border-[#360E18] pb-4">
                La Cave Prestige Cotonou
              </h3>

              <div className="space-y-5 text-sm">
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-xl bg-[#2C0D14] border border-[#C9A227]/30 text-[#D4AF37] flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-white">Adresse de la Cave</h4>
                    <p className="text-[#EAE1D3]/80 text-xs mt-0.5 leading-relaxed">
                      Avenue Jean-Paul II, quartier Haie Vive<br />
                      (Près de l'Hôtel Bénin Marina), Cotonou, Bénin
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-xl bg-[#2C0D14] border border-[#C9A227]/30 text-[#D4AF37] flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-white">Téléphone & WhatsApp</h4>
                    <p className="text-[#EAE1D3]/80 text-xs mt-0.5">
                      +229 95 58 00 21 / +229 97 00 00 00
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-xl bg-[#2C0D14] border border-[#C9A227]/30 text-[#D4AF37] flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-white">Adresse Email</h4>
                    <p className="text-[#EAE1D3]/80 text-xs mt-0.5">
                      contact@caveprestige-bj.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-xl bg-[#2C0D14] border border-[#C9A227]/30 text-[#D4AF37] flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-white">Horaires d'Ouverture</h4>
                    <p className="text-[#EAE1D3]/80 text-xs mt-0.5 leading-relaxed">
                      Lundi – Samedi : 09h00 – 21h00<br />
                      Dimanche : 11h00 – 18h00
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Embed Container */}
            <div className="rounded-2xl overflow-hidden border border-[#C9A227]/30 shadow-xl h-64 relative bg-[#120709]">
              <iframe
                title="Localisation Cave Prestige Cotonou"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15858.91880468494!2d2.3929424!3d6.3533816!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x102355e1a14ebbd7%3A0xb304ef2c2c0dd908!2sHaie%20Vive%2C%20Cotonou%2C%20Benin!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'contrast(1.1) brightness(0.9)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </motion.div>

          {/* Interactive Contact Form Column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 bg-[#250B12] rounded-2xl border border-[#C9A227]/30 p-8 shadow-xl space-y-6"
          >
            <div>
              <h3 className="font-serif text-2xl font-bold text-white mb-1">
                Envoyez-nous un Message
              </h3>
              <p className="text-xs text-[#EAE1D3]/70 font-light">
                Remplissez ce formulaire et notre sommelier vous recontactera sous 2 heures.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF37] mb-2">
                    Votre Nom complet *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="ex: Jean SODJINOU"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1C0D11] border border-[#C9A227]/30 rounded-xl text-sm text-white placeholder-[#EAE1D3]/30 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF37] mb-2">
                    Numéro Téléphone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="ex: +229 97 00 00 00"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1C0D11] border border-[#C9A227]/30 rounded-xl text-sm text-white placeholder-[#EAE1D3]/30 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF37] mb-2">
                  Adresse Email
                </label>
                <input
                  type="email"
                  placeholder="ex: client@gmail.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-[#1C0D11] border border-[#C9A227]/30 rounded-xl text-sm text-white placeholder-[#EAE1D3]/30 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF37] mb-2">
                  Sujet de votre demande
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 bg-[#1C0D11] border border-[#C9A227]/30 rounded-xl text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="Demande de renseignement / Réservation">Demande de renseignement / Réservation</option>
                  <option value="Commande de Grand Cru / Champagne">Commande de Grand Cru / Champagne</option>
                  <option value="Organisation d'un Événement à Cotonou">Organisation d'un Événement à Cotonou</option>
                  <option value="Création de Cave Personnelle">Création de Cave Personnelle</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF37] mb-2">
                  Votre Message *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Précisez votre demande, vos préférences de vins ou la date de votre événement..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-[#1C0D11] border border-[#C9A227]/30 rounded-xl text-sm text-white placeholder-[#EAE1D3]/30 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 rounded-xl bg-gold-gradient hover:bg-gold-gradient-hover text-[#120709] font-bold text-sm uppercase tracking-wider shadow-lg shadow-[#D4AF37]/20 transition-all flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <span>Envoi en cours...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Envoyer le Message</span>
                  </>
                )}
              </motion.button>

            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
