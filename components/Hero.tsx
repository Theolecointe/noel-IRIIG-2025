import React from 'react';
import { Sparkles, Gift } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-12">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-christmas-dark/0 via-christmas-dark/50 to-christmas-dark"></div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="flex justify-center mb-6">
          <Sparkles className="w-12 h-12 text-christmas-gold animate-pulse" />
        </div>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-christmas-cream mb-12 tracking-tight drop-shadow-xl">
          Boule & <span className="text-christmas-gold italic">Choc'</span>
        </h1>
        <p className="font-sans text-xl md:text-2xl text-gray-200 mb-6 leading-relaxed font-light">
          Une boule personnalisée qui contient le petit mot de votre choix ainsi qu'une douceur sucrée pour accrocher sur le sapin. <br/><br/>Pour vos collègues, vos enfants et tous les membres de la famille... 
        </p>
        
        {/* Image Hero */}
        <div className="mb-8 flex justify-center">
          <img 
            src="public/pictures/boule.jpg" 
            alt="Boule de Noël personnalisée" 
            className="rounded-2xl shadow-2xl border-2 border-christmas-gold/30 max-w-md w-full opacity-90 hover:opacity-100 transition-opacity"
          />
        </div>

        <p className="font-sans text-lg md:text-xl text-gray-200 mb-10 leading-relaxed font-light">
            Faites plaisir à vos proches tout en soutenant une belle cause !
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="https://www.helloasso.com/associations/handisport-ligue-auvergne-rhone-alpes/boutiques/boutique-boule-de-noel" className="px-10 py-4 bg-christmas-red text-white hover:bg-red-800 transition-all duration-300 rounded-full font-serif uppercase tracking-widest text-sm shadow-lg shadow-red-900/30 flex items-center justify-center gap-2">
            <Gift size={18} />
            Offrir une boule
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;