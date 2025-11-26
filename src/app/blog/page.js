

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  MoreHorizontal,
  Edit2,
  Trash2,
  Eye,
  Clock,
  CalendarDays,
  ChevronRight,
  Waves,
  Mail,
  MapPin,
  TrendingUp,
  X,
  Check,
  Camera,
} from "lucide-react";

export default function ProfileFeed() {
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: "", bio: "" });
  const [showNewPost, setShowNewPost] = useState(false);
  const [newPost, setNewPost] = useState({
    title: "",
    excerpt: "",
    category: "Économie Bleue",
    coverImage: "",
  });

  useEffect(() => {
    // Charger le profil utilisateur
    const savedProfile = localStorage.getItem("userProfile");
    const defaultProfile = {
      name: "Dr. Amina Trabelsi",
      email: "amina.trabelsi@mahdiabluegreen.tn",
      bio: "Chercheuse en biologie marine • Spécialiste de la préservation des écosystèmes côtiers • Passionnée par la science citoyenne",
      photo: "/images/default-avatar.png",
      role: "Chercheuse & Gardienne des Océans",
      joinDate: new Date().toISOString(),
    };

    const currentProfile = savedProfile ? JSON.parse(savedProfile) : defaultProfile;
    setProfile(currentProfile);
    setEditForm({ name: currentProfile?.name || "", bio: currentProfile?.bio || "" });

    // Charger les articles scientifiques
    const savedPosts = localStorage.getItem("scientificPosts");
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    } else {
      // Données de démonstration
      setPosts([
        {
          id: 1,
          title: "Impact des microplastiques sur la faune marine de Mahdia",
          excerpt: "Étude de 18 mois sur 12 sites côtiers révélant une contamination alarmante et des solutions locales immédiates.",
          category: "Écologie Marine",
          coverImage: "/images/microplastics.jpg",
          author: currentProfile?.name || "Anonyme",
          authorAvatar: currentProfile?.name?.charAt(0) || "A",
          authorRole: currentProfile?.role || "Chercheur",
          publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
          readTime: "12 min",
          views: 3421,
          likes: 89,
          comments: 24,
          liked: true,
          saved: false,
        },
        {
          id: 2,
          title: "Nouvelles techniques de pêche sélective : résultats 2024-2025",
          excerpt: "Réduction de 42 % des captures non-ciblées grâce à l’utilisation de filets modifiés et de GPS intelligents.",
          category: "Pêche Durable",
          coverImage: "/images/peche-durable.jpg",
          author: currentProfile?.name || "Anonyme",
          authorAvatar: currentProfile?.name?.charAt(0) || "A",
          authorRole: currentProfile?.role || "Chercheur",
          publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
          readTime: "8 min",
          views: 5678,
          likes: 156,
          comments: 41,
          liked: false,
          saved: true,
        },
      ]);
    }
  }, []);

  const handleSaveProfile = () => {
    const updated = { ...profile, name: editForm.name, bio: editForm.bio };
    setProfile(updated);
    localStorage.setItem("userProfile", JSON.stringify(updated));
    setIsEditing(false);
  };

  const handleCreatePost = () => {
    if (!newPost.title.trim() || !newPost.excerpt.trim()) return;

    const post = {
      id: Date.now(),
      title: newPost.title,
      excerpt: newPost.excerpt,
      category: newPost.category,
      coverImage: newPost.coverImage || "/images/default-science.jpg",
      author: profile?.name || "Anonyme",
      authorAvatar: profile?.name?.charAt(0) || "A",
      authorRole: profile?.role || "Chercheur",
      publishedAt: new Date().toISOString(),
      readTime: "6 min",
      views: 0,
      likes: 0,
      comments: 0,
      liked: false,
      saved: false,
    };

    const updatedPosts = [post, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem("scientificPosts", JSON.stringify(updatedPosts));
    setNewPost({ title: "", excerpt: "", category: "Économie Bleue", coverImage: "" });
    setShowNewPost(false);
  };

  const handleLike = (id) => {
    const updated = posts.map((p) =>
      p.id === id
        ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
        : p
    );
    setPosts(updated);
    localStorage.setItem("scientificPosts", JSON.stringify(updated));
  };

  const handleSave = (id) => {
    const updated = posts.map((p) => (p.id === id ? { ...p, saved: !p.saved } : p));
    setPosts(updated);
    localStorage.setItem("scientificPosts", JSON.stringify(updated));
  };

  const formatDate = (dateString) =>
    formatDistanceToNow(new Date(dateString), { addSuffix: true, locale: fr });

  if (!profile) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar transparent={true} />

      {/* Hero Section - Blog */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#3182CE] via-[#3182CE] to-[#38A169]/80 py-24">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            <span className="text-[#EDF2F7]">Blog</span> MAHDIA Blue & Green
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto leading-relaxed">
            Découvrez nos articles, recherches et actualités sur le développement durable à Mahdia.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 pt-16 pb-16">
        {/* Infos profil */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-12">
          <div className="flex-1">
            {isEditing ? (
              <div className="space-y-6 max-w-4xl">
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="text-5xl font-bold bg-transparent border-b-4 border-blue-600 outline-none w-full placeholder-gray-400"
                  placeholder="Votre nom complet"
                />
                <textarea
                  value={editForm.bio}
                  onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                  rows={4}
                  className="w-full text-xl bg-white/80 backdrop-blur rounded-2xl p-6 resize-none border border-gray-200 focus:ring-4 focus:ring-blue-300 outline-none"
                  placeholder="Parlez de vous et de vos recherches..."
                />
                <div className="flex gap-4">
                  <button
                    onClick={handleSaveProfile}
                    className="px-8 py-4 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-xl hover:shadow-xl flex items-center gap-3 font-bold shadow-lg"
                  >
                    <Check className="w-6 h-6" /> Sauvegarder
                  </button>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-8 py-4 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 flex items-center gap-3 font-bold"
                  >
                    <X className="w-6 h-6" /> Annuler
                  </button>
                </div>
              </div>
            ) : (
              <>
                <Link href="/profile" className="text-5xl font-bold text-gray-900 mb-4 hover:text-blue-600 transition cursor-pointer">
                  {profile.name}
                </Link>
                <p className="text-xl text-gray-700 mb-8 leading-relaxed max-w-4xl">{profile.bio}</p>
                <div className="flex flex-wrap items-center gap-6 text-gray-600">
                  <div className="flex items-center gap-2">
                    <Mail className="w-5 h-5 text-blue-600" />
                    <span>{profile.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CalendarDays className="w-5 h-5 text-emerald-600" />
                    <span>Membre depuis {new Date(profile.joinDate).toLocaleDateString("fr-FR")}</span>
                  </div>
                </div>
              </>
            )}
          </div>

          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-2xl shadow-xl hover:shadow-2xl flex items-center gap-3 text-lg font-bold"
            >
              <Edit2 className="w-6 h-6" /> Modifier le profil
            </button>
          )}
        </div>

        {/* Fil d’actualité + Sidebar */}
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Colonne principale – Articles scientifiques */}
          <div className="lg:col-span-2 space-y-8">
            {/* Formulaire de création d’article */}
            <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/50 p-8">
              <div className="flex gap-5 items-center">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  {profile?.name?.charAt(0) || "A"}
                </div>
                <button
                  onClick={() => setShowNewPost(true)}
                  className="flex-1 text-left px-8 py-5 bg-gray-100 hover:bg-gray-200 rounded-2xl text-gray-500 text-lg font-medium transition"
                >
                  Publier un nouvel article scientifique, {profile?.name?.split(" ")[0] || "Chercheur"} ?
                </button>
              </div>

              {showNewPost && (
                <div className="mt-8 p-8 bg-gradient-to-br from-blue-50 to-emerald-50 rounded-3xl space-y-6 border border-blue-100">
                  <input
                    type="text"
                    placeholder="Titre de l'article"
                    value={newPost.title}
                    onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                    className="w-full text-2xl font-bold px-6 py-4 bg-white border-2 border-gray-200 rounded-2xl focus:border-blue-600 outline-none transition"
                  />
                  <textarea
                    placeholder="Résumé / extrait (affiché dans le fil)"
                    value={newPost.excerpt}
                    onChange={(e) => setNewPost({ ...newPost, excerpt: e.target.value })}
                    rows={5}
                    className="w-full p-6 bg-white border-2 border-gray-200 rounded-2xl resize-none focus:border-blue-600 outline-none transition"
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="URL de l'image de couverture (optionnel)"
                      value={newPost.coverImage}
                      onChange={(e) => setNewPost({ ...newPost, coverImage: e.target.value })}
                      className="px-6 py-4 bg-white border-2 border-gray-200 rounded-2xl"
                    />
                    <select
                      value={newPost.category}
                      onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                      className="px-6 py-4 bg-white border-2 border-gray-200 rounded-2xl cursor-pointer"
                    >
                      <option>Économie Bleue</option>
                      <option>Écologie Marine</option>
                      <option>Pêche Durable</option>
                      <option>Agriculture Bio</option>
                      <option>Écotourisme</option>
                      <option>Innovation Verte</option>
                    </select>
                  </div>
                  <div className="flex justify-end gap-4">
                    <button
                      onClick={() => setShowNewPost(false)}
                      className="px-8 py-3 text-gray-600 bg-gray-200 hover:bg-gray-300 rounded-xl font-medium transition"
                    >
                      Annuler
                    </button>
                    <button
                      onClick={handleCreatePost}
                      disabled={!newPost.title.trim() || !newPost.excerpt.trim()}
                      className="px-10 py-3 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-xl hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed font-bold transition shadow-lg"
                    >
                      Publier l’article
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Liste des articles */}
            {posts.map((post) => (
              <div
                key={post.id}
                className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/50 overflow-hidden"
              >
                {/* Header */}
                <div className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      {post.authorAvatar}
                    </div>
                    <div>
                      <Link href="/profile/me" className="font-bold text-lg hover:underline text-gray-900">
                        {post.author}
                      </Link>
                      <p className="text-sm text-gray-500">
                        {formatDate(post.publishedAt)} • {post.category}
                      </p>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-gray-100 rounded-full transition">
                    <MoreHorizontal className="w-6 h-6 text-gray-600" />
                  </button>
                </div>

                {/* Titre + Résumé */}
                <div className="px-6 pb-4">
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">{post.title}</h2>
                  <p className="text-gray-700 text-lg leading-relaxed">{post.excerpt}</p>
                </div>

                {/* Image de couverture */}
                {post.coverImage && (
                  <div className="relative">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-96 object-cover"
                    />
                    <div className="absolute bottom-4 left-4 bg-black/70 text-white px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium">
                      <Clock className="w-4 h-4" /> {post.readTime}
                    </div>
                  </div>
                )}

                {/* Statistiques */}
                <div className="px-6 py-3 flex items-center justify-between text-gray-600 text-sm">
                  <div className="flex items-center gap-6">
                    <span className="flex items-center gap-2">
                      <Heart className="w-5 h-5 text-red-600 fill-red-600" /> {post.likes}
                    </span>
                    <span className="flex items-center gap-2">
                      <MessageCircle className="w-5 h-5" /> {post.comments}
                    </span>
                    <span className="flex items-center gap-2">
                      <Eye className="w-5 h-5" /> {post.views.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="px-6 py-4 border-t border-gray-200 flex justify-around text-gray-700 font-medium">
                  <button
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-3 px-6 py-3 rounded-xl transition ${
                      post.liked ? "text-red-600 bg-red-50" : "hover:bg-gray-100"
                    }`}
                  >
                    <Heart className={`w-6 h-6 ${post.liked ? "fill-current" : ""}`} />
                    J’aime
                  </button>

                  <Link
                    href={`/blog/${post.id}`}
                    className="flex items-center gap-3 px-6 py-3 hover:bg-gray-100 rounded-xl transition"
                  >
                    <MessageCircle className="w-6 h-6" />
                    Lire l’article
                  </Link>

                  <button
                    onClick={() => handleSave(post.id)}
                    className={`flex items-center gap-3 px-6 py-3 rounded-xl transition ${
                      post.saved ? "text-blue-600 bg-blue-50" : "hover:bg-gray-100"
                    }`}
                  >
                    <Bookmark className={`w-6 h-6 ${post.saved ? "fill-current" : ""}`} />
                    Sauvegarder
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar droite */}
          <div className="space-y-8">
            {/* Stats */}
            <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/50 p-8">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-gray-900">
                <TrendingUp className="w-8 h-8 text-blue-600" />
                Impact scientifique
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 bg-blue-50 rounded-2xl">
                  <div className="text-3xl font-bold text-blue-600">{posts.length}</div>
                  <div className="text-gray-600 mt-1">Articles publiés</div>
                </div>
                <div className="text-center p-6 bg-emerald-50 rounded-2xl">
                  <div className="text-3xl font-bold text-emerald-600">
                    {posts.reduce((sum, p) => sum + p.views, 0).toLocaleString()}
                  </div>
                  <div className="text-gray-600 mt-1">Vues totales</div>
                </div>
              </div>
            </div>

            {/* Domaines populaires */}
            <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/50 p-8">
              <h3 className="text-2xl font-bold mb-6 text-gray-900">Domaines de recherche</h3>
              {[
                "Écologie Marine",
                "Pêche Durable",
                "Économie Bleue",
                "Agriculture Bio",
                "Écotourisme",
                "Innovation Verte",
              ].map((cat) => (
                <div
                  key={cat}
                  className="flex items-center justify-between py-4 px-6 bg-gradient-to-r from-blue-50 to-emerald-50 rounded-2xl mb-4 hover:from-blue-100 hover:to-emerald-100 transition cursor-pointer"
                >
                  <span className="font-medium text-gray-800">{cat}</span>
                  <ChevronRight className="w-5 h-5 text-blue-600" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}