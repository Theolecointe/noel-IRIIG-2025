import React from 'react';
import { PenTool, TreePine, Mail, Heart, Gift, Share2 } from 'lucide-react';

const steps = [
  {
    icon: <PenTool className="w-8 h-8" />,
    title: "1. Personnalisez",
    desc: "Rédigez un petit mot doux. Nous glissons une surprise gourmande avec."
  },
  {
     icon: <Mail className="w-8 h-8" />,
    title: "2. Vous êtes prévenus",
    desc: "Vous recevez un mail lorsque votre commande est prête. Si vous souhaitez offrir une boule à un résident du 2 Avenue Tony Garnier on s'occupe de le prévenir."
  },
  {
    icon: <TreePine className="w-8 h-8" />,
    title: "3. Récupérez",
    desc: "Venez récupérer vos boules garnies sur le sapin dans la serre au rez-de-chausée du bâtiment."
  }
];

const Concept: React.FC = () => {
  return (
    <section id="concept" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-christmas-gold mb-4">Comment ça marche ?</h2>
          <div className="w-24 h-1 bg-christmas-red mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, idx) => (
            <div key={idx} className="glass-panel p-8 rounded-2xl text-center transform hover:-translate-y-2 transition-transform duration-500">
              <div className="w-16 h-16 mx-auto mb-6 bg-christmas-green rounded-full flex items-center justify-center text-christmas-gold border border-christmas-gold/30 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                {step.icon}
              </div>
              <h3 className="font-serif text-2xl text-christmas-cream mb-4">{step.title}</h3>
              <p className="text-gray-400 font-light leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Share Button */}
        <div className="mt-12 text-center">
          <button 
            onClick={(e) => {
              e.preventDefault();
              
              if (navigator.share) {
                navigator.share({
                  title: 'Boule & Choc\'',
                  text: 'Découvrez Boule & Choc\' - Offrez une pensée suspendue pour soutenir une belle cause !',
                  url: window.location.href
                })
                .then(() => console.log('Partage réussi'))
                .catch((err) => {
                  if (err.name !== 'AbortError') {
                    console.error('Erreur de partage:', err);
                    navigator.clipboard.writeText(window.location.href)
                      .then(() => alert('Lien copié ! 📋'))
                      .catch(() => prompt('Copiez ce lien :', window.location.href));
                  }
                });
              } else {
                navigator.clipboard.writeText(window.location.href)
                  .then(() => alert('Lien copié dans le presse-papiers ! 📋'))
                  .catch(() => prompt('Copiez ce lien :', window.location.href));
              }
            }}
            type="button"
            className="px-10 py-4 bg-christmas-gold/10 text-christmas-gold border-2 border-christmas-gold hover:bg-christmas-gold hover:text-christmas-dark transition-all duration-300 rounded-full font-serif uppercase tracking-widest text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Share2 size={18} />
            Partager
          </button>
        </div>

        {/* Feature Spotlight - Modified for Pulse */}
        <div className="mt-24 glass-panel rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-10 border-christmas-gold/20">
            <div className="w-full md:w-1/2">
                 <img 
                    src="public/pictures/journee_pulse.jpg" 
                    alt="Enfants jouant ensemble" 
                    className="rounded-xl shadow-2xl border-2 border-christmas-gold/20 opacity-90 hover:opacity-100 transition-opacity"
                 />
            </div>
            <div className="w-full md:w-1/2 text-left">
                <div className="flex items-center gap-3 mb-4">
                    <Heart className="text-christmas-gold" />
                    <span className="text-christmas-red font-bold tracking-wider uppercase text-sm">La Cause Solidaire</span>
                </div>
                <h3 className="font-serif text-3xl text-christmas-cream mb-6">Plus qu'un cadeau, un soutien essentiel.</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                    Cet événement a été créé par les étudiants d'IRIIG avec une mission précise : soutenir l'initiative <strong>Pulse</strong>. 
                    Tous les bénéfices sont utilisés pour organiser une journée sportive inoubliable en l'honneur des enfants sourds et malentendants.
                    En offrant une boule, vous offrez bien plus qu'une attention : vous participez à l'inclusion et au bonheur de ces enfants par le sport.
                </p>
                <div className="flex gap-4 text-sm text-christmas-gold font-bold tracking-wide mb-8">
                    <span>• Solidarité</span>
                    <span>• Inclusion</span>
                    <span>• Sport</span>
                </div>
                <a href="https://www.helloasso.com/associations/handisport-ligue-auvergne-rhone-alpes/boutiques/boutique-boule-de-noel" className="inline-flex items-center gap-2 px-8 py-3 bg-christmas-gold text-christmas-dark font-serif font-bold uppercase text-sm tracking-widest rounded-full hover:bg-white transition-colors shadow-lg shadow-yellow-900/20">
                    <Gift size={16} />
                    Offrir une boule
                </a>
            </div>
        </div>

        {/* Contact Section */}
        <div className="mt-16 glass-panel rounded-3xl p-8 md:p-10 text-center border-christmas-gold/20">
            <div className="flex items-center justify-center gap-3 mb-4">
                <Mail className="text-christmas-gold w-6 h-6" />
                <h3 className="font-serif text-2xl text-christmas-cream">Des questions ?</h3>
            </div>
            <p className="text-gray-300 mb-4">Contactez-nous</p>
            <a 
                href="mailto:theodore.lecointe@iriig.fr" 
                className="inline-block text-christmas-gold hover:text-white transition-colors font-semibold text-lg underline decoration-christmas-gold/30 hover:decoration-white"
            >
                theodore.lecointe@iriig.fr
            </a>
        </div>
      </div>
    </section>
  );
};

export default Concept;