"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '../../../components/Navbar';

export default function BlogPostPage() {
  const router = useRouter();
  const [relatedPosts, setRelatedPosts] = useState([
    {
      id: 2,
      title: "La Révolution Bio à Mahdia",
      category: "Agriculture",
      date: "12 Mars 2024",
      author: "Fatma Jbeli",
      excerpt: "Comment 50 agriculteurs locaux ont transformé leurs pratiques pour cultiver des produits biologiques.",
    },
    {
      id: 3,
      title: "Écotourisme: Le Futur de Mahdia",
      category: "Tourisme",
      date: "10 Mars 2024",
      author: "Mohamed Toumi",
      excerpt: "Les initiatives innovantes qui positionnent Mahdia comme une destination phare.",
    },
    {
      id: 4,
      title: "Startups Vertes: L'Incubateur du Succès",
      category: "Innovation",
      date: "8 Mars 2024",
      author: "Sara Kallel",
      excerpt: "Portrait de 5 startups locales qui réinventent l'économie circulaire.",
    }
  ]);

  // Simuler la récupération de l'article basé sur l'ID
  const post = {
    id: 1,
    title: "Nouvelles Techniques de Pêche Durable",
    category: "Économie Bleue",
    date: "15 Mars 2024",
    author: "Dr. Karim Ben Ali",
    excerpt: "Découvrez les innovations révolutionnaires qui transforment la pêche artisanale à Mahdia tout en préservant les écosystèmes marins.",
    content: `
      <h2 class="text-2xl font-bold mb-4">Introduction</h2>
      <p class="mb-4">La pêche artisanale à Mahdia connaît une véritable révolution grâce aux nouvelles techniques durables qui permettent de préserver nos ressources marines tout en améliorant les rendements des pêcheurs locaux.</p>
      
      <h2 class="text-2xl font-bold mb-4">Les Innovations Techniques</h2>
      <p class="mb-4">Plusieurs innovations ont été introduites dans notre région :</p>
      <ul class="list-disc pl-6 mb-4">
        <li>Filets sélectifs qui évitent la capture des juvéniles</li>
        <li>Systèmes de localisation GPS pour optimiser les zones de pêche</li>
        <li>Techniques de conservation à bord qui réduisent le gaspillage</li>
        <li>Pratiques de pêche respectueuses des périodes de reproduction</li>
      </ul>
      
      <h2 class="text-2xl font-bold mb-4">Impact Environnemental</h2>
      <p class="mb-4">Ces nouvelles pratiques ont permis de réduire de 40% l'impact sur les fonds marins et d'augmenter de 25% la durabilité des stocks de poissons.</p>
      
      <h2 class="text-2xl font-bold mb-4">Témoignages des Pêcheurs</h2>
      <blockquote class="border-l-4 border-blue-500 pl-4 italic mb-4">
        "Grâce à ces nouvelles techniques, je préserve l'environnement et mes revenus ont augmenté. C'est gagnant-gagnant !" - Mohamed Jemni, pêcheur artisanal
      </blockquote>
      
      <h2 class="text-2xl font-bold mb-4">Formation et Accompagnement</h2>
      <p class="mb-4">MAHDIA Blue & Green organise régulièrement des sessions de formation pour les pêcheurs souhaitant adopter ces pratiques durables.</p>
      
      <h2 class="text-2xl font-bold mb-4">Perspectives d'Avenir</h2>
      <p class="mb-4">L'objectif est d'étendre ces techniques à tous les pêcheurs de la région d'ici 2025, faisant de Mahdia un modèle de pêche durable en Méditerranée.</p>
    `,
    imageColor: "from-blue-400 to-cyan-500",
    icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Breadcrumb */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-gray-500 hover:text-gray-700">Accueil</Link>
            <span className="text-gray-400">/</span>
            <Link href="/blog" className="text-gray-500 hover:text-gray-700">Blog</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">{post.title}</span>
          </nav>
        </div>
      </section>

      {/* Article Header */}
      <section className="bg-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="inline-block bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full mb-4">
              {post.category}
            </span>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{post.title}</h1>
            <div className="flex items-center justify-center text-gray-600 text-sm">
              <span>{post.date}</span>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <Link href={`/profile/${post.author.toLowerCase().replace(/\s+/g, '-').replace('dr-', '')}`} className="flex items-center">
                    <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center mr-3">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 hover:text-blue-600 transition-colors">{post.author}</div>
                      <div className="text-sm text-gray-500">{post.date}</div>
                    </div>
                  </Link>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-sm text-gray-500">
                    <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {post.readTime} de lecture
                  </div>
                  <div className="text-sm text-gray-500">
                    <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    {post.views} vues
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className={`h-64 bg-gradient-to-br ${post.imageColor} rounded-xl flex items-center justify-center mb-8`}>
            <svg className="w-24 h-24 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={post.icon} />
            </svg>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="bg-white py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </div>
          
          {/* Share Buttons */}
          <div className="border-t border-gray-200 mt-12 pt-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Partager cet article</h3>
            <div className="flex space-x-4">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Facebook
              </button>
              <button className="bg-blue-400 text-white px-4 py-2 rounded-lg hover:bg-blue-500 transition-colors flex items-center">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
                Twitter
              </button>
              <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Articles similaires</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedPosts.map((relatedPost) => (
              <article key={relatedPost.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="h-32 bg-gradient-to-br from-gray-400 to-gray-500 flex items-center justify-center">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mr-2">
                      {relatedPost.category}
                    </span>
                    <span className="text-gray-500 text-sm">{relatedPost.date}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{relatedPost.title}</h3>
                  <p className="text-gray-600 mb-4 text-sm">{relatedPost.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">{relatedPost.author}</span>
                    <Link 
                      href={`/blog/${relatedPost.id}`}
                      className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center"
                    >
                      Lire plus <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="bg-blue-600 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Restez informé de nos actualités</h2>
          <p className="text-xl mb-8">Abonnez-vous à notre newsletter pour recevoir les derniers articles et nouvelles de MAHDIA Blue & Green.</p>
          <div className="flex max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre email"
              className="flex-1 px-4 py-3 rounded-l-lg text-gray-900"
            />
            <button className="bg-white text-blue-600 px-6 py-3 rounded-r-lg hover:bg-gray-100 transition-colors font-medium">
              S'abonner
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center mr-3">
                  <div className="w-6 h-6 bg-white rounded-full"></div>
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold text-white">MAHDIA</span>
                  <span className="text-sm text-blue-400">Blue & Green</span>
                </div>
              </div>
              <p className="text-gray-400">
                Ensemble pour un développement durable de notre région.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Liens rapides</h3>
              <ul className="space-y-2">
                <li><Link href="/" className="text-gray-400 hover:text-white transition-colors">Accueil</Link></li>
                <li><Link href="/blog" className="text-gray-400 hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors">À propos</Link></li>
                <li><Link href="/projects" className="text-gray-400 hover:text-white transition-colors">Projets</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Catégories</h3>
              <ul className="space-y-2">
                <li><Link href="/blog?category=Économie Bleue" className="text-gray-400 hover:text-white transition-colors">Économie Bleue</Link></li>
                <li><Link href="/blog?category=Agriculture" className="text-gray-400 hover:text-white transition-colors">Agriculture</Link></li>
                <li><Link href="/blog?category=Tourisme" className="text-gray-400 hover:text-white transition-colors">Tourisme</Link></li>
                <li><Link href="/blog?category=Innovation" className="text-gray-400 hover:text-white transition-colors">Innovation</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li>contact@mahdiabluegreen.tn</li>
                <li>+216 73 000 000</li>
                <li>Mahdia, Tunisie</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">© 2024 MAHDIA Blue & Green. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
