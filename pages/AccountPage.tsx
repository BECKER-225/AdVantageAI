
import React from 'react';
import { useAuth } from '../context/AuthContext';

const AccountPage: React.FC = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 animate-in fade-in duration-500">
      <div className="mb-10 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Paramètres du Compte</h1>
          <p className="text-slate-600 mt-2">Gérez vos identifiants et la configuration AdVantage AI.</p>
        </div>
        <div className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-lg">
          Plan {user.plan}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          {/* Profile Section */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Informations Personnelles</h2>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Prénom</label>
                  <p className="px-4 py-3 bg-slate-50 rounded-xl font-semibold text-slate-800 border border-slate-100">{user.firstName}</p>
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Nom</label>
                  <p className="px-4 py-3 bg-slate-50 rounded-xl font-semibold text-slate-800 border border-slate-100">{user.lastName}</p>
                </div>
              </div>
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Adresse Email</label>
                <p className="px-4 py-3 bg-slate-50 rounded-xl font-semibold text-slate-800 border border-slate-100">{user.email}</p>
              </div>
            </div>
          </div>

          {/* API Configuration Section */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-blue-50 text-blue-600 rounded-2xl">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              </div>
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">Configuration Technique</h2>
            </div>
            
            <div className="space-y-6">
              <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Clé API Canva™</h3>
                  <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${process.env.CANVA_API_KEY ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                    {process.env.CANVA_API_KEY ? 'Active' : 'Manquante'}
                  </div>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  Cette clé permet d'activer le bouton d'édition directe. Elle est gérée via la variable d'environnement <strong>CANVA_API_KEY</strong> de votre projet.
                </p>
                {!process.env.CANVA_API_KEY && (
                  <div className="bg-white p-4 rounded-2xl border border-red-100 text-[11px] text-red-500 font-medium">
                    ⚠️ L'édition Canva est actuellement désactivée. Veuillez configurer la clé API dans votre interface de déploiement.
                  </div>
                )}
              </div>

              <div className="p-6 bg-blue-50/50 rounded-[2rem] border border-blue-100">
                <h3 className="text-sm font-black text-blue-900 uppercase tracking-widest mb-4">Crédits de Génération</h3>
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-4xl font-black text-blue-600">{user.credits}</span>
                    <span className="text-xs font-bold text-blue-400 ml-2">disponibles</span>
                  </div>
                  <button className="bg-white text-blue-600 text-[10px] font-black uppercase px-6 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all active:scale-95">Recharger</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Subscription Summary */}
          <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full blur-[80px] opacity-30 transition-all group-hover:opacity-50"></div>
            <h2 className="text-lg font-bold mb-1 relative z-10">Statut de l'Abonnement</h2>
            <p className="text-xs text-slate-400 mb-8 relative z-10 italic">Prochain cycle le 01/05/2024</p>
            
            <div className="space-y-4 mb-8 relative z-10">
              <div className="flex items-center gap-3 text-sm">
                <div className="w-5 h-5 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center">✓</div>
                <span className="text-slate-300">Génération HD</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="w-5 h-5 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center">✓</div>
                <span className="text-slate-300">Intégration Canva v2</span>
              </div>
            </div>

            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all relative z-10 shadow-lg active:scale-95">Mettre à Niveau</button>
          </div>

          <div className="bg-white rounded-[2.5rem] border border-slate-200 p-8 shadow-sm space-y-4">
            <h3 className="font-black text-xs uppercase tracking-widest text-slate-400">Centre d'aide</h3>
            <ul className="space-y-4">
              <li><a href="#" className="flex items-center justify-between text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors">Documentation SDK <span>→</span></a></li>
              <li><a href="#" className="flex items-center justify-between text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors">Guide du Prompt <span>→</span></a></li>
              <li><a href="#" className="flex items-center justify-between text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors">Support Prioritaire <span>→</span></a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
