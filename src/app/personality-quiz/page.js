"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import { useRouter } from 'next/navigation';

export default function PersonalityQuiz() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Vérifier si l'utilisateur a déjà un profil
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      // Rediriger vers la page de profil
      router.push('/profile');
      return;
    }
    setIsLoading(false);
  }, [router]);

  const questions = [
    {
      id: 1,
      question: "Quel aspect du développement durable vous intéresse le plus ?",
      options: [
        { text: "Protection des océans et écosystèmes marins", value: "ocean", icon: "🌊" },
        { text: "Agriculture biologique et alimentation locale", value: "agriculture", icon: "🌱" },
        { text: "Énergies renouvelables et efficacité énergétique", value: "energy", icon: "⚡" },
        { text: "Éducation et sensibilisation environnementale", value: "education", icon: "📚" }
      ]
    },
    {
      id: 2,
      question: "Comment préférez-vous contribuer aux projets ?",
      options: [
        { text: "Bénévolat actif sur le terrain", value: "volunteer", icon: "🤝" },
        { text: "Soutien financier et dons", value: "financial", icon: "💰" },
        { text: "Compétences professionnelles et conseil", value: "skills", icon: "💼" },
        { text: "Partage d'expériences et sensibilisation", value: "awareness", icon: "📢" }
      ]
    },
    {
      id: 3,
      question: "Quelle est votre disponibilité ?",
      options: [
        { text: "Quelques heures par semaine", value: "few_hours", icon: "⏰" },
        { text: "Un week-end par mois", value: "weekend", icon: "📅" },
        { text: "Pendant les vacances scolaires", value: "holidays", icon: "🏖️" },
        { text: "Selon les projets et opportunités", value: "flexible", icon: "🔄" }
      ]
    },
    {
      id: 4,
      question: "Quel type d'activités vous attire le plus ?",
      options: [
        { text: "Nettoyage de plages et côtes", value: "cleanup", icon: "🏖️" },
        { text: "Plantation d'arbres et jardins communautaires", value: "planting", icon: "🌳" },
        { text: "Événements culturels et festivals", value: "events", icon: "🎉" },
        { text: "Ateliers éducatifs et formations", value: "workshops", icon: "🎓" }
      ]
    },
    {
      id: 5,
      question: "Quel est votre principal objectif ?",
      options: [
        { text: "Protéger l'environnement local", value: "environment", icon: "🌍" },
        { text: "Renforcer la communauté locale", value: "community", icon: "👥" },
        { text: "Développer de nouvelles compétences", value: "skills_dev", icon: "📈" },
        { text: "Créer des opportunités économiques", value: "economy", icon: "💼" }
      ]
    }
  ];

  const handleAnswer = (questionId, value) => {
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setIsCompleted(true);
      // Sauvegarder le profil dans localStorage
      const personality = getPersonalityTypeFromAnswers(newAnswers);
      const userProfile = {
        ...personality,
        answers: newAnswers,
        completedAt: new Date().toISOString()
      };
      localStorage.setItem('userProfile', JSON.stringify(userProfile));
    }
  };

  const getPersonalityTypeFromAnswers = (answersData) => {
    const values = Object.values(answersData);
    
    if (values.includes("ocean") || values.includes("cleanup")) {
      return {
        type: "Gardien des Océans",
        description: "Vous êtes passionné par la protection marine et la préservation des côtes.",
        color: "blue",
        projects: ["Nettoyage des plages", "Surveillance des écosystèmes", "Éducation marine"]
      };
    } else if (values.includes("agriculture") || values.includes("planting")) {
      return {
        type: "Champion de l'Agriculture Durable",
        description: "Vous croyez en une agriculture respectueuse de l'environnement.",
        color: "green",
        projects: ["Jardins communautaires", "Marchés bio", "Formation agricole"]
      };
    } else if (values.includes("volunteer") || values.includes("community")) {
      return {
        type: "Bâtisseur de Communauté",
        description: "Vous aimez rassembler les gens et créer des liens sociaux.",
        color: "purple",
        projects: ["Événements locaux", "Réseaux de bénévoles", "Projets collaboratifs"]
      };
    } else {
      return {
        type: "Innovateur Écologique",
        description: "Vous recherchez des solutions créatives aux défis environnementaux.",
        color: "orange",
        projects: ["Technologies vertes", "Éducation innovante", "Projets pilotes"]
      };
    }
  };

  const getPersonalityType = () => {
    const values = Object.values(answers);
    
    if (values.includes("ocean") || values.includes("cleanup")) {
      return {
        type: "Gardien des Océans",
        description: "Vous êtes passionné par la protection marine et la préservation des côtes.",
        color: "blue",
        projects: ["Nettoyage des plages", "Surveillance des écosystèmes", "Éducation marine"]
      };
    } else if (values.includes("agriculture") || values.includes("planting")) {
      return {
        type: "Champion de l'Agriculture Durable",
        description: "Vous croyez en une agriculture respectueuse de l'environnement.",
        color: "green",
        projects: ["Jardins communautaires", "Marchés bio", "Formation agricole"]
      };
    } else if (values.includes("volunteer") || values.includes("community")) {
      return {
        type: "Bâtisseur de Communauté",
        description: "Vous aimez rassembler les gens et créer des liens sociaux.",
        color: "purple",
        projects: ["Événements locaux", "Réseaux de bénévoles", "Projets collaboratifs"]
      };
    } else {
      return {
        type: "Innovateur Écologique",
        description: "Vous recherchez des solutions créatives aux défis environnementaux.",
        color: "orange",
        projects: ["Technologies vertes", "Éducation innovante", "Projets pilotes"]
      };
    }
  };

  const progress = ((currentQuestion + (isCompleted ? 1 : 0)) / questions.length) * 100;

  if (isCompleted) {
    const personality = getPersonalityType();
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#EDF2F7] to-white">
        <Navbar />
        
        <div className="max-w-4xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <div className="inline-block bg-green-100 text-green-800 px-6 py-3 rounded-full text-sm font-bold mb-6">
              🎉 Questionnaire terminé !
            </div>
            <h1 className="text-4xl font-bold text-[#2D3748] mb-4">
              Votre profil : {personality.type}
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {personality.description}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <h2 className="text-2xl font-bold text-[#2D3748] mb-6">Projets qui vous correspondent</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {personality.projects.map((project, i) => (
                <div key={i} className={`bg-${personality.color}-50 border-2 border-${personality.color}-200 rounded-xl p-6 text-center hover:shadow-lg transition-shadow`}>
                  <div className={`w-16 h-16 bg-${personality.color}-100 rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <span className="text-2xl">🌟</span>
                  </div>
                  <h3 className="font-bold text-[#2D3748] mb-2">{project}</h3>
                  <p className="text-gray-600 text-sm">Découvrez comment participer</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              href="/profile"
              className="px-8 py-4 bg-gradient-to-r from-[#3182CE] to-[#38A169] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all text-center"
            >
              Voir mon profil
            </Link>
            <Link
              href="/blog"
              className="px-8 py-4 bg-white border-2 border-[#3182CE] text-[#3182CE] font-bold rounded-xl hover:bg-[#3182CE]/10 transition-all text-center"
            >
              Voir le blog
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#EDF2F7] to-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#3182CE] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Vérification de votre profil...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EDF2F7] to-white">
      <Navbar />
      
      <div className="max-w-3xl mx-auto px-6 py-16">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">
              Question {currentQuestion + 1} sur {questions.length}
            </span>
            <span className="text-sm font-medium text-gray-600">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-[#3182CE] to-[#38A169] h-3 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-bold mb-4">
              Question {currentQuestion + 1}
            </div>
            <h2 className="text-3xl font-bold text-[#2D3748] mb-4">
              {questions[currentQuestion].question}
            </h2>
          </div>

          {/* Options */}
          <div className="space-y-4">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(questions[currentQuestion].id, option.value)}
                className="w-full text-left p-6 rounded-xl border-2 border-gray-200 hover:border-[#3182CE] hover:bg-[#3182CE]/5 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="text-3xl group-hover:scale-110 transition-transform">
                    {option.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#2D3748] text-lg">
                      {option.text}
                    </h3>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Navigation */}
          {currentQuestion > 0 && (
            <button
              onClick={() => setCurrentQuestion(currentQuestion - 1)}
              className="mt-6 text-gray-600 hover:text-[#3182CE] font-medium flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Question précédente
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
