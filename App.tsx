import React, { useEffect, useState } from 'react';
import Hero from './components/Hero';
import Concept from './components/Concept';
import Snowfall from './components/Snowfall';
import { Heart, Trophy, Users } from 'lucide-react';

const App: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const targetPercentage = 78; // Example: 78% achieved

  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress(targetPercentage);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen relative selection:bg-christmas-gold selection:text-christmas-dark">
      <Snowfall />
      
      {/* Navigation has been removed */}

      <Hero />
      <Concept />
      
      {/* Removed BaubleBuilder Section */}

      {/* Objectif Pulse / Serre Representation - SECTION MASQUÉE */}
      {/* <section id="serre" className="py-24 bg-gradient-to-t from-christmas-dark to-black/40 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('public/pictures/journee_pulse.jpg')] bg-cover opacity-10"></div>
        <div className="max-w-5xl mx-auto text-center relative z-10 px-6">
          <h2 className="font-serif text-5xl text-christmas-cream mb-6">L'objectif</h2>
          <p className="text-xl text-gray-400 font-light mb-12 max-w-2xl mx-auto">
            Ensemble, soutenons la journée sportive pour les enfants. Chaque boule offerte nous rapproche de l'objectif final de <span className="text-christmas-gold font-bold">4 000€</span>.
          </p>
          
          <div className="glass-panel p-10 rounded-3xl border border-christmas-gold/20 relative overflow-hidden">
             
             {/* Progress Info */}
             {/* <div className="flex flex-col md:flex-row justify-between items-end mb-4 px-2">
                <div className="text-left">
                   <span className="block text-sm text-gray-400 uppercase tracking-widest mb-1">Participation</span>
                   <span className="text-4xl font-serif text-christmas-cream">{Math.round(progress * 50)} <span className="text-lg text-gray-500">/ 5000 €</span></span>
                </div>
                <div className="text-right mt-4 md:mt-0">
                    <span className="text-6xl font-bold text-christmas-gold drop-shadow-lg">{progress}%</span>
                </div>
             </div> */}

             {/* Progress Bar Container */}
             {/* <div className="h-8 bg-black/40 rounded-full overflow-hidden border border-white/10 relative shadow-inner"> */}
                {/* Animated Bar */}
                {/* <div 
                  className="h-full bg-gradient-to-r from-christmas-red via-red-600 to-christmas-gold transition-all duration-[2000ms] ease-out relative"
                  style={{ width: `${progress}%` }}
                > */}
                    {/* Shimmer effect */}
                    {/* <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_2s_infinite]"></div>
                </div>
             </div> */}
             
             {/* Stats Grid */}
             {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 pt-8 border-t border-white/5">
                <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-christmas-gold/10 flex items-center justify-center text-christmas-gold mb-3">
                        <Heart />
                    </div>
                    <span className="text-2xl font-bold text-white mb-1">0</span>
                    <span className="text-sm text-gray-400">Boules offertes</span>
                </div>
                <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-christmas-gold/10 flex items-center justify-center text-christmas-gold mb-3">
                        <Users />
                    </div>
                    <span className="text-2xl font-bold text-white mb-1">0</span>
                    <span className="text-sm text-gray-400">Donateurs</span>
                </div>
                <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-christmas-gold/10 flex items-center justify-center text-christmas-gold mb-3">
                        <Trophy />
                    </div>
                    <span className="text-2xl font-bold text-white mb-1">25</span>
                    <span className="text-sm text-gray-400">Jours restants</span>
                </div>
             </div>
          </div>

          <div className="mt-12 text-center">
             <p className="font-serif text-2xl text-christmas-cream/80 italic z-10">
              "Merci de faire battre le cœur de l'événement."
            </p>
          </div>
        </div>
      </section> */}

      <footer className="py-12 bg-black text-center text-gray-600 border-t border-white/5 text-sm">
        <div className="flex justify-center gap-6 mb-8">
            <a href="#" className="hover:text-christmas-gold">Conditions Générales</a>
            <a href="#" className="hover:text-christmas-gold">Contact</a>
            <a href="#" className="hover:text-christmas-gold">Instagram</a>
        </div>
        <p>&copy; 2024 Boule & Choc'. Une expérience solidaire.</p>
      </footer>
    </main>
  );
};

export default App;