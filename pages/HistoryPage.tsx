
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PosterData } from '../types';

const HistoryPage: React.FC = () => {
  const navigate = useNavigate();
  const [posters, setPosters] = useState<PosterData[]>([]);

  useEffect(() => {
    const history = JSON.parse(localStorage.getItem('poster_history') || '[]');
    setPosters(history);
  }, []);

  const clearHistory = () => {
    if (window.confirm("Êtes-vous sûr de vouloir effacer tout votre historique ?")) {
      localStorage.removeItem('poster_history');
      setPosters([]);
    }
  };

  const deletePoster = (id: string) => {
    const updated = posters.filter(p => p.id !== id);
    localStorage.setItem('poster_history', JSON.stringify(updated));
    setPosters(updated);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Historique de Génération</h1>
          <p className="text-slate-600 mt-2">Accédez à tous vos anciens visuels publicitaires</p>
        </div>
        {posters.length > 0 && (
          <button onClick={clearHistory} className="text-red-600 font-bold hover:text-red-700">Tout effacer</button>
        )}
      </div>

      {posters.length === 0 ? (
        <div className="text-center py-32 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Aucun poster généré</h2>
          <p className="text-slate-500 mb-8">Lancez votre première campagne marketing dès aujourd'hui !</p>
          <button onClick={() => navigate('/generate')} className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all">Aller au Générateur</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {posters.map((poster) => (
            <div key={poster.id} className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col">
              <div className="relative aspect-square cursor-pointer" onClick={() => navigate(`/results/${poster.id}`, { state: { poster } })}>
                <img src={poster.imageUrl} alt={poster.slogan} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                <button onClick={(e) => { e.stopPropagation(); deletePoster(poster.id); }} className="absolute top-3 right-3 p-2 bg-red-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">X</button>
              </div>
              <div className="p-4 flex-1">
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">{poster.sector}</span>
                <h3 className="font-bold text-slate-900 line-clamp-2 mt-1 mb-2">{poster.slogan}</h3>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                  <span className="text-xs text-slate-400">{new Date(poster.createdAt).toLocaleDateString()}</span>
                  <button onClick={() => navigate(`/results/${poster.id}`, { state: { poster } })} className="text-xs font-bold text-blue-600">Voir Détails</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoryPage;
