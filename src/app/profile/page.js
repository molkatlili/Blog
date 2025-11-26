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
  Camera,
  Edit2,
  Trash2,
  X,
  Check,
  Calendar,
  Mail,
  Waves,
  TrendingUp,
} from "lucide-react";

export default function Profile() {
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: "", bio: "", photo: "" });
  const [posts, setPosts] = useState([]);
  const [showPostForm, setShowPostForm] = useState(false);
  const [newPost, setNewPost] = useState({ content: "", image: "" });
  const [commentForms, setCommentForms] = useState({});
  const [newComments, setNewComments] = useState({});
  const [shareMenus, setShareMenus] = useState({});
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile");
    const defaultProfile = {
      name: "Utilisateur MAHDIA",
      email: "user@mahdiabluegreen.tn",
      bio: "Gardien des océans • Passionné par la protection marine et la préservation des côtes de Mahdia.",
      photo: "/images/default-avatar.png",
      type: "Gardien des Océans",
      joinDate: new Date().toISOString(),
      projects: ["Nettoyage des plages", "Surveillance des écosystèmes", "Éducation marine"],
    };

    const profile = savedProfile ? JSON.parse(savedProfile) : defaultProfile;
    setUserProfile(profile);
    setEditForm({
      name: profile.name,
      bio: profile.bio,
      photo: profile.photo,
    });

    const savedPosts = localStorage.getItem("userPosts");
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    } else {
      setPosts([
        {
          id: 1,
          content: "Aujourd'hui j'ai participé au nettoyage de la plage de Mahdia. Incroyable mobilisation de la communauté !",
          image: "/images/beach-cleanup.jpg",
          timestamp: new Date(Date.now() - 86400000).toISOString(),
          likes: 24,
          comments: 8,
          liked: false,
        },
        {
          id: 2,
          content: "Découverte de nouvelles techniques de pêche durable lors de l'atelier d'hier. Merci à tous les experts !",
          image: "",
          timestamp: new Date(Date.now() - 172800000).toISOString(),
          likes: 15,
          comments: 3,
          liked: true,
        },
      ]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (event.target.closest('.share-menu')) return;
      
      const newShareMenus = {};
      Object.keys(shareMenus).forEach(postId => {
        if (shareMenus[postId]) {
          newShareMenus[postId] = false;
        }
      });
      
      if (Object.keys(newShareMenus).length > 0) {
        setShareMenus(newShareMenus);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [shareMenus]);

  const handleSaveProfile = () => {
    const updated = { ...userProfile, ...editForm };
    setUserProfile(updated);
    localStorage.setItem("userProfile", JSON.stringify(updated));
    setIsEditing(false);
  };

  const handleCreatePost = () => {
    if (!newPost.content.trim()) return;

    const post = {
      id: Date.now(),
      content: newPost.content,
      image: newPost.image || undefined,
      timestamp: new Date().toISOString(),
      likes: 0,
      comments: 0,
      liked: false,
    };

    const updated = [post, ...posts];
    setPosts(updated);
    localStorage.setItem("userPosts", JSON.stringify(updated));
    setNewPost({ content: "", image: "" });
    setShowPostForm(false);
  };

  const handleLike = (id) => {
    const updated = posts.map((p) =>
      p.id === id
        ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
        : p
    );
    setPosts(updated);
    localStorage.setItem("userPosts", JSON.stringify(updated));
  };

  const handleDelete = (id) => {
    if (confirm("Supprimer cette publication ?")) {
      const updated = posts.filter((p) => p.id !== id);
      setPosts(updated);
      localStorage.setItem("userPosts", JSON.stringify(updated));
    }
  };

  const formatDate = (date) => {
    return formatDistanceToNow(new Date(date), { addSuffix: true, locale: fr });
  };

  const handleCreateComment = (postId) => {
    const content = newComments[postId]?.trim();
    if (!content) return;

    const comment = {
      id: Date.now(),
      content,
      author: userProfile?.name || "Utilisateur",
      timestamp: new Date().toISOString(),
    };

    const updated = posts.map((post) =>
      post.id === postId
        ? {
            ...post,
            comments: [...(post.comments || []), comment],
            commentsCount: (post.commentsCount || post.comments || 0) + 1,
          }
        : post
    );

    setPosts(updated);
    localStorage.setItem("userPosts", JSON.stringify(updated));
    setNewComments({ ...newComments, [postId]: "" });
    setCommentForms({ ...commentForms, [postId]: false });
  };

  const handleDeleteComment = (postId, commentId) => {
    if (confirm("Supprimer ce commentaire ?")) {
      const updated = posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: post.comments?.filter((c) => c.id !== commentId) || [],
              commentsCount: Math.max(0, (post.commentsCount || post.comments?.length || 0) - 1),
            }
          : post
      );

      setPosts(updated);
      localStorage.setItem("userPosts", JSON.stringify(updated));
    }
  };

  const toggleCommentForm = (postId) => {
    setCommentForms({
      ...commentForms,
      [postId]: !commentForms[postId],
    });
    if (!commentForms[postId]) {
      setNewComments({ ...newComments, [postId]: "" });
    }
  };

  const toggleShareMenu = (postId) => {
    setShareMenus({
      ...shareMenus,
      [postId]: !shareMenus[postId],
    });
  };

  const handleShare = (postId, platform) => {
    const post = posts.find(p => p.id === postId);
    if (!post) return;

    const shareText = encodeURIComponent(`"${post.content}" - ${userProfile?.name || "Utilisateur"} sur Mahdia Blue Green`);
    const shareUrl = encodeURIComponent(window.location.origin + `/profile`);
    let url = '';

    switch (platform) {
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}&quote=${shareText}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`;
        break;
      case 'linkedin':
        url = `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}&summary=${shareText}`;
        break;
      case 'whatsapp':
        url = `https://wa.me/?text=${shareText}%20${shareUrl}`;
        break;
      case 'copy':
        navigator.clipboard.writeText(`${post.content} - ${userProfile?.name || "Utilisateur"}\n${window.location.origin}/profile`);
        alert('Lien copié dans le presse-papiers !');
        setShareMenus({ ...shareMenus, [postId]: false });
        return;
      default:
        return;
    }

    window.open(url, '_blank', 'width=600,height=400');
    setShareMenus({ ...shareMenus, [postId]: false });
  };

  const handlePhotoUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validation du type de fichier
    if (!file.type.startsWith('image/')) {
      alert('Veuillez sélectionner une image valide (JPG, PNG, GIF)');
      return;
    }

    // Validation de la taille (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('L\'image ne doit pas dépasser 5MB');
      return;
    }

    setUploadingPhoto(true);

    try {
      // Créer une URL pour l'image
      const imageUrl = URL.createObjectURL(file);
      
      // Optionnel: Convertir en base64 pour le stockage
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setEditForm({ ...editForm, photo: base64String });
        setUploadingPhoto(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('Erreur lors du téléchargement de l\'image:', error);
      alert('Erreur lors du téléchargement de l\'image');
      setUploadingPhoto(false);
    }
  };

  const triggerFileInput = () => {
    document.getElementById('photo-upload-input').click();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-emerald-50">
        <div className="relative h-80 bg-gradient-to-r from-blue-600 via-cyan-600 to-emerald-600">
          <Navbar transparent={true} isLoggedIn={true} />
        </div>
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600 font-medium">Chargement de votre profil...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-emerald-50">
      {/* Cover Photo + Avatar */}
      <div className="relative h-80 bg-gradient-to-r from-blue-600 via-cyan-600 to-emerald-600">
        <Navbar transparent={true} isLoggedIn={true} />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute -bottom-20 left-8 md:left-16">
          <div className="relative group">
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-full border-8 border-white shadow-2xl overflow-hidden bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center">
              {userProfile?.photo === "/images/default-avatar.png" ? (
                <Waves className="w-24 h-24 text-white" />
              ) : (
                <img src={userProfile?.photo} alt="Avatar" className="w-full h-full object-cover" />
              )}
            </div>
            {isEditing && (
              <button 
                onClick={triggerFileInput}
                className="absolute bottom-4 right-4 bg-white/90 backdrop-blur p-3 rounded-full shadow-xl hover:bg-white transition"
              >
                <Camera className="w-6 h-6 text-blue-600" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-24 pb-16">
        {/* Profil Info */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-12">
          <div className="flex-1">
            {isEditing ? (
              <div className="space-y-5 max-w-3xl">
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="text-4xl font-bold bg-transparent border-b-4 border-blue-600 outline-none w-full placeholder-gray-400"
                  placeholder="Votre nom"
                />
                <textarea
                  value={editForm.bio}
                  onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                  rows={3}
                  className="w-full text-lg text-gray-700 bg-white/80 backdrop-blur border border-gray-200 rounded-2xl p-5 resize-none focus:ring-4 focus:ring-blue-200 focus:border-blue-600 outline-none transition"
                  placeholder="Parlez de vous..."
                />
                
                {/* Section Photo de profil */}
                <div className="bg-white/80 backdrop-blur border border-gray-200 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Photo de profil</h3>
                  <div className="flex items-center gap-6">
                    <div className="relative">
                      <div className="w-24 h-24 rounded-full overflow-hidden bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center shadow-lg">
                        {editForm.photo && editForm.photo !== "/images/default-avatar.png" ? (
                          <img 
                            src={editForm.photo} 
                            alt="Photo de profil" 
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Waves className="w-12 h-12 text-white" />
                        )}
                      </div>
                      {uploadingPhoto && (
                        <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center">
                          <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <input
                        id="photo-upload-input"
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                      <button
                        onClick={triggerFileInput}
                        disabled={uploadingPhoto}
                        className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center gap-2 font-medium"
                      >
                        <Camera className="w-5 h-5" />
                        {uploadingPhoto ? 'Téléchargement...' : 'Changer la photo'}
                      </button>
                      <p className="text-sm text-gray-500 mt-2">
                        Formats acceptés: JPG, PNG, GIF (max 5MB)
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={handleSaveProfile}
                    className="px-8 py-3 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-xl hover:shadow-xl transform hover:scale-105 transition flex items-center gap-2 font-medium"
                  >
                    <Check className="w-5 h-5" /> Sauvegarder
                  </button>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-8 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition flex items-center gap-2 font-medium"
                  >
                    <X className="w-5 h-5" /> Annuler
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
                  {userProfile?.name}
                </h1>
                <p className="text-xl text-gray-700 mb-6 leading-relaxed max-w-3xl">
                  {userProfile?.bio}
                </p>
                <div className="flex flex-wrap items-center gap-6 text-gray-600">
                  <div className="flex items-center gap-2">
                    <Mail className="w-5 h-5 text-blue-600" />
                    <span>{userProfile?.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-emerald-600" />
                    <span>Membre depuis {new Date(userProfile?.joinDate).toLocaleDateString("fr-FR")}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Waves className="w-5 h-5 text-cyan-600" />
                    <span className="font-semibold text-blue-600">{userProfile?.type}</span>
                  </div>
                </div>
              </>
            )}
          </div>

          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-2xl hover:shadow-2xl transform hover:scale-105 transition flex items-center gap-3 font-semibold text-lg shadow-xl"
            >
              <Edit2 className="w-6 h-6" />
              Modifier le profil
            </button>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-8">
            {/* Créer un post */}
            <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/50 p-8">
              <div className="flex gap-5">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  {userProfile?.name?.charAt(0) || "U"}
                </div>
                <button
                  onClick={() => setShowPostForm(true)}
                  className="flex-1 text-left px-8 py-5 bg-gray-100 hover:bg-gray-200 rounded-2xl text-gray-500 text-lg font-medium transition"
                >
                  Quoi de neuf, {userProfile?.name?.split(" ")[0] || "Utilisateur"} ?
                </button>
              </div>

              {showPostForm && (
                <div className="mt-8 p-8 bg-gradient-to-br from-blue-50 to-emerald-50 rounded-2xl space-y-6">
                  <textarea
                    value={newPost.content}
                    onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                    placeholder="Partage ton engagement écologique..."
                    className="w-full p-6 text-lg bg-white border-2 border-gray-200 rounded-2xl resize-none focus:ring-4 focus:ring-blue-300 focus:border-blue-600 outline-none transition"
                    rows={5}
                  />
                  <input
                    type="text"
                    value={newPost.image}
                    onChange={(e) => setNewPost({ ...newPost, image: e.target.value })}
                    placeholder="URL de l'image (optionnel)"
                    className="w-full px-6 py-4 bg-white border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-300 focus:border-blue-600 outline-none transition"
                  />
                  <div className="flex justify-end gap-4">
                    <button
                      onClick={() => setShowPostForm(false)}
                      className="px-8 py-3 text-gray-600 hover:bg-gray-200 rounded-xl transition font-medium"
                    >
                      Annuler
                    </button>
                    <button
                      onClick={handleCreatePost}
                      disabled={!newPost.content.trim()}
                      className="px-10 py-3 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-xl hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition font-semibold"
                    >
                      Publier
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Posts */}
            {posts.length === 0 ? (
              <div className="text-center py-24 bg-white/70 backdrop-blur rounded-3xl">
                <Waves className="w-24 h-24 text-blue-400 mx-auto mb-6" />
                <h3 className="text-3xl font-bold text-gray-800 mb-3">Aucune publication</h3>
                <p className="text-gray-600 text-lg">Commence à partager ton engagement avec la communauté !</p>
              </div>
            ) : (
              posts.map((post) => (
                <div key={post.id} className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/50 overflow-hidden">
                  <div className="p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center gap-5">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                          {userProfile?.name?.charAt(0) || "U"}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">{userProfile?.name}</h3>
                          <p className="text-gray-500">{formatDate(post.timestamp)}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDelete(post.id)}
                        className="text-gray-400 hover:text-red-600 transition p-2 hover:bg-red-50 rounded-full"
                      >
                        <Trash2 className="w-6 h-6" />
                      </button>
                    </div>

                    <p className="text-gray-800 text-lg leading-relaxed mb-6 whitespace-pre-wrap">
                      {post.content}
                    </p>

                    {post.image && (
                      <div className="mb-6 -mx-8">
                        <img src={post.image} alt="Post" className="w-full h-auto object-cover rounded-2xl" />
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                      <div className="flex gap-10">
                        <button
                          onClick={() => handleLike(post.id)}
                          className={`flex items-center gap-3 transition ${post.liked ? "text-red-600" : "text-gray-600 hover:text-red-600"}`}
                        >
                          <Heart className={`w-7 h-7 ${post.liked ? "fill-current" : ""}`} />
                          <span className="font-medium">{post.likes}</span>
                        </button>
                        <button
                          onClick={() => toggleCommentForm(post.id)}
                          className="flex items-center gap-3 text-gray-600 hover:text-blue-600 transition"
                        >
                          <MessageCircle className="w-7 h-7" />
                          <span className="font-medium">{post.commentsCount || post.comments?.length || 0}</span>
                        </button>
                        <div className="relative share-menu">
                          <button
                            onClick={() => toggleShareMenu(post.id)}
                            className="flex items-center gap-3 text-gray-600 hover:text-emerald-600 transition"
                          >
                            <Share2 className="w-7 h-7" />
                            <span className="font-medium">Partager</span>
                          </button>

                          {/* Menu de partage */}
                          {shareMenus[post.id] && (
                            <div className="absolute bottom-full right-0 mb-2 bg-white rounded-xl shadow-2xl border border-gray-200 p-2 z-10 min-w-[200px]">
                              <button
                                onClick={() => handleShare(post.id, 'facebook')}
                                className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg transition text-left"
                              >
                                <div className="w-5 h-5 bg-blue-600 rounded"></div>
                                <span>Facebook</span>
                              </button>
                              <button
                                onClick={() => handleShare(post.id, 'twitter')}
                                className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-sky-50 rounded-lg transition text-left"
                              >
                                <div className="w-5 h-5 bg-sky-500 rounded"></div>
                                <span>Twitter</span>
                              </button>
                              <button
                                onClick={() => handleShare(post.id, 'linkedin')}
                                className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg transition text-left"
                              >
                                <div className="w-5 h-5 bg-blue-700 rounded"></div>
                                <span>LinkedIn</span>
                              </button>
                              <button
                                onClick={() => handleShare(post.id, 'whatsapp')}
                                className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-green-50 rounded-lg transition text-left"
                              >
                                <div className="w-5 h-5 bg-green-600 rounded"></div>
                                <span>WhatsApp</span>
                              </button>
                              <button
                                onClick={() => handleShare(post.id, 'copy')}
                                className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition text-left"
                              >
                                <div className="w-5 h-5 bg-gray-500 rounded"></div>
                                <span>Copier le lien</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Section Commentaires */}
                    {commentForms[post.id] && (
                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <div className="space-y-4">
                          {/* Formulaire de commentaire */}
                          <div className="flex gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center text-white font-bold shadow-lg flex-shrink-0">
                              {userProfile?.name?.charAt(0) || "U"}
                            </div>
                            <div className="flex-1">
                              <textarea
                                value={newComments[post.id] || ""}
                                onChange={(e) => setNewComments({ ...newComments, [post.id]: e.target.value })}
                                placeholder="Écrire un commentaire..."
                                className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded-xl resize-none focus:ring-4 focus:ring-blue-200 focus:border-blue-600 outline-none transition"
                                rows={3}
                              />
                              <div className="flex justify-end gap-3 mt-3">
                                <button
                                  onClick={() => toggleCommentForm(post.id)}
                                  className="px-6 py-2 text-gray-600 hover:bg-gray-200 rounded-lg transition font-medium"
                                >
                                  Annuler
                                </button>
                                <button
                                  onClick={() => handleCreateComment(post.id)}
                                  disabled={!newComments[post.id]?.trim()}
                                  className="px-6 py-2 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-lg hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition font-medium"
                                >
                                  Commenter
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Liste des commentaires */}
                          {post.comments && post.comments.length > 0 && (
                            <div className="space-y-3 mt-6">
                              {post.comments.map((comment) => (
                                <div key={comment.id} className="flex gap-3 p-4 bg-gray-50 rounded-xl">
                                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center text-white font-bold shadow-lg flex-shrink-0">
                                    {comment.author?.charAt(0) || "U"}
                                  </div>
                                  <div className="flex-1">
                                    <div className="flex items-center justify-between mb-2">
                                      <h4 className="font-semibold text-gray-900">{comment.author}</h4>
                                      <div className="flex items-center gap-2">
                                        <span className="text-sm text-gray-500">{formatDate(comment.timestamp)}</span>
                                        <button
                                          onClick={() => handleDeleteComment(post.id, comment.id)}
                                          className="text-gray-400 hover:text-red-600 transition p-1 hover:bg-red-50 rounded"
                                        >
                                          <Trash2 className="w-4 h-4" />
                                        </button>
                                      </div>
                                    </div>
                                    <p className="text-gray-700">{comment.content}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Stats */}
            <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/50 p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                <TrendingUp className="w-8 h-8 text-blue-600" />
                Statistiques
              </h3>
              <div className="grid grid-cols-3 gap-6 text-center">
                <div className="p-6 bg-blue-50 rounded-2xl">
                  <div className="text-3xl font-bold text-blue-600">{posts.length}</div>
                  <div className="text-gray-600 mt-2">Publications</div>
                </div>
                <div className="p-6 bg-emerald-50 rounded-2xl">
                  <div className="text-3xl font-bold text-emerald-600">{userProfile?.projects?.length || 0}</div>
                  <div className="text-gray-600 mt-2">Projets</div>
                </div>
                <div className="p-6 bg-cyan-50 rounded-2xl">
                  <div className="text-3xl font-bold text-cyan-600">
                    {posts.reduce((a, p) => a + p.likes, 0)}
                  </div>
                  <div className="text-gray-600 mt-2">J'aimes</div>
                </div>
              </div>
            </div>

            {/* Projets */}
            <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/50 p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Projets recommandés</h3>
              <div className="space-y-4">
                {userProfile?.projects?.map((projet, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-5 p-5 bg-gradient-to-r from-blue-50 to-emerald-50 rounded-2xl hover:from-blue-100 hover:to-emerald-100 transition cursor-pointer"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-full flex items-center justify-center text-white text-2xl shadow-lg">
                      <Waves className="w-7 h-7" />
                    </div>
                    <span className="font-semibold text-gray-800 text-lg">{projet}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="bg-gradient-to-br from-blue-600 to-emerald-600 rounded-3xl p-8 text-white shadow-2xl">
              <h3 className="text-2xl font-bold mb-6">Navigation rapide</h3>
              <div className="space-y-4">
                <Link href="/" className="block py-4 hover:bg-white/10 rounded-2xl text-center transition font-medium text-lg">
                  Accueil
                </Link>
                <Link href="/blog" className="block py-4 hover:bg-white/10 rounded-2xl text-center transition font-medium text-lg">
                  Blog
                </Link>
                <Link href="/contact" className="block py-4 hover:bg-white/10 rounded-2xl text-center transition font-medium text-lg">
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
