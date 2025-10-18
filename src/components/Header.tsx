import { useState } from 'react';
import { Key } from 'lucide-react';
import LoginModal from './LoginModal';

interface HeaderProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export default function Header({ onNavigate, currentPage }: HeaderProps) {
  const [showLoginModal, setShowLoginModal] = useState(false);

  return (
    <>
      {/* 🔝 Header fixe avec couleur et ombre */}
      <header className="fixed top-0 left-0 w-full z-50 bg-[#2D1030] text-white shadow-md">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <img
              src="https://ik.imagekit.io/wvlb7dccz/6a1f6333-74c9-4bad-b188-3929ff3a6402.png?updatedAt=1760748287648"
              alt="DzTic"
              className="h-14 w-auto"
            />
          </div>

          {/* Menu principal */}
          <nav className="hidden md:flex items-center space-x-8 font-medium">
            <button
              onClick={() => onNavigate('home')}
              className={`hover:text-[#2785B2] transition ${
                currentPage === 'home' ? 'text-[#2785B2]' : ''
              }`}
            >
              Accueil
            </button>
            <button
              onClick={() => onNavigate('actualites')}
              className={`hover:text-[#2785B2] transition ${
                currentPage === 'actualites' ? 'text-[#2785B2]' : ''
              }`}
            >
              Dernières actualités
            </button>
            <button
              onClick={() => onNavigate('rubriques')}
              className={`hover:text-[#2785B2] transition ${
                currentPage === 'rubriques' ? 'text-[#2785B2]' : ''
              }`}
            >
              Rubriques
            </button>
            <button
              onClick={() => onNavigate('videos')}
              className={`hover:text-[#2785B2] transition ${
                currentPage === 'videos' ? 'text-[#2785B2]' : ''
              }`}
            >
              Vidéos
            </button>
          </nav>

          {/* Icône clé admin */}
          <button
            onClick={() => setShowLoginModal(true)}
            className="bg-[#2785B2] hover:bg-[#1b6f8f] p-2 rounded-full transition"
            title="Connexion Admin"
          >
            <Key size={20} />
          </button>
        </div>
      </header>

      {/* 🔐 Modale de connexion admin */}
      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          onLoginSuccess={() => {
            setShowLoginModal(false);
            onNavigate('admin');
          }}
        />
      )}
    </>
  );
}
