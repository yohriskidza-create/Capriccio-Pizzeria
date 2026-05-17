/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Calendar, Star, MapPin, Pizza, ChefHat, Menu as MenuIcon, X, Clock, Instagram, Facebook, Quote, ArrowRight, Heart, CheckCircle } from 'lucide-react';
import logoImg from './assets/images/regenerated_image_1779048754023.jpeg';
import pizzaOvenImg from './assets/images/regenerated_image_1779048755253.jpeg';

const MENU_ITEMS = [
  { id: 1, category: 'Pizzas', name: 'Margherita Classica', desc: 'Tomate S.Marzano, Mozzarella di Bufala, Basilic frais, Huile d\'olive extra vierge.', price: '22 000 Ar', emoji: '🍕', badge: '🌿 Végétarien', border: 'border-primary/20' },
  { id: 2, category: 'Pizzas', name: 'Signature Diego-Suarez', desc: 'Fruits de mer du canal de Mozambique, ail confit, persillade italienne.', price: '35 000 Ar', emoji: '🦐', badge: '🔥 Populaire', border: 'border-accent-green/20' },
  { id: 3, category: 'Pizzas', name: 'Diavola Piccante', desc: 'Salami épicé, piments frais, mozzarella fior di latte.', price: '28 000 Ar', emoji: '🌶️', badge: '', border: 'border-primary/20' },
  { id: 4, category: 'Pâtes', name: 'Carbonara Authentique', desc: 'Guanciale, pecorino romano, œufs frais, poivre noir.', price: '25 000 Ar', emoji: '🍝', badge: '⭐ Chef\'s Choice', border: 'border-accent-gold/20' },
  { id: 5, category: 'Pâtes', name: 'Tagliatelle al Ragù', desc: 'Pâtes fraîches, sauce bolognaise mijotée 6h.', price: '26 000 Ar', emoji: '🍝', badge: '', border: 'border-primary/20' },
  { id: 6, category: 'Bistro', name: 'Entrecôte grillée', desc: 'Viande locale maturée, frites maison, salade fraîche.', price: '45 000 Ar', emoji: '🥩', badge: '', border: 'border-secondary/20' },
  { id: 7, category: 'Desserts', name: 'Tiramisu Maison', desc: 'Mascarpone onctueux, café malgache, cacao pur de Sambirano.', price: '18 000 Ar', emoji: '🍨', badge: '🔥 Populaire', border: 'border-accent-gold/20' },
  { id: 8, category: 'Desserts', name: 'Panna Cotta Vanille', desc: 'Vanille de Madagascar, coulis de fruits rouges.', price: '15 000 Ar', emoji: '🍮', badge: '', border: 'border-secondary/20' },
];

const REVIEWS = [
  { id: 1, name: 'Julien M.', type: 'Touriste', text: 'La meilleure pizza de Diego, sans aucun doute ! Pâte fine et croustillante, ingrédients de top qualité.', rating: 5 },
  { id: 2, name: 'Sarah T.', type: 'Locale', text: 'Un petit morceau d\'Italie à Madagascar. Le tiramisu au cacao de Sambirano est une pure merveille.', rating: 5 },
  { id: 3, name: 'Marc E.', type: 'Expatrié', text: 'Ambiance incroyable et service irréprochable. Le four à bois fait vraiment toute la différence.', rating: 5 },
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Pizzas');
  const [activeReview, setActiveReview] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveReview((prev) => (prev + 1) % REVIEWS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const categories = ['Pizzas', 'Pâtes', 'Bistro', 'Desserts'];
  const filteredMenu = MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="font-sans bg-bg-cream text-secondary min-h-screen">
      {/* 1. NAVBAR FIXE */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-secondary/10 py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex flex-col items-center bg-white p-2 rounded-xl shadow-md">
            <img src={logoImg} alt="Capriccio Logo" className="h-10 md:h-12 w-auto object-contain" referrerPolicy="no-referrer" />
          </div>
          
          <nav className="hidden md:flex gap-8 items-center text-xs font-bold uppercase tracking-widest">
            <a href="#accueil" className="hover:text-primary transition-colors">Accueil</a>
            <a href="#menu" className="hover:text-primary transition-colors">Menu</a>
            <a href="#histoire" className="hover:text-primary transition-colors">À Propos</a>
            <a href="#avis" className="hover:text-primary transition-colors">Avis</a>
            <a href="#reservation" className="bg-primary text-white px-5 py-2.5 rounded-full cursor-pointer hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all">
              Réserver 📅
            </a>
          </nav>

          <button className="md:hidden text-secondary" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-bg-cream flex flex-col items-center justify-center gap-8 pt-20"
          >
            {['Accueil', 'Menu', 'Histoire', 'Avis', 'Reservation'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-serif font-bold uppercase tracking-widest text-secondary hover:text-primary"
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. HERO SECTION */}
      <section id="accueil" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-secondary text-white">
        {/* Subtle dot pattern background */}
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${pizzaOvenImg})` }}></div>
        {/* Cinematic gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#1A1A1A]/90 to-primary/80 mix-blend-multiply"></div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 space-y-8"
          >
            <div className="inline-flex items-center bg-accent-gold text-black px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest animate-pulse">
              ⭐ N°1 à Antsiranana
            </div>
            <h1 className="text-5xl md:text-7xl font-light leading-[1.1] font-serif">
              La Vraie Pizza <br/><span className="italic text-accent-gold">Italienne</span>, au Cœur <br/>de Diego.
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-lg font-light leading-relaxed">
              Pâte maison fermentée 48h, ingrédients frais importés et locaux, cuisson traditionnelle au feu de bois. Une expérience inoubliable.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a href="#menu" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full font-bold uppercase text-sm transition-all flex items-center gap-2">
                Voir le Menu 🍕
              </a>
              <a href="#reservation" className="border border-white/30 hover:bg-white/10 text-white px-8 py-4 rounded-full font-bold uppercase text-sm transition-all">
                Réserver une Table
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. BARRE DE CONFIANCE */}
      <section className="bg-secondary text-white py-12 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '4.8/5', label: 'Sur Google ⭐', color: 'text-accent-gold' },
            { value: '50+', label: 'Pizzas Artisanales', color: 'text-primary' },
            { value: '100%', label: 'Recettes Authentiques', color: 'text-white' },
            { value: 'N°1', label: 'Au centre de Diego', color: 'text-accent-green' },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center"
            >
              <span className={`text-4xl font-black font-serif ${stat.color}`}>{stat.value}</span>
              <span className="text-[10px] uppercase tracking-widest mt-2 opacity-70">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. NOTRE HISTOIRE */}
      <section id="histoire" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-accent-green flex items-center">
              <span>Notre Histoire</span>
              <div className="flex-1 h-[1px] bg-accent-green/20 ml-4"></div>
            </h3>
            <h2 className="text-4xl font-serif text-secondary leading-tight">
              Une passion pour l'Italie, un amour pour Madagascar.
            </h2>
            <p className="text-secondary/80 leading-relaxed">
              Fondé avec une vision simple : apporter la véritable saveur de Naples sur les côtes de Madagascar. À Capriccio, nous marions la rigueur des recettes traditionnelles italiennes avec la richesse des produits frais locaux.
            </p>
            <p className="font-cursive text-3xl text-primary py-4">
              "L'art de la pizza, c're simple : la meilleure pâte, le meilleur feu, et beaucoup d'amore."
            </p>
            <p className="text-sm font-bold uppercase tracking-widest text-accent-gold">
              Ouvert depuis 2018
            </p>
          </motion.div>
          <div className="relative h-[400px] bg-bg-cream rounded-2xl border border-secondary/10 overflow-hidden flex items-center justify-center shadow-lg">
            <img src={pizzaOvenImg} alt="Pizza au four à bois" className="absolute inset-0 w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </section>

      {/* 5. MENU VEDETTE */}
      <section id="menu" className="py-24 bg-bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary mb-4">La Carte</h3>
            <h2 className="text-4xl md:text-5xl font-serif text-secondary mb-12">Nos Incontournables</h2>
            
            {/* Tabs */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest transition-all ${
                    activeCategory === cat 
                    ? 'bg-secondary text-white shadow-lg' 
                    : 'bg-white text-secondary/60 hover:text-secondary hover:bg-white/80'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredMenu.map(item => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white p-8 rounded-2xl border border-secondary/5 hover:border-primary/20 transition-all hover:shadow-xl hover:shadow-primary/5 group"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className={`w-16 h-16 rounded-full bg-bg-cream border-2 ${item.border} flex items-center justify-center text-3xl group-hover:scale-110 transition-transform`}>
                      {item.emoji}
                    </div>
                    {item.badge && (
                      <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-bg-cream text-secondary rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <h4 className="text-xl font-bold font-serif mb-2">{item.name}</h4>
                  <p className="text-sm text-secondary/70 mb-6 italic h-12">{item.desc}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="font-black text-lg">{item.price}</span>
                    <button className="text-primary p-2 rounded-full hover:bg-primary/10 transition-colors">
                      <ArrowRight size={20} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 6. EXPÉRIENCE */}
      <section className="py-24 bg-secondary text-white relative">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIj48L3JlY3Q+CjxwYXRoIGQ9Ik0wIDBMOCA4Wk04IDBMMCA4WiIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjEiPjwvcGF0aD4KPC9zdmc+')]"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">
          {[
            { icon: <Pizza size={40} className="text-primary"/>, title: 'Four à Bois', desc: 'Cuisson parfaite à 400°C pour une pâte gonflée et croustillante' },
            { icon: <ChefHat size={40} className="text-accent-gold"/>, title: 'Fait Maison', desc: 'Pâte préparée chaque jour et reposée 48 heures' },
            { icon: <Heart size={40} className="text-accent-green"/>, title: 'Ambiance', desc: 'Un cadre chaleureux, parfait pour la famille et les amis' }
          ].map((feature, i) => (
            <div key={i} className="flex flex-col items-center text-center p-8 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10">
              <div className="mb-6">{feature.icon}</div>
              <h4 className="text-xl font-bold font-serif mb-4">{feature.title}</h4>
              <p className="text-sm text-white/70">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. AVIS & TÉMOIGNAGES */}
      <section id="avis" className="py-24 bg-bg-cream">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Quote size={48} className="text-accent-gold mx-auto mb-8 opacity-50" />
          <h2 className="text-4xl font-serif text-secondary mb-12">Ce que disent nos clients</h2>
          
          <div className="relative h-48">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReview}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute inset-0 flex flex-col items-center"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(REVIEWS[activeReview].rating)].map((_, i) => (
                    <Star key={i} size={20} className="text-accent-gold fill-accent-gold" />
                  ))}
                </div>
                <p className="text-xl md:text-2xl font-serif italic text-secondary leading-relaxed mb-8">
                  "{REVIEWS[activeReview].text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg">
                    {REVIEWS[activeReview].name.charAt(0)}
                  </div>
                  <div className="text-left">
                    <div className="font-bold">{REVIEWS[activeReview].name}</div>
                    <div className="text-xs uppercase tracking-widest text-secondary/60">{REVIEWS[activeReview].type}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          
          <div className="flex justify-center gap-2 mt-8">
            {REVIEWS.map((_, i) => (
              <button 
                key={i}
                onClick={() => setActiveReview(i)}
                className={`w-2 h-2 rounded-full transition-all ${i === activeReview ? 'bg-primary w-6' : 'bg-secondary/20'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 8. RESERVATION */}
      <section id="reservation" className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-primary rounded-[2rem] p-8 md:p-16 text-white shadow-2xl flex flex-col md:flex-row gap-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
            
            <div className="flex-1 z-10 space-y-6">
              <div className="inline-block bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest backdrop-blur-sm">
                Réservation Rapide
              </div>
              <h2 className="text-4xl md:text-5xl font-serif">Réservez Votre Table Ce Soir</h2>
              <p className="text-white/80 leading-relaxed">
                Places limitées ce week-end. Assurez-vous une soirée parfaite avec notre authentique menu italien.
              </p>
              <div className="flex gap-4 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-accent-gold" />
                  <span className="text-xs uppercase tracking-widest">Confirmation Rapide</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-accent-gold" />
                  <span className="text-xs uppercase tracking-widest">Annulation Gratuite</span>
                </div>
              </div>
            </div>

            <div className="flex-1 z-10">
              <form className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Réservation envoyée !'); }}>
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="Prénom" required className="bg-white/10 border border-white/20 rounded-lg p-3 text-sm focus:bg-white/20 outline-none placeholder:text-white/60 transition-colors" />
                  <input type="number" placeholder="Couverts (ex: 2)" required min="1" className="bg-white/10 border border-white/20 rounded-lg p-3 text-sm focus:bg-white/20 outline-none placeholder:text-white/60 transition-colors" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input type="date" required className="bg-white/10 border border-white/20 rounded-lg p-3 text-sm focus:bg-white/20 outline-none text-white w-full" />
                  <input type="time" required className="bg-white/10 border border-white/20 rounded-lg p-3 text-sm focus:bg-white/20 outline-none text-white w-full" />
                </div>
                <button type="submit" className="w-full bg-accent-gold hover:bg-[#e0971e] text-secondary font-black uppercase text-sm py-4 rounded-lg mt-4 transition-all shadow-lg">
                  Confirmer la réservation
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 9. INFOS & FOOTER */}
      <footer className="bg-[#1A1A1A] text-white pt-24 pb-8 border-t border-primary">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6 lg:col-span-2">
            <div className="flex flex-col">
              <span className="text-2xl font-bold tracking-tight text-white uppercase font-serif">Capriccio</span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-semibold">Pizzeria & Bistro</span>
            </div>
            <p className="text-white/60 max-w-sm text-sm leading-relaxed">
              La destination incontournable à Antsiranana pour savourer de véritables pizzas italiennes cuites au feu de bois dans une ambiance chaleureuse.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"><Instagram size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"><Facebook size={20} /></a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-white/40">Contact</h4>
            <ul className="space-y-4 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary mt-0.5 shrink-0" />
                <span>Rue Principale<br/>Antsiranana, Madagascar</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary shrink-0" />
                <span>+261 34 00 000 00</span>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-white/40">Horaires</h4>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex justify-between items-center pb-2 border-b border-white/10">
                <span>Lun - Dim</span>
                <span className="font-mono text-accent-gold">11:00 - 23:00</span>
              </li>
              <li className="flex justify-between items-center text-primary font-bold">
                <span>Mardi</span>
                <span>Fermé (Midi)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] uppercase tracking-widest text-white/40">© 2024 Capriccio Bistro • Tous droits réservés</p>
          <p className="text-[10px] uppercase tracking-widest text-white/40">Fait avec ❤️ à Diego-Suarez</p>
        </div>
      </footer>
    </div>
  );
}

