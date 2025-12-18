
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 glass border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">AdVantage<span className="text-blue-600">AI</span></span>
          </Link>
          
          <div className="hidden md:flex space-x-8">
            <Link to="/" className={`${isActive('/') ? 'text-blue-600' : 'text-slate-600'} hover:text-blue-600 font-medium transition-colors`}>Accueil</Link>
            {user && (
              <>
                <Link to="/generate" className={`${isActive('/generate') ? 'text-blue-600' : 'text-slate-600'} hover:text-blue-600 font-medium transition-colors`}>Créer</Link>
                <Link to="/history" className={`${isActive('/history') ? 'text-blue-600' : 'text-slate-600'} hover:text-blue-600 font-medium transition-colors`}>Historique</Link>
              </>
            )}
            <Link to="/pricing" className={`${isActive('/pricing') ? 'text-blue-600' : 'text-slate-600'} hover:text-blue-600 font-medium transition-colors`}>Tarifs</Link>
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center gap-4">
                <Link to="/account" className={`text-sm font-medium ${isActive('/account') ? 'text-blue-600' : 'text-slate-700 hover:text-blue-600'} transition-colors hidden lg:block`}>
                  Mon Compte
                </Link>
                <button 
                  onClick={() => { logout(); navigate('/'); }}
                  className="text-slate-600 font-medium hover:text-red-600 px-4 py-2 transition-colors text-sm"
                >
                  Déconnexion
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" className="text-slate-600 font-medium hover:text-blue-600 px-4 py-2">Connexion</Link>
                <Link to="/register" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-semibold shadow-md transition-all active:scale-95">
                  S'inscrire
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
