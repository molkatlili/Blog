"use client";

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitMessage('Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#EDF2F7]">
      <Navbar transparent={true} />

      {/* Hero Section - Élégant et impactant */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#3182CE] via-[#3182CE] to-[#38A169]/90 py-28">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Contactez-nous
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto leading-relaxed">
            Nous sommes là pour répondre à vos questions et vous accompagner dans vos projets de développement durable.
          </p>
        </div>
      </section>

      {/* Coordonnées + Formulaire */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-16">
            {/* Colonne gauche : Infos */}
            <div className="space-y-12">
              <div>
                <span className="inline-block bg-[#3182CE]/10 text-[#3182CE] font-bold text-sm px-5 py-2 rounded-full mb-6">
                  Nos Coordonnées
                </span>
                <h2 className="text-4xl font-bold text-[#2D3748] mb-6">Entrons en contact</h2>
                <p className="text-lg text-gray-600">
                  Nous sommes toujours ravis d'échanger avec vous. N'hésitez pas à nous contacter !
                </p>
              </div>

              <div className="space-y-8">
                {[
                  { icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z", title: "Adresse", content: "Centre de Développement Durable\nRue de la Corniche, Mahdia\nTunisie 5100", color: "#3182CE" },
                  { icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z", title: "Téléphone", content: "+216 73 000 000\n+216 98 765 432", color: "#38A169" },
                  { icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z", title: "Email", content: "contact@mahdiabluegreen.tn\ninfo@mahdiabluegreen.tn", color: "#3182CE" },
                  { icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", title: "Horaires", content: "Lun-Ven : 8h00 - 18h00\nSamedi : 9h00 - 13h00\nDimanche : Fermé", color: "#38A169" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-5 group">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br from-${item.color === "#3182CE" ? "[#3182CE]" : "[#38A169]"} to-${item.color === "#3182CE" ? "[#3182CE]/70" : "[#38A169]/70"} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                      <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-[#2D3748] mb-1">{item.title}</h3>
                      <p className="text-gray-600 whitespace-pre-line leading-relaxed">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#2D3748] mb-5">Suivez-nous</h3>
                <div className="flex gap-4">
                  {['Facebook', 'Twitter', 'LinkedIn', 'Instagram'].map((social) => (
                    <a key={social} href="#" className="w-12 h-12 bg-[#3182CE] hover:bg-[#2c5282] text-white rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all">
                      <span className="text-xs font-bold">{social[0]}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Colonne droite : Formulaire */}
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-[#3182CE]/5 to-[#38A169]/5 rounded-3xl p-10 shadow-xl">
                <div className="mb-8">
                  <span className="inline-block bg-[#38A169]/10 text-[#38A169] font-bold text-sm px-5 py-2 rounded-full mb-4">
                    Envoyez-nous un message
                  </span>
                  <h2 className="text-4xl font-bold text-[#2D3748]">Nous sommes à votre écoute</h2>
                </div>

                {submitMessage && (
                  <div className="mb-8 p-6 bg-green-50 border border-green-200 text-green-800 rounded-2xl flex items-center gap-3">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                    {submitMessage}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <input type="text" name="name" required value={formData.name} onChange={handleChange}
                      placeholder="Nom complet *" className="px-6 py-4 rounded-xl border border-gray-300 focus:border-[#3182CE] focus:ring-4 focus:ring-[#3182CE]/20 transition-all outline-none text-gray-800 placeholder-gray-500" />
                    <input type="email" name="email" required value={formData.email} onChange={handleChange}
                      placeholder="Email *" className="px-6 py-4 rounded-xl border border-gray-300 focus:border-[#3182CE] focus:ring-4 focus:ring-[#3182CE]/20 transition-all outline-none text-gray-800 placeholder-gray-500" />
                  </div>

                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange}
                    placeholder="Téléphone (facultatif)" className="w-full px-6 py-4 rounded-xl border border-gray-300 focus:border-[#3182CE] focus:ring-4 focus:ring-[#3182CE]/20 transition-all outline-none text-gray-800 placeholder-gray-500" />

                  <select name="subject" required value={formData.subject} onChange={handleChange}
                    className="w-full px-6 py-4 rounded-xl border border-gray-300 focus:border-[#3182CE] focus:ring-4 focus:ring-[#3182CE]/20 transition-all outline-none text-gray-800">
                    <option value="">Sélectionnez un sujet *</option>
                    <option>Adhésion à l'association</option>
                    <option>Proposition de projet</option>
                    <option>Partenariat</option>
                    <option>Bénévolat</option>
                    <option>Demande d'information</option>
                    <option>Autre</option>
                  </select>

                  <textarea name="message" required rows={6} value={formData.message} onChange={handleChange}
                    placeholder="Votre message *"
                    className="w-full px-6 py-4 rounded-xl border border-gray-300 focus:border-[#3182CE] focus:ring-4 focus:ring-[#3182CE]/20 transition-all outline-none resize-none text-gray-800 placeholder-gray-500"></textarea>

                  <div className="flex items-center gap-3">
                    <input type="checkbox" id="privacy" required className="w-5 h-5 text-[#3182CE] rounded" />
                    <label htmlFor="privacy" className="text-gray-700">
                      J'accepte la <a href="#" className="text-[#3182CE] font-bold hover:underline">politique de confidentialité</a> *
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-5 bg-gradient-to-r from-[#3182CE] to-[#38A169] text-white font-bold text-lg rounded-xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300"
                  >
                    {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Carte */}
      <section className="py-24 bg-[#EDF2F7]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="inline-block bg-[#3182CE]/10 text-[#3182CE] font-bold text-sm px-5 py-2 rounded-full mb-6">
            Localisation
          </span>
          <h2 className="text-4xl font-bold text-[#2D3748] mb-6">Retrouvez-nous à Mahdia</h2>
          <div className="bg-gradient-to-br from-[#3182CE]/20 to-[#38A169]/20 rounded-3xl h-96 flex items-center justify-center shadow-2xl">
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-6 bg-white rounded-full shadow-xl flex items-center justify-center">
                <svg className="w-12 h-12 text-[#3182CE]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <p className="text-2xl font-bold text-[#2D3748]">Rue de la Corniche, Mahdia</p>
              <p className="text-gray-600 mt-2">Nous serions ravis de vous accueillir !</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="inline-block bg-[#38A169]/10 text-[#38A169] font-bold text-sm px-5 py-2 rounded-full mb-6">
            Questions Fréquentes
          </span>
          <h2 className="text-4xl font-bold text-[#2D3748] mb-16">Tout ce que vous devez savoir</h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              { q: "Comment devenir membre ?", a: "Remplissez le formulaire en sélectionnant « Adhésion ». Nous vous recontacterons rapidement." },
              { q: "Quels sont les frais d'adhésion ?", a: "50 DT pour les particuliers • 200 DT pour les entreprises • Tarifs réduits pour étudiants." },
              { q: "Comment participer aux projets ?", a: "En tant que membre, vous avez accès à tous nos projets en cours et pouvez en proposer de nouveaux." },
              { q: "Comment proposer un partenariat ?", a: "Utilisez le formulaire en choisissant « Partenariat ». Nous étudierons votre proposition avec attention." }
            ].map((faq, i) => (
              <div key={i} className="bg-[#EDF2F7] rounded-2xl p-8 text-left hover:shadow-xl transition-shadow">
                <h3 className="text-xl font-bold text-[#2D3748] mb-3">{faq.q}</h3>
                <p className="text-gray-700 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
