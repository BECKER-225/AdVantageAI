
import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { geminiService } from '../services/geminiService';
import { BusinessSector, VisualStyle, PosterData } from '../types';
import { SECTORS, STYLES, FORMATS } from '../constants';

declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    aistudio?: AIStudio;
  }
}

const GeneratorPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [prompt, setPrompt] = useState('');
  const [sector, setSector] = useState(BusinessSector.TECH);
  const [style, setStyle] = useState(VisualStyle.MODERN);
  const [format, setFormat] = useState('1:1');
  const [isGuided, setIsGuided] = useState(false);
  const [isPro, setIsPro] = useState(false);
  
  // Paramètres PRO
  const [proSettings, setProSettings] = useState({
    lighting: 'Cinématique',
    angle: 'Niveau des yeux',
    composition: 'Centrée'
  });

  const [guidedQuestions, setGuidedQuestions] = useState({ product: '', target: '', vibe: '' });
  const [referenceImage, setReferenceImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setReferenceImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (isPro && window.aistudio) {
      const hasKey = await window.aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await window.aistudio.openSelectKey();
      }
    }

    if (!prompt && !isGuided) return;
    
    setLoading(true);
    try {
      let finalInput = isGuided 
        ? `Poster pour ${guidedQuestions.product} (${guidedQuestions.target}). Ambiance: ${guidedQuestions.vibe}.`
        : prompt;

      // Enrichissement du prompt avec les réglages PRO
      if (isPro) {
        finalInput += ` Lighting: ${proSettings.lighting}, Camera Angle: ${proSettings.angle}, Composition: ${proSettings.composition}.`;
      }

      setLoadingStep('Analyse stratégique...');
      const analysis = await geminiService.analyzePrompt(finalInput, sector, style);
      
      setLoadingStep(isPro ? 'Génération Ultra HD 2K (Modèle Pro)...' : 'Génération du visuel HD...');
      const imageUrl = await geminiService.generatePosterImage(analysis.optimizedPrompt, format, isPro);

      const newPoster: PosterData = {
        id: Math.random().toString(36).substr(2, 9),
        originalPrompt: finalInput,
        optimizedPrompt: analysis.optimizedPrompt,
        sector,
        style,
        format,
        imageUrl,
        slogan: analysis.slogan,
        marketingCopy: analysis.marketingCopy,
        hashtags: analysis.hashtags,
        createdAt: Date.now()
      };

      const history = JSON.parse(localStorage.getItem('poster_history') || '[]');
      localStorage.setItem('poster_history', JSON.stringify([newPoster, ...history]));
      
      navigate(`/results/${newPoster.id}`, { state: { poster: newPoster } });
    } catch (error) {
      console.error(error);
      alert("Une erreur est survenue. Vérifiez vos paramètres ou votre clé API.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
        <div className="relative">
          <div className="w-24 h-24 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center font-bold text-blue-600">AI</div>
        </div>
        <h2 className="text-2xl font-black text-slate-900 mt-8 mb-2">Création en cours</h2>
        <p className="text-slate-500 font-medium animate-pulse">{loadingStep}</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 animate-in slide-in-from-bottom duration-500">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Studio de Création</h1>
          <p className="text-slate-500 mt-1">Générez des visuels publicitaires impactants avec l'IA.</p>
        </div>
        <div className="flex bg-slate-100 p-1.5 rounded-[1.5rem] border border-slate-200">
          <button 
            onClick={() => setIsPro(false)}
            className={`px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2 ${!isPro ? 'bg-white shadow-lg text-blue-600' : 'text-slate-400'}`}
          >
            Standard
          </button>
          <button 
            onClick={() => setIsPro(true)}
            className={`px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2 ${isPro ? 'bg-gradient-to-r from-indigo-600 to-purple-600 shadow-xl text-white' : 'text-slate-400'}`}
          >
            {isPro && <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>}
            Ultra HD Pro
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-8">
          {/* Mode Sélecteur */}
          <div className={`bg-white rounded-[2.5rem] border ${isPro ? 'border-purple-200 shadow-purple-50' : 'border-slate-200'} p-8 shadow-sm transition-all`}>
            <div className="flex gap-4 mb-8">
              <button onClick={() => setIsGuided(false)} className={`flex-1 py-4 rounded-2xl font-bold text-sm transition-all ${!isGuided ? 'bg-slate-900 text-white shadow-xl scale-[1.02]' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}>Écriture Libre</button>
              <button onClick={() => setIsGuided(true)} className={`flex-1 py-4 rounded-2xl font-bold text-sm transition-all ${isGuided ? 'bg-slate-900 text-white shadow-xl scale-[1.02]' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}>Mode Guidé</button>
            </div>

            {isGuided ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Produit / Service</label>
                    <input className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none font-medium" placeholder="Ex: Montre de luxe" value={guidedQuestions.product} onChange={(e) => setGuidedQuestions({...guidedQuestions, product: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Audience Cible</label>
                    <input className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none font-medium" placeholder="Ex: Professionnels 30-45 ans" value={guidedQuestions.target} onChange={(e) => setGuidedQuestions({...guidedQuestions, target: e.target.value})} />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Ambiance Souhaitée</label>
                  <input className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none font-medium" placeholder="Ex: Minimaliste, sombre et élégant" value={guidedQuestions.vibe} onChange={(e) => setGuidedQuestions({...guidedQuestions, vibe: e.target.value})} />
                </div>
              </div>
            ) : (
              <div className="relative">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Description Créative</label>
                <textarea className="w-full h-48 px-6 py-5 rounded-[2rem] border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none resize-none text-lg font-medium" placeholder="Décrivez l'image que vous imaginez..." value={prompt} onChange={(e) => setPrompt(e.target.value)} />
                {isPro && (
                  <div className="absolute bottom-4 right-6 flex items-center gap-2 px-3 py-1 bg-purple-50 text-purple-600 rounded-full text-[10px] font-black uppercase tracking-tighter">
                    Analyse Pro Active
                  </div>
                )}
              </div>
            )}
          </div>

          {/* RÉGLAGES PRO EXCLUSIFS */}
          {isPro && (
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-[2.5rem] border border-purple-100 p-8 shadow-sm animate-in fade-in slide-in-from-top-4 duration-500">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg>
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">Configuration Avancée Pro</h3>
                  <p className="text-xs text-slate-500">Options exclusives pour un rendu studio</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Éclairage</label>
                  <select 
                    className="w-full px-4 py-3 rounded-xl border border-purple-100 bg-white font-bold text-xs text-slate-700 outline-none focus:ring-2 focus:ring-purple-400"
                    value={proSettings.lighting}
                    onChange={(e) => setProSettings({...proSettings, lighting: e.target.value})}
                  >
                    <option>Cinématique</option>
                    <option>Studio Doux</option>
                    <option>Golden Hour</option>
                    <option>Néon / Cyberpunk</option>
                    <option>Naturel</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Angle de Vue</label>
                  <select 
                    className="w-full px-4 py-3 rounded-xl border border-purple-100 bg-white font-bold text-xs text-slate-700 outline-none focus:ring-2 focus:ring-purple-400"
                    value={proSettings.angle}
                    onChange={(e) => setProSettings({...proSettings, angle: e.target.value})}
                  >
                    <option>Niveau des yeux</option>
                    <option>Vue en contre-plongée</option>
                    <option>Vue aérienne (Drone)</option>
                    <option>Macro / Gros plan</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Composition</label>
                  <select 
                    className="w-full px-4 py-3 rounded-xl border border-purple-100 bg-white font-bold text-xs text-slate-700 outline-none focus:ring-2 focus:ring-purple-400"
                    value={proSettings.composition}
                    onChange={(e) => setProSettings({...proSettings, composition: e.target.value})}
                  >
                    <option>Centrée</option>
                    <option>Règle des tiers</option>
                    <option>Symétrie parfaite</option>
                    <option>Minimaliste</option>
                  </select>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-purple-100 rounded-lg text-[10px] font-bold text-purple-700">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path></svg>
                  RÉSULTAT 2K
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-purple-100 rounded-lg text-[10px] font-bold text-purple-700">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path></svg>
                  SANS FILIGRANE
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-purple-100 rounded-lg text-[10px] font-bold text-purple-700">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path></svg>
                  GOOGLE SEARCH ON
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Barre Latérale Paramètres */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white rounded-[2.5rem] border border-slate-200 p-8 shadow-sm">
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Identité Visuelle</label>
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-700">Secteur d'activité</p>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 font-bold text-sm text-slate-700 outline-none hover:border-blue-300 transition-colors" value={sector} onChange={(e) => setSector(e.target.value as BusinessSector)}>
                  {SECTORS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              
              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-700">Style graphique</p>
                <div className="grid grid-cols-1 gap-2">
                  {STYLES.map(s => (
                    <button 
                      key={s} 
                      onClick={() => setStyle(s as VisualStyle)} 
                      className={`px-4 py-2.5 text-left text-[11px] font-bold uppercase rounded-xl border transition-all ${style === s ? 'bg-slate-900 border-slate-900 text-white shadow-lg' : 'bg-white border-slate-100 text-slate-500 hover:border-slate-300'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[2.5rem] border border-slate-200 p-8 shadow-sm">
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Format d'Export</label>
            <div className="space-y-3">
              {FORMATS.map(f => (
                <button 
                  key={f.value} 
                  onClick={() => setFormat(f.value)} 
                  className={`w-full flex items-center justify-between px-5 py-4 rounded-xl border transition-all ${format === f.value ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-sm shadow-blue-50' : 'bg-white border-slate-100 text-slate-500 hover:border-slate-200'}`}
                >
                  <span className="text-sm font-bold">{f.label.split(' ')[0]}</span>
                  <span className="text-[10px] px-2 py-0.5 bg-slate-100 rounded-md font-black">{f.value}</span>
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={handleGenerate} 
            disabled={(!prompt && !isGuided) || loading}
            className={`w-full py-6 rounded-[2rem] text-lg font-black shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-3 ${isPro ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-purple-200' : 'bg-blue-600 text-white shadow-blue-100 hover:bg-blue-700'}`}
          >
            {isPro ? 'GÉNÉRER EN ULTRA HD' : 'LANCER LA CRÉATION'}
          </button>
        </div>
      </div>

      {/* Import de référence masqué */}
      <input type="file" accept="image/*" ref={fileInputRef} className="hidden" onChange={handleImageUpload} />
    </div>
  );
};

export default GeneratorPage;
