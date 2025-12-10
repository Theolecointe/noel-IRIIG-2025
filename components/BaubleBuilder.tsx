import React, { useState } from 'react';
import { BaubleOrder, Step } from '../types';
import { generateChristmasWish } from '../services/geminiService';
import { Sparkles, ArrowRight, CheckCircle2, Loader2, Send } from 'lucide-react';

const COLORS = [
  { id: 'red', hex: '#8B0000', label: 'Rouge Royal' },
  { id: 'gold', hex: '#D4AF37', label: 'Or Étincelant' },
  { id: 'green', hex: '#1A4D3F', label: 'Vert Sapin' },
  { id: 'silver', hex: '#C0C0C0', label: 'Argent Lunaire' },
];

const CHOCOLATES = [
  { id: 'milk', label: 'Lait & Caramel' },
  { id: 'dark', label: 'Noir 70% Intense' },
  { id: 'praline', label: 'Praliné Noisette' },
  { id: 'white', label: 'Blanc Vanille' },
];

const BaubleBuilder: React.FC = () => {
  const [step, setStep] = useState<Step>(Step.DETAILS);
  const [loadingAI, setLoadingAI] = useState(false);
  const [order, setOrder] = useState<Partial<BaubleOrder>>({
    baubleColor: 'red',
    chocolateType: 'milk',
    message: ''
  });

  // AI Generation Helper
  const [aiContext, setAiContext] = useState({ relation: '', tone: 'chaleureux' });

  const handleGenerateMessage = async () => {
    if (!order.recipientName) return;
    setLoadingAI(true);
    const msg = await generateChristmasWish(
      order.recipientName || 'Mon ami',
      aiContext.relation || 'ami',
      aiContext.tone
    );
    setOrder(prev => ({ ...prev, message: msg }));
    setLoadingAI(false);
  };

  const nextStep = () => {
    if (step === Step.DETAILS) setStep(Step.MESSAGE);
    else if (step === Step.MESSAGE) setStep(Step.CONFIRMATION);
  };

  const reset = () => {
    setStep(Step.DETAILS);
    setOrder({ baubleColor: 'red', chocolateType: 'milk', message: '' });
  };

  return (
    <section id="offrir" className="py-20 bg-black/20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl text-christmas-cream mb-3">Créez votre Boule</h2>
          <p className="text-gray-400">Offrez un moment d'émotion unique.</p>
        </div>

        <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl relative min-h-[500px] flex flex-col">
            
          {/* Progress Bar */}
          <div className="flex w-full border-b border-white/10">
            <div className={`flex-1 py-4 text-center text-sm font-bold tracking-wider transition-colors ${step >= Step.DETAILS ? 'bg-christmas-red text-white' : 'bg-transparent text-gray-500'}`}>1. DÉTAILS</div>
            <div className={`flex-1 py-4 text-center text-sm font-bold tracking-wider transition-colors ${step >= Step.MESSAGE ? 'bg-christmas-red text-white' : 'bg-transparent text-gray-500'}`}>2. MESSAGE</div>
            <div className={`flex-1 py-4 text-center text-sm font-bold tracking-wider transition-colors ${step >= Step.CONFIRMATION ? 'bg-christmas-red text-white' : 'bg-transparent text-gray-500'}`}>3. ENVOI</div>
          </div>

          <div className="p-8 md:p-12 flex-grow">
            {step === Step.DETAILS && (
              <div className="animate-in fade-in slide-in-from-right-8 duration-500 space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Color Selection */}
                  <div>
                    <label className="block text-christmas-gold text-sm font-serif mb-4 uppercase tracking-widest">Couleur de la boule</label>
                    <div className="grid grid-cols-2 gap-4">
                      {COLORS.map((c) => (
                        <button
                          key={c.id}
                          onClick={() => setOrder({ ...order, baubleColor: c.id as any })}
                          className={`p-4 rounded-xl border transition-all flex flex-col items-center gap-2 ${order.baubleColor === c.id ? 'border-christmas-gold bg-white/10' : 'border-white/10 hover:border-white/30'}`}
                        >
                          <div className="w-8 h-8 rounded-full shadow-inner" style={{ backgroundColor: c.hex }}></div>
                          <span className="text-xs text-gray-300">{c.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Chocolate Selection */}
                  <div>
                    <label className="block text-christmas-gold text-sm font-serif mb-4 uppercase tracking-widest">Cœur en Chocolat</label>
                    <div className="space-y-3">
                      {CHOCOLATES.map((c) => (
                        <button
                          key={c.id}
                          onClick={() => setOrder({ ...order, chocolateType: c.id as any })}
                          className={`w-full p-3 text-left rounded-lg border transition-all ${order.chocolateType === c.id ? 'border-christmas-gold bg-christmas-gold/10 text-christmas-gold' : 'border-white/10 text-gray-400 hover:border-white/30'}`}
                        >
                          {c.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Names */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-400 text-xs uppercase tracking-wider mb-2">Votre Nom</label>
                    <input 
                      type="text" 
                      value={order.senderName || ''}
                      onChange={(e) => setOrder({...order, senderName: e.target.value})}
                      className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-christmas-cream focus:border-christmas-gold outline-none transition-colors"
                      placeholder="Ex: Père Noël"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-xs uppercase tracking-wider mb-2">Nom du Destinataire</label>
                    <input 
                      type="text" 
                      value={order.recipientName || ''}
                      onChange={(e) => setOrder({...order, recipientName: e.target.value})}
                      className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-christmas-cream focus:border-christmas-gold outline-none transition-colors"
                      placeholder="Ex: Marie"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === Step.MESSAGE && (
              <div className="animate-in fade-in slide-in-from-right-8 duration-500 space-y-6">
                 <div>
                    <label className="block text-gray-400 text-xs uppercase tracking-wider mb-2">Email du Destinataire (pour la notification)</label>
                    <input 
                      type="email" 
                      value={order.recipientEmail || ''}
                      onChange={(e) => setOrder({...order, recipientEmail: e.target.value})}
                      className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-christmas-cream focus:border-christmas-gold outline-none transition-colors"
                      placeholder="marie@exemple.com"
                    />
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <label className="block text-christmas-gold text-sm font-serif mb-4 uppercase tracking-widest">Le petit mot personnalisé</label>
                    
                    {/* Gemini AI Helper */}
                    <div className="bg-christmas-green/20 border border-christmas-green/40 p-4 rounded-xl mb-4">
                      <div className="flex items-center gap-2 mb-3 text-green-300 text-sm">
                        <Sparkles size={16} />
                        <span>Manque d'inspiration ? Laissez la magie opérer...</span>
                      </div>
                      <div className="grid grid-cols-2 gap-3 mb-3">
                         <input 
                            placeholder="Relation (ex: Ma sœur)" 
                            className="bg-black/20 border border-white/10 rounded p-2 text-sm text-white"
                            onChange={(e) => setAiContext({...aiContext, relation: e.target.value})}
                         />
                         <select 
                            className="bg-black/20 border border-white/10 rounded p-2 text-sm text-gray-300"
                            onChange={(e) => setAiContext({...aiContext, tone: e.target.value})}
                         >
                             <option value="chaleureux">Chaleureux</option>
                             <option value="drôle">Drôle</option>
                             <option value="poétique">Poétique</option>
                             <option value="mystérieux">Mystérieux</option>
                         </select>
                      </div>
                      <button 
                        onClick={handleGenerateMessage}
                        disabled={loadingAI || !order.recipientName}
                        className="w-full py-2 bg-christmas-green text-white rounded-lg text-sm hover:bg-green-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        {loadingAI ? <Loader2 className="animate-spin h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
                        Générer un vœu magique
                      </button>
                    </div>

                    <textarea
                      value={order.message || ''}
                      onChange={(e) => setOrder({...order, message: e.target.value})}
                      rows={4}
                      className="w-full bg-black/30 border border-white/10 rounded-lg p-4 text-christmas-cream focus:border-christmas-gold outline-none font-serif italic text-lg"
                      placeholder="Joyeux Noël..."
                    ></textarea>
                  </div>
              </div>
            )}

            {step === Step.CONFIRMATION && (
              <div className="animate-in zoom-in duration-500 flex flex-col items-center justify-center text-center h-full">
                <div className="w-20 h-20 bg-christmas-gold rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(212,175,55,0.4)]">
                  <CheckCircle2 className="w-10 h-10 text-christmas-dark" />
                </div>
                <h3 className="font-serif text-3xl text-christmas-cream mb-4">Commande Enchantée !</h3>
                <p className="text-gray-300 mb-8 max-w-md">
                  Votre boule <span className="text-christmas-gold">{order.baubleColor === 'gold' ? 'Or' : order.baubleColor === 'red' ? 'Rouge' : order.baubleColor === 'silver' ? 'Argent' : 'Verte'}</span> garnie 
                  de chocolat <span className="text-christmas-gold">{CHOCOLATES.find(c => c.id === order.chocolateType)?.label}</span> sera accrochée dès ce soir.
                </p>
                <div className="bg-white/5 p-6 rounded-lg max-w-md w-full mb-8">
                  <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">Message envoyé à {order.recipientName}</p>
                  <p className="font-serif italic text-xl text-christmas-cream">"{order.message}"</p>
                </div>
                <button 
                  onClick={reset}
                  className="text-christmas-gold hover:text-white underline underline-offset-4 transition-colors"
                >
                  Offrir une autre boule
                </button>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          {step !== Step.CONFIRMATION && (
            <div className="p-8 border-t border-white/10 flex justify-between items-center bg-black/20">
              {step === Step.MESSAGE && (
                 <button onClick={() => setStep(Step.DETAILS)} className="text-gray-400 hover:text-white transition-colors">
                    Retour
                 </button>
              )}
              <div className="flex-grow"></div>
              <button 
                onClick={nextStep}
                disabled={step === Step.DETAILS ? (!order.senderName || !order.recipientName) : (!order.recipientEmail || !order.message)}
                className="bg-christmas-gold text-christmas-dark px-8 py-3 rounded-full font-bold uppercase tracking-wider hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {step === Step.DETAILS ? 'Suivant' : 'Confirmer et Payer'} <ArrowRight size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BaubleBuilder;