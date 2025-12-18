
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useLocation, useNavigate, useParams, Link } from 'react-router-dom';
import { PosterData } from '../types';

declare global {
  interface Window {
    Canva: any;
  }
}

// Singleton pour l'initialisation asynchrone du SDK Canva
let canvaInitPromise: Promise<any> | null = null;
let canvaInstance: any = null;

const ResultsPage: React.FC = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [poster, setPoster] = useState<PosterData | null>(location.state?.poster || null);
  const [copied, setCopied] = useState<string | null>(null);
  const [canvaStatus, setCanvaStatus] = useState<'idle' | 'loading' | 'ready' | 'error' | 'no_key'>('idle');
  const canvaContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!poster) {
      const history = JSON.parse(localStorage.getItem('poster_history') || '[]');
      const found = history.find((p: PosterData) => p.id === id);
      if (found) setPoster(found);
      else setCanvaStatus('error');
    }
  }, [id, poster]);

  const initCanva = useCallback(async () => {
    if (!poster) return;
    setCanvaStatus('loading');

    const apiKey = process.env.CANVA_API_KEY;
    if (!apiKey) {
      setCanvaStatus('no_key');
      return;
    }

    // Attente du chargement du script SDK externe
    let retry = 0;
    while (!window.Canva && retry < 30) {
      await new Promise(r => setTimeout(r, 150));
      retry++;
    }

    if (!window.Canva) {
      setCanvaStatus('error');
      return;
    }

    try {
      if (!canvaInstance) {
        if (!canvaInitPromise) {
          canvaInitPromise = window.Canva.DesignButton.initialize({ apiKey }).catch((err: any) => {
            if (err?.message?.includes('once')) return window.Canva.DesignButton;
            throw err;
          });
        }
        canvaInstance = await canvaInitPromise;
      }

      const type = poster.format === '9:16' ? 'Story' : poster.format === '16:9' ? 'Presentation' : 'Poster';
      
      const button = canvaInstance.create({
        type,
        onDesignPublish: (d: any) => alert("Exporté vers Canva !"),
        media: { images: [{ url: poster.imageUrl, name: `AD_${poster.id}` }] }
      });

      if (canvaContainerRef.current) {
        canvaContainerRef.current.innerHTML = '';
        canvaContainerRef.current.appendChild(button);
        setCanvaStatus('ready');
      }
    } catch (e) {
      console.error(e);
      setCanvaStatus('error');
    }
  }, [poster]);

  useEffect(() => {
    if (poster && canvaStatus === 'idle') initCanva();
  }, [poster, canvaStatus, initCanva]);

  if (!poster) return <div className="p-20 text-center font-bold">Chargement...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Campagne Finalisée</h1>
          <p className="text-slate-500 mt-2">Visuel généré avec succès. Prêt pour l'édition Canva.</p>
        </div>
        <Link to="/generate" className="px-6 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-slate-600 hover:bg-slate-50 transition-all">Nouveau projet</Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className={`relative rounded-[2.5rem] overflow-hidden shadow-2xl bg-white border border-slate-100 ${poster.format === '9:16' ? 'aspect-[9/16]' : poster.format === '16:9' ? 'aspect-video' : 'aspect-square'}`}>
            <img src={poster.imageUrl} alt="AI Art" className="w-full h-full object-cover" />
          </div>
          
          <div className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-sm">
            <h3 className="text-xl font-black mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-cyan-100 text-cyan-600 rounded-lg flex items-center justify-center text-xs">C</span>
              Studio Canva™
            </h3>
            
            <div className="min-h-[120px] bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-6 text-center">
              {canvaStatus === 'loading' && <div className="w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full animate-spin"></div>}
              {canvaStatus === 'no_key' && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-500 font-medium">Clé Canva non configurée. Utilisez le téléchargement direct ou configurez votre compte.</p>
                  <a href={poster.imageUrl} download={`AdVantage_${poster.id}.png`} className="inline-block px-6 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold uppercase">Télécharger HD</a>
                </div>
              )}
              {canvaStatus === 'ready' && <div ref={canvaContainerRef} className="scale-125" />}
              {canvaStatus === 'error' && <p className="text-red-500 text-xs font-bold">Erreur lors de la connexion au SDK.</p>}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-sm space-y-10 h-fit">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Slogan IA</label>
              <button onClick={() => { navigator.clipboard.writeText(poster.slogan); setCopied('s'); setTimeout(()=>setCopied(null), 2000); }} className="text-xs font-bold text-blue-600">{copied === 's' ? 'Copié' : 'Copier'}</button>
            </div>
            <p className="text-3xl font-black text-slate-900 leading-tight italic">"{poster.slogan}"</p>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Texte de vente</label>
              <button onClick={() => { navigator.clipboard.writeText(poster.marketingCopy); setCopied('m'); setTimeout(()=>setCopied(null), 2000); }} className="text-xs font-bold text-blue-600">{copied === 'm' ? 'Copié' : 'Copier'}</button>
            </div>
            <p className="text-lg text-slate-600 leading-relaxed font-medium">{poster.marketingCopy}</p>
          </div>

          <div className="pt-8 border-t border-slate-100">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-4">Hashtags</label>
            <div className="flex flex-wrap gap-2">
              {poster.hashtags.map(t => <span key={t} className="px-4 py-2 bg-blue-50 text-blue-600 rounded-xl text-xs font-bold border border-blue-100">#{t.replace('#','')}</span>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;
