"use client";

import Link from 'next/link';
import Navbar from '../../components/Navbar';

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar transparent={true} />

      {/* Hero Section - Plus moderne */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#3182CE] via-[#3182CE] to-[#38A169]/80 py-24">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            À propos de <span className="text-[#EDF2F7]">MAHDIA</span> Blue & Green
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto leading-relaxed">
            Ensemble pour un développement durable de notre région à travers l'économie bleue et verte.
          </p>
        </div>
      </section>

      {/* Notre Mission - Design premium */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block bg-[#3182CE]/10 text-[#3182CE] text-sm font-semibold px-4 py-2 rounded-full mb-6">
                Notre Mission
              </span>
              <h2 className="text-4xl font-bold text-[#2D3748] mb-6">
                Transformer Mahdia en un modèle de développement durable
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                MAHDIA Blue & Green est une initiative citoyenne qui promeut et soutient le développement durable dans la région de Mahdia. Nous croyons en un avenir où prospérité économique et préservation environnementale vont de pair.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Notre approche repose sur deux piliers : l'<strong className="text-[#3182CE]">économie bleue</strong> (valorisation responsable des ressources marines) et l'<strong className="text-[#38A169]">économie verte</strong> (pratiques agricoles et industrielles durables).
              </p>

              <div className="grid grid-cols-2 gap-8 mt-10">
                <div className="text-center bg-[#EDF2F7] rounded-2xl py-8 px-6 hover:shadow-lg transition-shadow">
                  <div className="text-5xl font-bold text-[#3182CE]">500+</div>
                  <p className="text-gray-700 mt-2 font-medium">Membres actifs</p>
                </div>
                <div className="text-center bg-[#EDF2F7] rounded-2xl py-8 px-6 hover:shadow-lg transition-shadow">
                  <div className="text-5xl font-bold text-[#38A169]">12</div>
                  <p className="text-gray-700 mt-2 font-medium">Projets réalisés</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#3182CE]/20 to-[#38A169]/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-gradient-to-br from-[#3182CE] to-[#38A169] rounded-3xl p-12 flex items-center justify-center shadow-2xl">
                <svg className="w-48 h-48 text-white opacity-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nos Valeurs - Cartes élégantes */}
      <section className="py-24 bg-[#EDF2F7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <span className="inline-block bg-[#38A169]/10 text-[#38A169] text-sm font-semibold px-4 py-2 rounded-full mb-6">
            Nos Valeurs
          </span>
          <h2 className="text-4xl font-bold text-[#2D3748] mb-6">Les principes qui nous guident</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-16">
            Notre action repose sur des valeurs fortes qui définissent notre engagement envers la communauté et l'environnement.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              { title: "Durabilité", icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253", color: "#3182CE" },
              { title: "Collaboration", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z", color: "#38A169" },
              { title: "Innovation", icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z", color: "#3182CE" },
              { title: "Passion", icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z", color: "#38A169" }
            ].map((valeur, i) => (
              <div key={i} className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className={`w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center bg-gradient-to-br from-${valeur.color === "#3182CE" ? "[#3182CE]" : "[#38A169]"} to-${valeur.color === "#3182CE" ? "[#3182CE]/70" : "[#38A169]/70"}`}>
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={valeur.icon} />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#2D3748] mb-3">{valeur.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {valeur.title === "Durabilité" && "Préserver nos ressources pour les générations futures."}
                  {valeur.title === "Collaboration" && "Unir tous les acteurs pour un impact collectif."}
                  {valeur.title === "Innovation" && "Explorer des solutions nouvelles et efficaces."}
                  {valeur.title === "Passion" && "Un engagement profond pour Mahdia et son avenir."}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Équipe - Style premium */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block bg-[#3182CE]/10 text-[#3182CE] text-sm font-semibold px-4 py-2 rounded-full mb-6">
              Notre Équipe
            </span>
            <h2 className="text-4xl font-bold text-[#2D3748] mb-6">Les leaders de notre mouvement</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Une équipe passionnée et diversifiée, unie par une vision commune.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              { name: "Mohamed Karoui", role: "Président Fondateur", color: "from-[#3182CE] to-[#3182CE]/80" },
              { name: "Fatma Ben Ali", role: "Directrice des Opérations", color: "from-[#38A169] to-[#38A169]/80" },
              { name: "Sami Jbeli", role: "Coordinateur Technique", color: "from-[#3182CE] to-[#3182CE]/80" },
              { name: "Leila Toumi", role: "Responsable Communication", color: "from-orange-500 to-red-500" }
            ].map((membre) => (
              <div key={membre.name} className="group text-center">
                <div className={`w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br ${membre.color} flex items-center justify-center text-white text-3xl font-bold shadow-xl group-hover:scale-110 transition-transform duration-300`}>
                  {membre.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="text-xl font-bold text-[#2D3748]">{membre.name}</h3>
                <p className="text-[#3182CE] font-semibold mt-1">{membre.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 bg-gradient-to-r from-[#3182CE] to-[#38A169]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold text-white mb-8">Rejoignez le mouvement</h2>
          <p className="text-2xl text-white/90 mb-12">
            Ensemble, construisons l'avenir durable de Mahdia.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/contact" className="bg-white text-[#3182CE] px-10 py-5 rounded-xl text-xl font-bold hover:bg-gray-100 hover:shadow-2xl transition-all">
              Devenir membre
            </Link>
            <Link href="/don" className="border-4 border-white text-white px-10 py-5 rounded-xl text-xl font-bold hover:bg-white hover:text-[#3182CE] transition-all">
              Faire un don
            </Link>
          </div>
        </div>
      </section>

      {/* Footer propre et moderne */}
      <footer className="bg-[#2D3748] text-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-10">
            <div>
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-[#3182CE] rounded-full mr-4"></div>
                <div>
                  <div className="text-2xl font-bold">MAHDIA</div>
                  <div className="text-[#38A169]">Blue & Green</div>
                </div>
              </div>
              <p className="text-gray-400">Pour un avenir durable et prospère.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Navigation</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/" className="hover:text-white">Accueil</Link></li>
                <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
                <li><Link href="/projects" className="hover:text-white">Projets</Link></li>
                <li><Link href="/about" className="hover:text-white">À propos</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>contact@mahdiabluegreen.tn</li>
                <li>+216 73 000 000</li>
                <li>Mahdia, Tunisie</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Suivez-nous</h4>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-[#3182CE] rounded-full"></div>
                <div className="w-10 h-10 bg-[#3182CE] rounded-full"></div>
                <div className="w-10 h-10 bg-[#3182CE] rounded-full"></div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
            2025 MAHDIA Blue & Green. Tous droits réservés.
          </div>
        </div>
      </footer>
    </div>
  );
}