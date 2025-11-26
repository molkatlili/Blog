"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Waves, ArrowRight, Menu, X, ChevronLeft, ChevronRight, Sparkles, Users, Target, Clock, Heart, Mail, Facebook, Twitter, Instagram } from "lucide-react";
import Navbar from "@/components/Navbar";
const slides = [
  {
    image: "/images/swiper1.png",
    title: "Votre avis compte",
    description: "Rejoignez la conversation et contribuez au développement durable de notre communauté",
    gradient: "from-cyan-500/30 to-blue-600/40"
  },
  {
    image: "/images/swiper2.png",
    title: "Ensemble pour Mahdia",
    description: "Bâtissons un avenir durable avec l’économie bleue et verte",
    gradient: "from-emerald-500/30 to-teal-600/40"
  }
];
export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroRef = useRef(null);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.3]);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50 to-emerald-50 overflow-hidden">
        <Navbar transparent={true} />
        {/* HERO ANIMÉ ULTRA PREMIUM */}
        <section ref={heroRef} className="relative h-screen overflow-hidden">
          <motion.div style={{ y, opacity }} className="absolute inset-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ scale: 1.2, opacity: 0, filter: "blur(10px)" }}
                animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
                exit={{ scale: 0.8, opacity: 0, filter: "blur(10px)" }}
                transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="absolute inset-0"
              >
                <img
                  src={slides[currentSlide].image}
                  alt="Hero"
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-r ${slides[currentSlide].gradient} mix-blend-multiply`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40" />
              </motion.div>
            </AnimatePresence>
          </motion.div>
          <div className="relative h-full flex items-center justify-center z-10">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 100, rotateX: 25 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-center max-w-5xl px-6"
            >
              <motion.div
                initial={{ opacity: 0, x: -100, rotateZ: -10 }}
                animate={{ opacity: 1, x: 0, rotateZ: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-500 to-cyan-600 text-white px-6 py-3 rounded-full text-sm font-bold mb-8 shadow-2xl backdrop-blur-xl border border-white/20"
              >
                <Sparkles className="w-5 h-5" />
                Participation Citoyenne Active
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 80, skewY: 3 }}
                animate={{ opacity: 1, y: 0, skewY: 0 }}
                transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/80 drop-shadow-2xl"
              >
                {slides[currentSlide].title}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 60, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto font-light leading-relaxed"
              >
                {slides[currentSlide].description}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 100, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1.4, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="flex flex-col sm:flex-row gap-6 justify-center items-center"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative px-10 py-5 bg-gradient-to-r from-emerald-500 to-cyan-600 text-white text-lg font-bold rounded-2xl shadow-2xl overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Participer maintenant <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition" />
                  </span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition duration-300" />
                </motion.button>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative bg-white/10 backdrop-blur-xl border border-white/30 rounded-2xl px-6 py-5 shadow-2xl"
                >
                  <input
                    type="email"
                    placeholder="Votre email"
                    className="bg-transparent text-white placeholder-white/70 outline-none w-64"
                  />
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
          {/* Flèches + Dots */}
          <button onClick={prevSlide} className="absolute left-8 top-1/2 -translate-y-1/2 z-20 group">
            <div className="p-4 bg-white/20 backdrop-blur-xl rounded-full shadow-2xl group-hover:bg-white/40 transition">
              <ChevronLeft className="w-8 h-8 text-white" />
            </div>
          </button>
          <button onClick={nextSlide} className="absolute right-8 top-1/2 -translate-y-1/2 z-20 group">
            <div className="p-4 bg-white/20 backdrop-blur-xl rounded-full shadow-2xl group-hover:bg-white/40 transition">
              <ChevronRight className="w-8 h-8 text-white" />
            </div>
          </button>
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`transition-all duration-500 ${i === currentSlide ? "w-12 h-3 bg-white" : "w-3 h-3 bg-white/50"} rounded-full`}
              />
            ))}
          </div>
          {/* Vague animée en bas */}
          <div className="absolute bottom-0 left-0 right-0">
            <Waves className="w-full h-32 text-white/10 animate-pulse" />
          </div>
        </section>
        {/* Section Vision */}
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="space-y-8"
            >
              <span className="inline-block bg-gradient-to-r from-emerald-100 to-cyan-100 text-emerald-700 px-6 py-3 rounded-full font-bold text-sm">
                Notre Vision
              </span>
              <h2 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                Une économie bleue et verte pour Mahdia
              </h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto">
                Ensemble, valorisons les richesses marines et agricoles de notre région pour un développement durable et responsable.
              </p>
            </motion.div>
            <div className="grid md:grid-cols-4 gap-8 mt-16">
              {[
                { icon: Waves, title: "Économie Bleue", color: "from-cyan-500 to-blue-600" },
                { icon: Target, title: "Économie Verte", color: "from-emerald-500 to-teal-600" },
                { icon: Sparkles, title: "Innovation", color: "from-purple-500 to-pink-600" },
                { icon: Users, title: "Participation", color: "from-orange-500 to-red-600" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 100, scale: 0.8, rotateX: 15 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.2, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
                  whileHover={{ y: -15, scale: 1.05, rotateX: -5 }}
                  className="group"
                >
                  <div className="bg-white rounded-3xl shadow-xl p-10 hover:shadow-2xl transition-all duration-500 border border-gray-100">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${item.color} p-5 mb-6 mx-auto shadow-lg group-hover:scale-110 transition`}>
                      <item.icon className="w-full h-full text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-gray-600">Développement durable et innovation au cœur de nos actions.</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        {/* Blog Preview */}
        <section className="py-24 bg-gradient-to-b from-transparent to-cyan-50">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-center mb-16"
            >
              <a href="/blog" className="inline-block bg-gradient-to-r from-cyan-100 to-emerald-100 text-cyan-700 px-6 py-3 rounded-full font-bold text-sm mb-6">
                Blog & Actualités
              </a>
              <h2 className="text-5xl font-black text-gray-900 mb-6">Derniers Articles</h2>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-10">
              {[1, 2, 3].map((i) => (
                <motion.article
                  key={i}
                  initial={{ opacity: 0, y: 120, scale: 0.85, rotateY: 10 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1, rotateY: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.15, duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                  whileHover={{ y: -20, scale: 1.03, rotateY: -5 }}
                  className="bg-white rounded-3xl shadow-xl overflow-hidden group cursor-pointer"
                >
                  <div className="h-64 bg-gradient-to-br from-cyan-400 to-emerald-500 relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition" />
                    <div className="absolute bottom-6 left-6 text-white">
                      <span className="bg-white/20 backdrop-blur px-4 py-2 rounded-full text-sm font-bold">
                        Économie Bleue
                      </span>
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-cyan-600 transition">
                      Innovation révolutionnaire en pêche durable
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Découvrez comment les pêcheurs de Mahdia réduisent de 60% leurs captures accidentelles.
                    </p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Il y a 3 jours</span>
                      <span className="text-cyan-600 font-bold flex items-center gap-2">
                        Lire plus <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition" />
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
        {/* Témoignages avec carrousel */}
        <section className="py-24 bg-gradient-to-r from-cyan-600 to-emerald-600 text-white">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-5xl font-black mb-16">Ce que disent nos membres</h2>
            <div className="grid md:grid-cols-3 gap-10">
              {["Sara Ben Mahmoud", "Mohamed Jemni", "Leila Karray"].map((name, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 150, scale: 0.7, rotateZ: 5 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1, rotateZ: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.2, duration: 1.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                  whileHover={{ y: -25, scale: 1.05, rotateZ: -2 }}
                  className="bg-white/10 backdrop-blur-xl rounded-3xl p-10 border border-white/20"
                >
                  <div className="flex justify-center mb-6">
                    {[...Array(5)].map((_, j) => (
                      <Heart key={j} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-lg italic mb-8 leading-relaxed">
                    "Une initiative extraordinaire qui transforme réellement la vie des citoyens et protège notre environnement."
                  </p>
                  <div className="font-bold text-xl">{name}</div>
                  <div className="text-sm opacity-80">Membre actif depuis 2023</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        {/* Footer Premium */}
        <footer className="bg-gradient-to-b from-gray-900 to-black text-white py-20">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-emerald-600 rounded-2xl flex items-center justify-center">
                  <Waves className="w-10 h-10 text-white" />
                </div>
                <div>
                  <div className="text-3xl font-black">MAHDIA</div>
                  <div className="text-cyan-400 font-bold">Blue & Green</div>
                </div>
              </div>
              <p className="text-gray-400">
                Ensemble pour un avenir durable, innovant et solidaire.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-xl mb-6">Liens</h3>
              <ul className="space-y-3 text-gray-400">
                <li><Link href="/blog" className="hover:text-cyan-400 transition">Blog</Link></li>
                <li><Link href="/projets" className="hover:text-cyan-400 transition">Projets</Link></li>
                <li><Link href="/evenements" className="hover:text-cyan-400 transition">Événements</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-xl mb-6">Newsletter</h3>
              <div className="flex">
                <input type="email" placeholder="Votre email" className="bg-white/10 backdrop-blur px-6 py-4 rounded-l-2xl flex-1 outline-none" />
                <button className="bg-gradient-to-r from-cyan-500 to-emerald-600 px-8 py-4 rounded-r-2xl font-bold hover:shadow-2xl transition">
                  <Mail className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="flex gap-6 justify-center md:justify-end items-center">
              <Facebook className="w-10 h-10 hover:text-cyan-400 cursor-pointer transition" />
              <Twitter className="w-10 h-10 hover:text-cyan-400 cursor-pointer transition" />
              <Instagram className="w-10 h-10 hover:text-cyan-400 cursor-pointer transition" />
            </div>
          </div>
          <div className="text-center text-gray-500 mt-16 text-sm">
            © 2025 MAHDIA Blue & Green • Tous droits réservés
          </div>
        </footer>
      </div>
    </>
  );
}