"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import SignIn from './SignIn';
import SignUp from './SignUp';

export default function Navbar({ transparent = false, isLoggedIn = false }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);

  const handleLogout = () => {
    // Effacer les données de session
    localStorage.removeItem('userProfile');
    localStorage.removeItem('userPosts');
    // Rediriger vers l'accueil
    window.location.href = '/';
  };

  const navItems = [
    { name: 'Accueil', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: 'Projets', href: '/projects' },
    { name: 'Événements', href: '/events' },
    { name: 'Équipe', href: '/team' },
    { name: 'À propos', href: '/about' },
    { name: 'Contact', href: '/contact' }
  ];

  return (
    <header className={`${transparent ? 'bg-transparent absolute' : 'bg-white shadow-sm sticky'} top-0 z-50 w-full`}>
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center">
            <img 
              src="/images/logo_.png" 
              alt="MAHDIA Blue & Green Logo" 
              className="w-10 h-10 mr-3 transition-all duration-300 hover:scale-110 hover:shadow-lg"
            />
            <div className="flex flex-col">
              <span className={`text-xl font-bold ${transparent ? 'text-white' : 'text-gray-900'}`}>MAHDIA</span>
              <span className={`text-sm ${transparent ? 'text-blue-200' : 'text-blue-600'}`}>Blue & Green</span>
            </div>
          </Link>

          {/* Menu desktop */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`transition-colors ${
                  pathname === item.href
                    ? transparent ? 'text-white font-semibold border-b-2 border-white' : 'text-blue-600 font-semibold border-b-2 border-blue-600'
                    : transparent ? 'text-white hover:text-blue-200' : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Button hamburger mobile */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden focus:outline-none ${transparent ? 'text-white' : 'text-gray-700'}`}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
            </svg>
          </button>

          {/* Button Rejoindre/Déconnecter desktop */}
          {!isLoggedIn ? (
            <button 
              onClick={() => setShowSignIn(true)}
              className={`${transparent ? 'hidden md:inline-block bg-white text-blue-600 hover:bg-blue-50' : 'hidden md:inline-block bg-blue-600 text-white hover:bg-blue-700'} px-6 py-2 rounded-lg transition-colors font-medium whitespace-nowrap`}
            >
              Rejoindre
            </button>
          ) : (
            <button 
              onClick={handleLogout}
              className={`${transparent ? 'hidden md:inline-block bg-white text-blue-600 hover:bg-blue-50' : 'hidden md:inline-block bg-blue-600 text-white hover:bg-blue-700'} px-6 py-2 rounded-lg transition-colors font-medium whitespace-nowrap`}
            >
              Déconnecter
            </button>
          )}
        </div>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <nav className={`${transparent ? 'bg-transparent' : 'bg-white shadow-md'} md:hidden px-4 pt-2 pb-4 space-y-2`}>
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`block transition-colors ${
                pathname === item.href
                  ? transparent ? 'text-white font-semibold' : 'text-blue-600 font-semibold'
                  : transparent ? 'text-white hover:text-blue-200' : 'text-gray-700 hover:text-blue-600'
              }`}
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}

          {!isLoggedIn ? (
            <button 
              onClick={() => setShowSignIn(true)}
              className={`${transparent ? 'w-full bg-white text-blue-600 hover:bg-blue-50' : 'w-full bg-blue-600 text-white hover:bg-blue-700'} px-4 py-2 rounded-lg transition-colors font-medium whitespace-nowrap`}
            >
              Rejoindre
            </button>
          ) : (
            <button 
              onClick={handleLogout}
              className={`${transparent ? 'w-full bg-white text-blue-600 hover:bg-blue-50' : 'w-full bg-blue-600 text-white hover:bg-blue-700'} px-4 py-2 rounded-lg transition-colors font-medium whitespace-nowrap`}
            >
              Déconnecter
            </button>
          )}
        </nav>
      )}

      {/* Auth Components */}
      <SignIn 
        isOpen={showSignIn}
        onClose={() => setShowSignIn(false)}
        onSwitchToSignUp={() => {
          setShowSignIn(false);
          setShowSignUp(true);
        }}
      />

      <SignUp 
        isOpen={showSignUp}
        onClose={() => setShowSignUp(false)}
        onSwitchToSignIn={() => {
          setShowSignUp(false);
          setShowSignIn(true);
        }}
      />
    </header>
  );
}
