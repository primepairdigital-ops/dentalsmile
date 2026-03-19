import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Star, 
  ShieldCheck, 
  UserCheck, 
  Sparkles,
  Menu,
  X,
  Facebook,
  Instagram,
  Linkedin
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SERVICES = [
  {
    title: "Preventívna prehliadka",
    description: "Pravidelné kontroly a profesionálne čistenie pre váš zdravý a žiarivý úsmev.",
    icon: ShieldCheck
  },
  {
    title: "Estetická stomatológia",
    description: "Transformujte svoj úsmev pomocou bielenia, faziet a estetických výplní.",
    icon: Sparkles
  },
  {
    title: "Zubné implantáty",
    description: "Trvalé riešenia pre chýbajúce zuby s využitím najmodernejšej technológie.",
    icon: UserCheck
  },
  {
    title: "Ortodoncia",
    description: "Moderné možnosti vyrovnávania zubov pre deti aj dospelých.",
    icon: ShieldCheck
  }
];

const TESTIMONIALS = [
  {
    name: "Peter M.",
    text: "Najlepšia skúsenosť so zubárom v Bratislave. Profesionálny personál a veľmi moderné vybavenie.",
    rating: 5
  },
  {
    name: "Lucia K.",
    text: "Veľmi jemný prístup. Kedysi som sa bála zubárov, ale vďaka Dental Smile už nie.",
    rating: 5
  },
  {
    name: "Marek S.",
    text: "Výborná lokalita na Bajkalskej a špičkové služby. Vrelo odporúčam!",
    rating: 5
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <div className="bg-slate-900 text-white py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm font-light">
          <div className="flex gap-6">
            <span className="flex items-center gap-2"><Phone size={14} className="text-sky-400" /> 123 456 789</span>
            <span className="flex items-center gap-2"><Mail size={14} className="text-sky-400" /> test@gmail.com</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={14} className="text-sky-400" /> Bajkalská, Ružinov, Slovensko
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-white py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-sky-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">D</div>
            <span className="text-2xl font-serif font-bold tracking-tight text-slate-900">Dental <span className="text-sky-600">Smile</span></span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
            <a href="#home" className="hover:text-sky-600 transition-colors">Domov</a>
            <a href="#services" className="hover:text-sky-600 transition-colors">Služby</a>
            <a href="#about" className="hover:text-sky-600 transition-colors">O nás</a>
            <a href="#contact" className="hover:text-sky-600 transition-colors">Kontakt</a>
            <button className="bg-sky-600 text-white px-6 py-2.5 rounded-full hover:bg-sky-700 transition-all shadow-lg shadow-sky-200 active:scale-95">
              Objednať sa
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
            >
              <div className="flex flex-col p-4 gap-4 font-medium">
                <a href="#home" onClick={() => setIsMenuOpen(false)}>Domov</a>
                <a href="#services" onClick={() => setIsMenuOpen(false)}>Služby</a>
                <a href="#about" onClick={() => setIsMenuOpen(false)}>O nás</a>
                <a href="#contact" onClick={() => setIsMenuOpen(false)}>Kontakt</a>
                <button className="bg-sky-600 text-white px-6 py-3 rounded-xl w-full">Objednať sa</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="flex-grow">
        {/* Hero Section */}
        <section id="home" className="relative py-20 lg:py-32 overflow-hidden bg-white">
          <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-sky-50 text-sky-700 text-sm font-semibold mb-6">
                Prémiová zubná starostlivosť v Bratislave
              </span>
              <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-6">
                Váš úsmev je našou <br />
                <span className="text-sky-600 italic">najväčšou vášňou</span>
              </h1>
              <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
                Zažite špičkovú stomatológiu v srdci Ružinova. Spájame moderné technológie s jemným prístupom zameraným na pacienta.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-sky-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-sky-700 transition-all shadow-xl shadow-sky-200 flex items-center gap-2 group">
                  Objednať sa na termín <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="bg-white border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-full text-lg font-semibold hover:border-sky-600 hover:text-sky-600 transition-all">
                  Naše služby
                </button>
              </div>
              <div className="mt-12 flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <img 
                      key={i}
                      src={`https://picsum.photos/seed/user${i}/100/100`} 
                      className="w-12 h-12 rounded-full border-4 border-white object-cover"
                      referrerPolicy="no-referrer"
                      alt="Spokojný pacient"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex text-amber-400">
                    {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-sm font-medium text-slate-500">500+ spokojných pacientov</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-sky-100 rounded-full blur-3xl opacity-50"></div>
              <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-sky-200 rounded-full blur-3xl opacity-30"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://picsum.photos/seed/dental-clinic/800/1000" 
                  alt="Moderná zubná klinika" 
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center text-sky-600">
                      <Clock size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-sky-600 uppercase tracking-wider">Otváracie hodiny</p>
                      <p className="text-sm font-semibold text-slate-800">Pon - Pia: 08:00 - 18:00</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">Komplexná starostlivosť</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Ponúkame širokú škálu stomatologických služieb prispôsobených vašim individuálnym potrebám s využitím najnovších poznatkov.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {SERVICES.map((service, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ y: -10 }}
                  className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-slate-100"
                >
                  <div className="w-14 h-14 bg-sky-50 rounded-2xl flex items-center justify-center text-sky-600 mb-6">
                    <service.icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">
                    {service.description}
                  </p>
                  <button className="mt-6 text-sky-600 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                    Viac informácií <ChevronRight size={16} />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24">
          <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src="https://picsum.photos/seed/dentist1/400/500" 
                  alt="Náš tím" 
                  className="rounded-3xl shadow-lg"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://picsum.photos/seed/dentist2/400/500" 
                  alt="Moderné vybavenie" 
                  className="rounded-3xl shadow-lg mt-8"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">Prečo si vybrať Dental Smile?</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Naša klinika na Bajkalskej ulici v Ružinove je navrhnutá tak, aby poskytovala relaxačné prostredie bez stresu. Veríme, že návšteva zubára by mala byť pozitívnym zážitkom.
              </p>
              
              <div className="space-y-6">
                {[
                  "Najmodernejšie diagnostické vybavenie",
                  "Vysoko kvalifikovaný a empatický tím",
                  "Individuálny prístup ku každému pacientovi",
                  "Výborná lokalita s jednoduchým parkovaním",
                  "Možnosti bezbolestného ošetrenia"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                      <ShieldCheck size={14} />
                    </div>
                    <span className="font-medium text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
              
              <button className="mt-10 bg-slate-900 text-white px-8 py-4 rounded-full font-semibold hover:bg-slate-800 transition-all">
                Spoznajte našich lekárov
              </button>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-sky-600 text-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold mb-4">Príbehy našich pacientov</h2>
              <p className="text-sky-100 max-w-2xl mx-auto">
                Neberte nás len za slovo. Tu je to, čo o svojej skúsenosti v Dental Smile hovoria naši pacienti.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20">
                  <div className="flex text-amber-300 mb-4">
                    {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-lg italic mb-6 leading-relaxed">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center font-bold">
                      {t.name[0]}
                    </div>
                    <span className="font-bold">{t.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-8">Kontaktujte nás</h2>
                <p className="text-slate-600 mb-12 text-lg">
                  Máte otázky alebo si chcete dohodnúť termín? Kontaktujte nás prostredníctvom ktoréhokoľvek z nižšie uvedených kanálov.
                </p>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center text-sky-600 shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1 text-lg">Naša adresa</h4>
                      <p className="text-slate-600">Bajkalská ulica, Ružinov<br />Bratislava, Slovensko</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center text-sky-600 shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1 text-lg">Telefónne číslo</h4>
                      <p className="text-slate-600">123 456 789</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center text-sky-600 shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1 text-lg">E-mailová adresa</h4>
                      <p className="text-slate-600">test@gmail.com</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Pošlite nám správu</h3>
                <form className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1">Meno</label>
                      <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition-all" placeholder="Vaše meno" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1">E-mail</label>
                      <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition-all" placeholder="Váš e-mail" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Služba</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition-all appearance-none bg-white">
                      <option>Všeobecná prehliadka</option>
                      <option>Bielenie zubov</option>
                      <option>Zubné implantáty</option>
                      <option>Iné</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Správa</label>
                    <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition-all" placeholder="Ako vám môžeme pomôcť?"></textarea>
                  </div>
                  <button className="w-full bg-sky-600 text-white py-4 rounded-xl font-bold hover:bg-sky-700 transition-all shadow-lg shadow-sky-100">
                    Odoslať správu
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 lg:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-sky-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">D</div>
                <span className="text-2xl font-serif font-bold tracking-tight">Dental <span className="text-sky-600">Smile</span></span>
              </div>
              <p className="text-slate-400 leading-relaxed mb-6">
                Poskytujeme výnimočnú zubnú starostlivosť s osobným prístupom. Vaše zdravie a pohodlie sú našimi prioritami.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-sky-600 transition-all"><Facebook size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-sky-600 transition-all"><Instagram size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-sky-600 transition-all"><Linkedin size={18} /></a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Rýchle odkazy</h4>
              <ul className="space-y-4 text-slate-400">
                <li><a href="#home" className="hover:text-white transition-colors">Domov</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Služby</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">O nás</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Kontakt</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Naše služby</h4>
              <ul className="space-y-4 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Preventívna starostlivosť</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Bielenie zubov</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Zubné implantáty</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Ortodoncia</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Newsletter</h4>
              <p className="text-slate-400 mb-6">Prihláste sa na odber noviniek a tipov pre váš úsmev.</p>
              <div className="flex gap-2">
                <input type="email" placeholder="Váš e-mail" className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 outline-none focus:border-sky-600 w-full" />
                <button className="bg-sky-600 p-2 rounded-xl hover:bg-sky-700 transition-all"><ChevronRight /></button>
              </div>
            </div>
          </div>
          
          <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
            <p>© 2026 Zubná klinika Dental Smile. Všetky práva vyhradené.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Ochrana osobných údajov</a>
              <a href="#" className="hover:text-white transition-colors">Zmluvné podmienky</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
