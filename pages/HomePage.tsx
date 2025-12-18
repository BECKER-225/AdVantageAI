
import React from 'react';
import { Link } from 'react-router-dom';
import { SAMPLE_POSTERS } from '../constants';

const HomePage: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-blue-100 rounded-full blur-3xl opacity-50 -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="inline-block py-1 px-4 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-6 border border-blue-100">
            Génération IA + Édition Canva™
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-8 leading-[1.1]">
            Créez vos Publicités <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">
              Directement dans Canva
            </span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-10 leading-relaxed">
            AdVantage AI génère l'image parfaite et les textes marketing, puis vous permet de les finaliser 
            instantanément dans Canva pour un résultat 100% professionnel.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/generate" className="w-full sm:w-auto bg-slate-900 text-white px-8 py-4 rounded-xl text-lg font-bold shadow-xl hover:bg-slate-800 transition-all active:scale-95">
              Démarrer ma Création
            </Link>
            <div className="flex items-center gap-2 text-slate-400 font-medium italic">
              Édition simplifiée via <span className="text-[#00c4cc] font-bold">Canva</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 text-2xl mb-4">1</div>
              <h3 className="text-xl font-bold mb-2">Décrivez votre idée</h3>
              <p className="text-slate-500">Notre IA Brain AI transforme votre concept en un prompt publicitaire de haute qualité.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 text-2xl mb-4">2</div>
              <h3 className="text-xl font-bold mb-2">IA Génère le Visuel</h3>
              <p className="text-slate-500">Générez des images HD époustouflantes, des slogans et des hashtags en quelques secondes.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-cyan-50 rounded-2xl flex items-center justify-center text-cyan-600 text-2xl mb-4">3</div>
              <h3 className="text-xl font-bold mb-2">Finalisez dans Canva</h3>
              <p className="text-slate-500">Ouvrez votre design dans Canva pour ajouter votre logo, vos textes et exporter en PDF.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Exemples de réalisations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SAMPLE_POSTERS.map((poster, i) => (
              <div key={i} className="group relative overflow-hidden rounded-2xl bg-white shadow-lg transition-all hover:-translate-y-2">
                <img src={poster.image} alt={poster.title} className="w-full h-[400px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-cyan-400 text-xs font-bold uppercase tracking-widest">{poster.sector}</span>
                  <h3 className="text-white text-xl font-bold mt-1">{poster.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
