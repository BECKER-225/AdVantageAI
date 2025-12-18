
import React from 'react';

const PricingPage: React.FC = () => {
  const plans = [
    {
      name: 'Gratuit',
      price: '0 €',
      features: ['3 Générations / mois', 'Qualité HD Standard', 'Support Communautaire', 'Filigrane AdVantage'],
      buttonText: 'Plan Actuel',
      popular: false
    },
    {
      name: 'Premium',
      price: '29 €',
      features: ['Générations Illimitées', 'Sortie Ultra HD 2K', 'Sans Filigrane', 'Traitement Prioritaire', 'Stockage Historique Complet'],
      buttonText: 'Passer au Premium',
      popular: true
    },
    {
      name: 'Pro Branding',
      price: '99 €',
      features: ['Intégration Logo Perso', 'Prêt pour Impression 4K', 'Entraînement Style Perso', 'Licence Commerciale Complète', 'Support API Dédié'],
      buttonText: 'Contacter pour Pro',
      popular: false
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center animate-in fade-in duration-500">
      <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Des Tarifs Adaptés à votre Croissance</h1>
      <p className="text-slate-600 text-lg mb-16 max-w-2xl mx-auto">Du petit projet à la startup en pleine expansion, choisissez le plan qui vous fera briller.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {plans.map((plan) => (
          <div key={plan.name} className={`relative p-8 rounded-3xl border transition-all hover:shadow-xl flex flex-col ${plan.popular ? 'border-blue-600 bg-blue-50/30 ring-4 ring-blue-50' : 'border-slate-200 bg-white'}`}>
            {plan.popular && <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase">Populaire</span>}
            <h2 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h2>
            <div className="flex items-end justify-center gap-1 mb-8">
              <span className="text-4xl font-extrabold text-slate-900">{plan.price}</span>
              <span className="text-slate-500 font-medium mb-1">/mois</span>
            </div>
            <ul className="space-y-4 mb-10 flex-1 text-left">
              {plan.features.map((f, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-600 text-sm">{f}</li>
              ))}
            </ul>
            <button className={`w-full py-3 rounded-xl font-bold transition-all ${plan.popular ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
              {plan.buttonText}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PricingPage;
