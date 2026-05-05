import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ShoppingBag, ArrowRight, Menu, X, Search, ChevronRight, Mail, ArrowUpRight, Coffee, Wind, MapPin, Trash2, Plus, Minus } from 'lucide-react';

const IMAGES = {
  hero: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbLuql9LwI-7mRZGXHtGzt2Cm18XkBjXHBUnNRfZLjZOv-LROOkmfIkOUpxUvoHtzpP71Hbtwsy0AKvx2hJNLhtubCDkoX4XQd6yLrnjyMkUyOCMYGUo0VGg5uH6dvzAane1l_n8koNHA8goi3XvCltLZH4mZaala_RBwaHaB_nluJNSehQtmALGSYyaH79WhWkckHKnfwUoEoR_GVObai_j-eqcou2y_W2dzhkMscWQzrkCDJOQBo7-4jlyRT66rhljTz_RK_-J3w',
  bag: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwK8zRHN3xdN7CqXNPaovq7x5LwN2DGLtQe030zR2p2dbM5i9_2pwpLcF71TsrUu3KGtsKUHOF_HNbvjK3lnCTAVL3JRtGlfDAfkSsMIVx31ImPZoNVQQgbhFpDQHVei2VybVkl401ONOygkh8Kea2Z8tIlIfKIaNoAeLMACL6MwwsrAEbTtafCJiFimx6ly9Rl_NOIehZLTIRAM3cckMETqo_PKq94DUfSUY7eTRFUHlWfKKgIH6xZNDu3CbjHinXMzOOvp0nBBv-',
  lightRoast: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5da9aUgIuUdyT4rGLu5gUDbUFTrg2m7ibfBStmuiCrSRlS_QhRZGNa3B_-tBMdmBTNVPLtaAtxvNIEIHeHmeN8NpFAceZCmGtesD2P9ELHqvjg6O9Or_n3ydNH-41vDBL1EOqw_KCy0hQ06vHgjZuXlyD9juGcp0bS5EPrJEQYW6Qu4F-jvtb3fvg_dZ7yjAVOijnvqrcFxfV2830F_62joYgYOPo7p5y9_DvaJnigNJB4tCwsYppdvCUs-1sXQ8S15OTXgZcsSyu',
  darkRoast: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3PnmbrGuhmkl36Wd3o0kDTLfZbbO2QSHqJ1VRFVza_2SO28JfIOhhGIR6_MSC_Uvs3wCj-d8Z8jGEg9hwN6hzflp5vlLetTcKpLlXr9k80inTgdLEv8i-76I47RIvC300maOaMuWGJbb1vgBSa-KqM5u2mUOaruu5Hb3ndPiIBOYMA88N7jagFr3wuxir1W33nUSiLsU_UjTMKZcGlWDuAqjdRgg2gl6Zs_mZIRk7UEFLQ-1A0fEmQ0yJULGbc4bvqpwBQeVQFNMZ',
  farmer: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBV8iOo9FHp9umciCvCscfCZ5D-E-pZCAQohBT3YWDkGuoziBcMAQm_6dRX2RcaGwHH1eQskde4-zQNamM1YBESLF8oisDaxtQ2NfXhuA4hedqa3GDwLeqs1-pOv3sCr0e2tZobaoj-jXM1AG5MmUjkFQ5Fxas-bdwJ0xcBIuVuHx3v7GaaNx3XHnZsGQAXop7QAD1J-BwwhF3y0uWk9PEyEJHGR0IivWFFHM1F9Hgb2eNvpx_6-ubw5fwvoqoQ0aonsCCihhwgy9AF'
};

const PRODUCTS = [
  {
    id: 1,
    name: "Nebula Roast",
    origin: "Ethiopia, Yirgacheffe",
    notes: "Bergamot, Jasmine, White Peach",
    price: "$28",
    description: "A transcendental light roast with floral ethereal notes that transform with every sip."
  },
  {
    id: 2,
    name: "Eclipsed Origin",
    origin: "Colombia, Huila",
    notes: "Cacao, Plum, Burnt Sugar",
    price: "$24",
    description: "Deep, mysterious and grounded. A medium roast that reveals its secrets in the cooling process."
  },
  {
    id: 3,
    name: "Vortex Reserve",
    origin: "Panama, Geisha",
    notes: "Mandarin, Bergamot, Honeysuckle",
    price: "$65",
    description: "Our most exclusive ritual. Limited harvest geisha with unparalleled complexity."
  }
];

const GUIDES = [
  { title: "The V60 Ritual", time: "4:00", difficulty: "Artisanal", icon: Coffee },
  { title: "Chemex Clarity", time: "6:00", difficulty: "Refined", icon: Wind },
  { title: "AeroPress Vortex", time: "2:00", difficulty: "Direct", icon: MapPin }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [cart, setCart] = useState<{id: number, name: string, price: string, quantity: number}[]>([]);
  const [roastFilter, setRoastFilter] = useState('All Collections');

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const addToCart = (product: typeof PRODUCTS[0]) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const price = parseFloat(item.price.replace('$', ''));
      return sum + (price * item.quantity);
    }, 0);
  }, [cart]);

  const filteredProducts = useMemo(() => {
    let base = [...PRODUCTS, ...PRODUCTS]; // Keeping the original redundant array for layout if desired, or just use PRODUCTS
    if (roastFilter !== 'All Collections') {
      // Simple mock filtering logic
      if (roastFilter === 'Light Roast') return PRODUCTS.filter(p => p.name === 'Nebula Roast');
      if (roastFilter === 'Medium Roast') return PRODUCTS.filter(p => p.name === 'Eclipsed Origin');
      if (roastFilter === 'Dark Roast') return PRODUCTS.filter(p => p.name === 'Vortex Reserve');
    }
    return base;
  }, [roastFilter]);

  return (
    <div className="min-h-screen selection:bg-coffee-accent selection:text-white bg-coffee-earth">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-8 flex justify-between items-center mix-blend-difference text-white">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-3 cursor-pointer"
          onClick={() => setActiveTab('home')}
        >
          <div className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
          </div>
          <span className="font-serif text-2xl tracking-[0.2em] uppercase font-light">Vortex</span>
        </motion.div>

        <div className="hidden md:flex items-center space-x-12 relative">
          {['Roasts', 'Guides', 'Origins', 'Story'].map((item) => (
            <button
              key={item}
              onClick={() => setActiveTab(item.toLowerCase())}
              className={`text-[10px] uppercase tracking-[0.4em] font-semibold transition-all duration-500 ease-out ${activeTab === item.toLowerCase() ? 'opacity-100 scale-110 drop-shadow-lg' : 'opacity-40 hover:opacity-100 italic'}`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-8">
          <div className="relative hidden md:block">
            <AnimatePresence>
              {isSearchOpen ? (
                <motion.div 
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 240, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  className="overflow-hidden flex items-center border-b border-white/40"
                >
                  <input 
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="SEARCH THE VORTEX..."
                    className="bg-transparent text-[10px] tracking-widest text-white uppercase focus:outline-none placeholder:text-white/30 px-2 py-1 w-full"
                  />
                  <X className="w-3 h-3 cursor-pointer opacity-60 hover:opacity-100" onClick={() => setIsSearchOpen(false)} />
                </motion.div>
              ) : (
                <Search className="w-5 h-5 cursor-pointer opacity-60 hover:opacity-100 transition-opacity" onClick={() => setIsSearchOpen(true)} />
              )}
            </AnimatePresence>
          </div>
          <div className="relative group cursor-pointer" onClick={() => setIsCartOpen(true)}>
            <ShoppingBag className="w-5 h-5 opacity-80 group-hover:opacity-100 transition-opacity" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-white text-black text-[6px] rounded-full flex items-center justify-center font-bold">
              {cart.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          </div>
          <Menu 
            className="w-6 h-6 md:hidden cursor-pointer" 
            onClick={() => setIsMenuOpen(true)}
          />
        </div>
      </nav>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[70]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-[80] shadow-2xl p-10 flex flex-col"
            >
              <div className="flex justify-between items-center mb-12">
                <h3 className="font-serif text-4xl italic">Your Ritual</h3>
                <X className="w-6 h-6 cursor-pointer opacity-40 hover:opacity-100" onClick={() => setIsCartOpen(false)} />
              </div>
              
              <div className="flex-1 overflow-y-auto py-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                    <div className="w-20 h-20 rounded-full border border-coffee-dark/10 flex items-center justify-center">
                      <ShoppingBag className="w-8 h-8 opacity-20" />
                    </div>
                    <p className="text-coffee-muted text-sm font-light italic">Your vessel is currently empty.</p>
                    <button 
                      onClick={() => { setActiveTab('roasts'); setIsCartOpen(false); }}
                      className="text-[10px] uppercase tracking-widest font-bold border-b border-coffee-dark pb-1"
                    >
                      Browse Roasts
                    </button>
                  </div>
                ) : (
                  <div className="space-y-8">
                    {cart.map(item => (
                      <div key={item.id} className="flex justify-between items-center group">
                        <div className="space-y-1">
                          <h4 className="font-serif text-xl italic">{item.name}</h4>
                          <p className="text-[10px] uppercase tracking-widest text-coffee-muted">{item.price}</p>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center border border-coffee-dark/10 rounded-full py-1 px-3 space-x-4">
                            <button onClick={() => updateQuantity(item.id, -1)} className="hover:text-coffee-accent transition-colors"><Minus className="w-3 h-3" /></button>
                            <span className="text-xs font-bold">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="hover:text-coffee-accent transition-colors"><Plus className="w-3 h-3" /></button>
                          </div>
                          <button onClick={() => removeFromCart(item.id)} className="text-red-900/40 hover:text-red-900 transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-auto pt-10 border-t border-coffee-dark/5">
                <div className="flex justify-between text-xs uppercase tracking-widest mb-6 font-bold">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <button className="w-full py-5 bg-coffee-dark text-white text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-coffee-accent transition-colors">
                  Commence Ritual
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed inset-0 z-[60] bg-coffee-dark text-coffee-earth p-12 flex flex-col items-center justify-center space-y-12"
          >
            <X 
              className="absolute top-8 right-8 w-8 h-8 cursor-pointer" 
              onClick={() => setIsMenuOpen(false)}
            />
            {['Home', 'Roasts', 'Guides', 'Origins', 'Story'].map((item, i) => (
              <motion.button
                key={item}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => {
                  setActiveTab(item.toLowerCase());
                  setIsMenuOpen(false);
                }}
                className="font-serif text-6xl italic hover:text-coffee-accent transition-all hover:scale-105"
              >
                {item}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Hero */}
              <section className="relative h-[95vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
                <motion.div 
                  style={{ y: heroY }}
                  className="absolute inset-0 z-0 scale-110"
                >
                  <motion.img 
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
                    src={IMAGES.hero} 
                    className="w-full h-full object-cover brightness-90 shadow-inner" 
                    alt="Coffee ambiance" 
                  />
                  <div className="absolute inset-0 bg-black/10" />
                </motion.div>

                <motion.div 
                  style={{ opacity: heroOpacity }}
                  className="relative z-10 max-w-5xl"
                >
                   <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="flex justify-center items-center space-x-3 mb-8"
                  >
                    <span className="h-px w-8 bg-white/40" />
                    <p className="text-white uppercase tracking-[0.5em] text-[10px] font-bold">
                      Organic Minimalist Coffee
                    </p>
                    <span className="h-px w-8 bg-white/40" />
                  </motion.div>
                  
                  <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-white text-7xl md:text-[8rem] font-serif leading-[0.9] italic mb-12 drop-shadow-2xl"
                  >
                    The Science of <br />
                    <span className="not-italic font-extralight tracking-tight">Sensory Ritual.</span>
                  </motion.h1>
                  
                  <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    onClick={() => setActiveTab('roasts')}
                    className="group flex flex-col items-center space-y-4 mx-auto"
                  >
                    <div className="w-14 h-14 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all transform group-hover:scale-110">
                      <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform" />
                    </div>
                    <span className="text-white uppercase tracking-[0.4em] text-[10px] font-bold opacity-60 group-hover:opacity-100">
                      Explore Collections
                    </span>
                  </motion.button>
                </motion.div>
              </section>

              {/* Featured Roasts Bento Grid */}
              <section className="py-32 px-6 max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-20">
                  <div>
                    <h2 className="text-6xl md:text-8xl italic mb-6">Featured Roasts</h2>
                    <p className="text-coffee-muted max-w-md uppercase tracking-widest text-[10px] leading-relaxed">
                      Tracing the kinetic energy from volcanic soul to your vessel. Only three roasts available at any given time.
                    </p>
                  </div>
                  <button 
                    onClick={() => setActiveTab('roasts')}
                    className="hidden md:flex items-center space-x-4 text-[10px] uppercase tracking-widest font-bold group"
                  >
                    <span>View All Roasts</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  {/* Large Card */}
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="md:col-span-2 row-span-2 group relative overflow-hidden bg-white p-12 flex flex-col justify-between min-h-[600px] border border-coffee-dark/5"
                  >
                    <img src={IMAGES.bag} className="absolute bottom-0 right-0 w-3/4 opacity-10 group-hover:opacity-20 transition-opacity" alt="Coffee bag decoration" />
                    <div>
                      <span className="inline-block px-3 py-1 bg-coffee-accent/10 rounded-full text-[9px] uppercase tracking-widest font-bold mb-6">Highly Limited</span>
                      <h3 className="text-5xl font-serif italic mb-4">Sidamo G1 <br /> Natural</h3>
                      <p className="text-coffee-muted text-sm max-w-xs font-light">Ethereal notes of wild strawberry, jasmine, and bergamot tea.</p>
                    </div>
                    <div>
                      <div className="text-3xl font-serif mb-6">$36.00</div>
                      <button 
                        onClick={() => addToCart({ id: 99, name: "Sidamo G1 Natural", origin: "Ethiopia", price: "$36", notes: "Strawberry, Jasmine, Tea", description: "Ethereal notes" })}
                        className="flex items-center space-x-4 text-[10px] uppercase tracking-widest font-bold group/btn"
                      >
                        <span>Add To Ritual</span>
                        <ShoppingBag className="w-4 h-4 group-hover/btn:translate-y-[-2px] transition-transform" />
                      </button>
                    </div>
                  </motion.div>

                  {/* Top Small */}
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="md:col-span-2 bg-[#1A1A1A] p-10 flex items-center justify-between group overflow-hidden border border-white/5"
                  >
                    <div className="text-white">
                      <h4 className="text-2xl font-serif italic mb-2">Vortex Dark</h4>
                      <p className="text-xs opacity-60 uppercase tracking-widest">Dark Cocoa & Earth</p>
                      <button 
                        onClick={() => addToCart({ id: 100, name: "Vortex Dark", origin: "Signature Blend", price: "$24", notes: "Cocoa, Earth", description: "Dark Roast" })}
                        className="mt-6 text-[10px] uppercase tracking-widest font-bold text-coffee-accent hover:text-white transition-colors underline underline-offset-4"
                      >
                        Quick Add
                      </button>
                    </div>
                    <img src={IMAGES.darkRoast} className="w-1/3 h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-110 transition-all" alt="Dark roast" />
                  </motion.div>

                  {/* Bottom Left */}
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-coffee-accent/5 p-8 flex flex-col justify-end border border-coffee-dark/5 group"
                  >
                    <img src={IMAGES.lightRoast} className="w-full aspect-square object-cover mb-8 filter sepia-[0.3] brightness-105 group-hover:scale-105 transition-transform" />
                    <h4 className="text-xl font-serif italic">Ethiopian Heirloom</h4>
                    <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-coffee-muted mt-2">$28.00</span>
                  </motion.div>

                  {/* Bottom Right */}
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-coffee-dark p-8 text-white flex flex-col justify-center items-center text-center space-y-6"
                  >
                    <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
                      <Search className="w-5 h-5 opacity-40" />
                    </div>
                    <p className="text-xs font-serif italic tracking-widest opacity-80">Discover your flavor profile through our sensory algorithm.</p>
                    <button 
                      onClick={() => alert('The Sensory Algorithm is currently recalibrating. Check back with the next harvest.')}
                      className="text-[9px] uppercase tracking-[0.3em] font-bold border border-white/20 px-6 py-3 rounded-full hover:bg-white hover:text-black transition-all"
                    >
                      Take Quiz
                    </button>
                  </motion.div>
                </div>
              </section>

              {/* Our Story / Founder Section */}
              <section className="py-40 bg-white">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
                  <div className="relative">
                    <div className="aspect-[4/5] bg-coffee-earth overflow-hidden rounded-[2rem]">
                      <img src={IMAGES.farmer} className="w-full h-full object-cover brightness-95" alt="Founder in coffee farm" />
                    </div>
                    <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-coffee-dark rounded-full p-12 flex flex-col justify-center items-center text-center text-white space-y-4">
                      <div className="text-3xl font-serif italic leading-none">98%</div>
                      <p className="text-[9px] uppercase tracking-widest opacity-60">Traceability to the specific harvest plot</p>
                    </div>
                  </div>
                  <div className="space-y-12">
                     <div className="space-y-4">
                      <span className="text-xs uppercase tracking-[0.4em] font-bold text-coffee-accent">Original Purpose</span>
                      <h2 className="text-6xl md:text-8xl italic leading-none">The Story Behind <br />The Vortex</h2>
                    </div>
                    <p className="text-lg font-light leading-relaxed text-coffee-muted font-serif">
                      Vortex began as a question: could coffee be more than a morning kick? We sought to return to the source, stripping away the noise of modern consumption to reveal the pure emotional resonance of the roast. Our roastery is a laboratory of kinetic energy.
                    </p>
                    <div className="flex items-center space-x-6 pt-6">
                      <button 
                        onClick={() => setActiveTab('story')}
                        className="px-12 py-5 bg-coffee-dark text-white text-[10px] uppercase tracking-widest font-bold rounded-full hover:bg-coffee-accent transition-colors"
                      >
                        Read Full Philosophy
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              {/* Newsletter */}
              <section className="py-40 px-6 max-w-4xl mx-auto text-center">
                 <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="space-y-12"
                >
                  <div className="w-16 h-16 rounded-full border border-coffee-dark px-4 flex items-center justify-center mx-auto">
                    <Mail className="w-6 h-6 opacity-40" />
                  </div>
                  <h3 className="text-5xl md:text-7xl italic font-serif leading-tight">Join the Morning <br />Vortex Journal.</h3>
                  <p className="text-coffee-muted text-sm font-light italic">Weekly insights into brewing kinetics, rare harvest releases, and sensory guides.</p>
                  <AnimatePresence mode="wait">
                    {isSubscribed ? (
                      <motion.p 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-coffee-accent font-serif italic text-xl"
                      >
                        You have entered the cycle. Check your vessel (inbox) soon.
                      </motion.p>
                    ) : (
                      <form className="relative max-w-md mx-auto" onSubmit={(e) => { e.preventDefault(); setIsSubscribed(true); }}>
                        <input 
                          type="email" 
                          required
                          placeholder="ENTER YOUR VESSEL (EMAIL)" 
                          className="w-full bg-transparent border-b border-coffee-dark/20 py-4 text-[10px] tracking-widest focus:outline-none focus:border-coffee-dark transition-colors uppercase placeholder:opacity-30"
                        />
                        <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 p-2 hover:translate-x-2 transition-transform">
                          <ArrowRight className="w-6 h-6" />
                        </button>
                      </form>
                    )}
                  </AnimatePresence>
                </motion.div>
              </section>
            </motion.div>
          )}

          {activeTab === 'roasts' && (
            <motion.div
              key="roasts"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="pt-40 px-6 pb-24 max-w-7xl mx-auto"
            >
              <div className="mb-20 text-center">
                 <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-coffee-accent">Collection</span>
                 <h2 className="text-7xl md:text-9xl italic font-serif mt-4">Curated Rituals</h2>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-12 mb-20">
                {['All Collections', 'Light Roast', 'Medium Roast', 'Dark Roast', 'Limited Edition'].map((tag) => (
                  <button 
                    key={tag} 
                    onClick={() => setRoastFilter(tag)}
                    className={`text-[10px] uppercase tracking-[0.4em] font-bold ${roastFilter === tag ? 'text-coffee-dark border-b-2 border-coffee-dark' : 'text-coffee-muted opacity-40 hover:opacity-100'} pb-2 transition-all`}
                  >
                    {tag}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
                {filteredProducts.map((product, i) => (
                  <motion.div
                    key={`${product.id}-${i}`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="group cursor-pointer"
                    onClick={() => addToCart(product)}
                  >
                    <div className="relative aspect-[3/4] mb-8 overflow-hidden bg-white border border-coffee-dark/5 p-12 flex items-center justify-center">
                      <img src={IMAGES.bag} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700" alt={product.name} />
                      <div className="absolute top-6 left-6 flex space-x-2">
                        {i % 2 === 0 && <span className="bg-coffee-dark text-white text-[8px] uppercase tracking-widest px-3 py-1 rounded-full">New Batch</span>}
                      </div>
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-2xl font-serif italic mb-1">{product.name}</h4>
                        <p className="text-[10px] uppercase tracking-widest text-coffee-muted">{product.origin}</p>
                      </div>
                      <div className="text-xl font-serif">{product.price}</div>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                      {product.notes.split(', ').map(note => (
                        <span key={note} className="text-[8px] uppercase tracking-widest border border-coffee-dark/10 px-3 py-1 rounded-full">{note}</span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'guides' && (
            <motion.div
              key="guides"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="pt-40 px-6 pb-24 max-w-7xl mx-auto"
            >
              <div className="flex flex-col md:flex-row gap-20">
                <div className="md:w-1/3 space-y-12">
                  <div>
                    <h2 className="text-5xl md:text-7xl italic font-serif leading-tight">The Art of <br />The Perfect Pour.</h2>
                    <p className="text-coffee-muted text-sm font-light mt-8 italic">Coffee is the kinetic spark. We provide the blueprint for the extraction.</p>
                  </div>
                  
                  <div className="space-y-4">
                    <p className="text-[10px] uppercase tracking-widest font-bold opacity-30">Choose Your Method</p>
                    {['V60: Step-by-Step', 'Chemex Mastery', 'French Press Ritual', 'AeroPress Dynamics'].map((item, i) => (
                      <button 
                        key={item} 
                        className={`w-full flex justify-between items-center py-6 border-b border-coffee-dark/5 text-[10px] uppercase tracking-[0.4em] font-bold group ${i === 0 ? 'text-coffee-dark' : 'text-coffee-muted/60'}`}
                      >
                        <span>{item}</span>
                        <ChevronRight className={`w-4 h-4 transition-transform ${i === 0 ? 'translate-x-2' : ''} group-hover:translate-x-2`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex-1 bg-white rounded-[3rem] overflow-hidden p-12 md:p-24 border border-coffee-dark/5 shadow-2xl">
                  <div className="max-w-xl space-y-12">
                    <div className="flex items-center space-x-6">
                      <div className="w-16 h-16 rounded-full border border-coffee-dark flex items-center justify-center font-serif italic text-2xl">1</div>
                      <h4 className="text-3xl font-serif italic">Hydration Phase</h4>
                    </div>
                    <img src={IMAGES.hero} className="w-full aspect-video object-cover rounded-2xl brightness-90 grayscale" alt="Pouring water" />
                    <p className="text-lg font-serif italic font-light leading-relaxed text-coffee-muted">
                      Start by saturating the grounds with 60g of water (twice the weight of your dose). Allow the coffee to "bloom" for 45 seconds. This kinetic degassing creates space for the full flavor spectrum to emerge.
                    </p>
                    <div className="flex space-x-12 pt-8">
                      <div className="text-center">
                        <div className="text-4xl font-serif italic">94°C</div>
                        <div className="text-[9px] uppercase tracking-widest opacity-40 mt-2">Surface Temp</div>
                      </div>
                      <div className="text-center">
                        <div className="text-4xl font-serif italic">45s</div>
                        <div className="text-[9px] uppercase tracking-widest opacity-40 mt-2">Bloom Time</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'origins' && (
            <motion.div
              key="origins"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="pt-40 px-6 pb-24 max-w-7xl mx-auto"
            >
              <div className="bg-coffee-dark text-white rounded-[3rem] p-12 md:p-24 overflow-hidden relative min-h-[80vh] flex items-center">
                <div className="absolute inset-0 opacity-20 pointer-events-none">
                  {/* Mock Map Lines */}
                  <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M0,50 Q25,25 50,50 T100,50" stroke="currentColor" fill="none" strokeWidth="0.1" />
                    <path d="M0,30 Q25,10 50,30 T100,30" stroke="currentColor" fill="none" strokeWidth="0.1" />
                    <path d="M0,70 Q25,90 50,70 T100,70" stroke="currentColor" fill="none" strokeWidth="0.1" />
                  </svg>
                </div>

                <div className="relative z-10 max-w-2xl space-y-12">
                  <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-coffee-accent">The Origin Map</span>
                  <h2 className="text-6xl md:text-8xl italic font-serif leading-tight">Ritual in every <br />Roasted Bean.</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-xs font-light tracking-widest leading-relaxed uppercase opacity-60">
                    <p>
                      We don't buy from exporters. We build kinetic cycles with growers who respect the cosmic resonance of the coffee cherry.
                    </p>
                    <p>
                      Every plot is mapped. Every harvest is authenticated. Every cup is a direct link to the volcanic soil of its birth.
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-12 pt-8">
                     <button 
                        onClick={() => alert('The plot coordinates are being encrypted for harvest security.')}
                        className="flex items-center space-x-4 text-[10px] uppercase tracking-widest font-bold group"
                      >
                        <span>Explore the Farm Plots</span>
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </button>
                      <div className="h-px flex-1 bg-white/10" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'story' && (
             <motion.div
              key="story"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pt-40 px-6 pb-24 max-w-4xl mx-auto"
            >
              <div className="space-y-16">
                <h2 className="text-7xl md:text-9xl italic font-serif text-center leading-none">The Kinetic <br />Exchange.</h2>
                <div className="aspect-video bg-coffee-dark overflow-hidden rounded-[2rem]">
                   <img src={IMAGES.hero} className="w-full h-full object-cover scale-150 grayscale" />
                </div>
                <div className="prose prose-xl max-w-none text-coffee-muted font-serif italic text-2xl font-light space-y-12">
                  <p>
                    "Vortex is not a brand. It is an exploration of entropy. We take the latent energy stored within the organic cell structure of the coffee cherry and transfer it—via thermal kinetics—to the human vessel."
                  </p>
                  <p className="not-italic font-sans text-[10px] uppercase tracking-[0.4em] font-bold text-coffee-accent text-center">
                    The Founding Vision
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Simplified Desktop Footer */}
      <footer className="px-6 py-20 border-t border-coffee-dark/5 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start space-y-12 md:space-y-0">
          <div className="space-y-6">
            <p className="font-serif text-4xl italic">Vortex Coffee Collective</p>
            <p className="text-[10px] uppercase tracking-[0.5em] text-coffee-muted">Precision • Presence • Pursuit</p>
            <div className="flex space-x-6">
              {[1,2,3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border border-coffee-dark/10 flex items-center justify-center opacity-40 hover:opacity-100 cursor-pointer transition-opacity">
                  <ArrowUpRight className="w-3 h-3" />
                </div>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-20">
            <div className="space-y-6">
              <p className="text-[10px] uppercase tracking-widest font-bold">Rituals</p>
              <ul className="space-y-4 text-[10px] uppercase tracking-widest text-coffee-muted">
                <li><button onClick={() => setActiveTab('roasts')} className="hover:text-coffee-dark transition-colors">Shop Roasts</button></li>
                <li><button onClick={() => setActiveTab('guides')} className="hover:text-coffee-dark transition-colors">Brew Guides</button></li>
                <li><a href="#" className="hover:text-coffee-dark transition-colors">Subscriptions</a></li>
              </ul>
            </div>
            <div className="space-y-6">
              <p className="text-[10px] uppercase tracking-widest font-bold">Origins</p>
              <ul className="space-y-4 text-[10px] uppercase tracking-widest text-coffee-muted">
                <li><button onClick={() => setActiveTab('origins')} className="hover:text-coffee-dark transition-colors">Traceability</button></li>
                <li><button onClick={() => setActiveTab('story')} className="hover:text-coffee-dark transition-colors">Our Philosophy</button></li>
                <li><a href="#" className="hover:text-coffee-dark transition-colors">Impact Report</a></li>
              </ul>
            </div>
            <div className="space-y-6 col-span-2 md:col-span-1">
              <p className="text-[10px] uppercase tracking-widest font-bold">Vessel Support</p>
              <ul className="space-y-4 text-[10px] uppercase tracking-widest text-coffee-muted">
                <li><a href="#" className="hover:text-coffee-dark transition-colors">Shipping Rituals</a></li>
                <li><a href="#" className="hover:text-coffee-dark transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-20 mt-20 border-t border-coffee-dark/5 flex flex-col md:flex-row justify-between items-center text-[8px] uppercase tracking-[0.3em] font-bold text-coffee-muted/40">
          <p>© 2024 Vortex. The kinetic spark in every ritual.</p>
          <div className="flex space-x-12 mt-4 md:mt-0">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

