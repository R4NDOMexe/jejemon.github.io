import { useEffect, useRef, useState } from 'react';
import { 
  MessageSquare, 
  Smartphone, 
  MapPin, 
  History, 
  Zap, 
  Sparkles,
  TrendingUp,
  MessageCircle,
  Send
} from 'lucide-react';

function App() {
  const [scrollY, setScrollY] = useState(0);
  const revealRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      revealRefs.current.forEach((ref) => {
        if (ref) {
          const rect = ref.getBoundingClientRect();
          const isVisible = rect.top < window.innerHeight - 100;
          if (isVisible) {
            ref.classList.add('active');
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToRefs = (el: HTMLDivElement | null, index: number) => {
    if (el) revealRefs.current[index] = el;
  };

  // Jejenese examples
  const jejeneseExamples = [
    { normal: "Hello", jeje: "h3LL0w" },
    { normal: "Kamusta", jeje: "mUzTahH" },
    { normal: "Salamat", jeje: "sLmt" },
    { normal: "Mahal kita", jeje: "mHl kItAh" },
    { normal: "Pogi", jeje: "p0Gi" },
    { normal: "Ganda", jeje: "gNdA" },
  ];

  // Letter to number substitutions
  const substitutions = [
    { letter: "A", number: "4" },
    { letter: "E", number: "3" },
    { letter: "I", number: "1" },
    { letter: "O", number: "0" },
    { letter: "S", number: "5" },
    { letter: "G", number: "6" },
    { letter: "T", number: "7" },
    { letter: "B", number: "8" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-cyan-900 overflow-x-hidden">
      {/* Animated Background Stars */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(/images/343687100_965108737844491_7190491174738222143_n.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transform: `translateY(${scrollY * 0.5}px)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/50 to-purple-900" />
        
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <div className="float-animation mb-8">
            <Sparkles className="w-16 h-16 mx-auto text-yellow-400 mb-4" />
          </div>
          
          <h1 
            className="text-6xl md:text-8xl font-black mb-6 glitch"
            data-text="JEJEMON"
            style={{
              background: 'linear-gradient(45deg, #ff00ff, #00ffff, #ffff00, #ff00ff)',
              backgroundSize: '400% 400%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'gradientShift 3s ease infinite',
            }}
          >
            JEJEMON
          </h1>
          
          <p className="text-2xl md:text-4xl text-white font-bold mb-4 jeje-text">
            jH3 j3j3m0N pH3n0m3n0N
          </p>
          
          <p className="text-lg md:text-xl text-cyan-300 mb-8">
            Isang Infographic Tungkol sa Iconic na Subkultura ng Pilipinas
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white/10 backdrop-blur-md rounded-full px-6 py-3 border border-white/20">
              <span className="text-pink-400 font-bold">📱 SMS Era</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-full px-6 py-3 border border-white/20">
              <span className="text-cyan-400 font-bold">🎨 Creative Text</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-full px-6 py-3 border border-white/20">
              <span className="text-yellow-400 font-bold">✨ 2000s Culture</span>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Pinagmulan Section */}
      <section className="py-20 px-4">
        <div 
          ref={(el) => addToRefs(el, 0)}
          className="reveal max-w-6xl mx-auto"
        >
          <div className="bg-gradient-to-r from-pink-600/20 to-purple-600/20 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/10">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-pink-500 rounded-2xl flex items-center justify-center pulse-glow">
                <History className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white">
                📱 Pinagmulan
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="bg-yellow-400/20 rounded-2xl p-6 mb-6 border-l-4 border-yellow-400">
                  <p className="text-yellow-300 font-bold text-xl mb-2">Early 2000s</p>
                  <p className="text-white/90 text-lg leading-relaxed">
                    Nagsimula ang jejemon sa pag-usbong ng <span className="text-cyan-400 font-bold">Short Messaging Service (SMS)</span> o texting, 
                    kung saan nililimitahan sa <span className="text-pink-400 font-bold">160 characters</span> ang bawat mensahe sa mga lumang telepono tulad ng <span className="text-green-400 font-bold">Nokia 5110</span>.
                  </p>
                </div>
                
                <p className="text-white/80 text-lg leading-relaxed">
                  Upang makatipid sa character o maging malikhain, nagkaroon ng <span className="text-yellow-400 font-bold">"text speak"</span> na kalaunan ay naging istilo ng pananalita.
                </p>
              </div>
              
              <div className="relative">
                <img 
                  src="/images/353587203_982421699768876_6729412232908940784_n.jpg" 
                  alt="Nokia SMS"
                  className="rounded-2xl shadow-2xl w-full transform rotate-3 hover:rotate-0 transition-transform duration-500"
                />
                <div className="absolute -bottom-4 -right-4 bg-purple-600 rounded-xl p-4 shadow-xl">
                  <p className="text-white font-bold text-sm">Nokia Era</p>
                  <p className="text-cyan-300 text-xs">160 chars limit</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Saan Nanggaling Section */}
      <section className="py-20 px-4">
        <div 
          ref={(el) => addToRefs(el, 1)}
          className="reveal max-w-6xl mx-auto"
        >
          <div className="bg-gradient-to-r from-cyan-600/20 to-blue-600/20 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/10">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-cyan-500 rounded-2xl flex items-center justify-center pulse-glow">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white">
                🤔 Saan Nanggaling?
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                  <h3 className="text-2xl font-bold text-pink-400 mb-3">Ang Kahulugan ng "Jejemon"</h3>
                  <p className="text-white/90 text-lg leading-relaxed">
                    Ang salitang <span className="text-yellow-400 font-bold text-2xl">"Jejemon"</span> ay nagmula sa pagsasama ng:
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-pink-500/20 rounded-xl p-6 text-center border-2 border-pink-500/50">
                    <p className="text-4xl mb-2">😂</p>
                    <p className="text-pink-400 font-black text-2xl">"jeje"</p>
                    <p className="text-white/70 text-sm mt-2">mula sa "jejeje" na hango sa Kastilang pagtawa na jajaja o hehehe</p>
                  </div>
                  <div className="bg-yellow-500/20 rounded-xl p-6 text-center border-2 border-yellow-500/50">
                    <p className="text-4xl mb-2">👾</p>
                    <p className="text-yellow-400 font-black text-2xl">"-mon"</p>
                    <p className="text-white/70 text-sm mt-2">mula sa Japanese anime na Pokémon, na nangangahulugang "monster"</p>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl p-6 border border-white/20">
                  <p className="text-white text-lg">
                    <span className="text-cyan-400 font-bold">Sumikat ito noong 2010</span> bilang isang subkultura sa Pilipinas na gumagamit ng pinaigting na <span className="text-yellow-400 font-bold">"Jejenese"</span> (paghahalo ng numero, simbolo, at maling baybay) sa SMS at social media.
                  </p>
                </div>
              </div>
              
              <div className="relative">
                <img 
                  src="/images/575747562_811352901522721_7077996798146008206_n.jpg" 
                  alt="Jejemon Group"
                  className="rounded-2xl shadow-2xl w-full transform -rotate-2 hover:rotate-0 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-black/70 rounded-lg px-4 py-2">
                  <p className="text-green-400 font-bold">2010 Peak Era</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Jejenese/Jejebet Section */}
      <section className="py-20 px-4">
        <div 
          ref={(el) => addToRefs(el, 2)}
          className="reveal max-w-6xl mx-auto"
        >
          <div className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/10">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-yellow-500 rounded-2xl flex items-center justify-center pulse-glow">
                <MessageSquare className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white">
                💬 Jejenese / Jejebet
              </h2>
            </div>
            
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Ito ang tawag sa wika o paraan ng pagsusulat ng mga jejemon, na madalas gumagamit ng:
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                <h3 className="text-2xl font-bold text-cyan-400 mb-4">🔤 Mixed Case</h3>
                <p className="text-white/80 mb-4">Halo-halong malaki at maliit na titik:</p>
                <div className="bg-black/30 rounded-xl p-4">
                  <p className="text-2xl text-pink-400 font-bold text-center jeje-text">
                    "jHaPpy nAmhAn aQ"
                  </p>
                </div>
              </div>
              
              <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                <h3 className="text-2xl font-bold text-pink-400 mb-4">🔢 Leet Speak</h3>
                <p className="text-white/80 mb-4">Pagpapalit ng titik sa numero:</p>
                <div className="bg-black/30 rounded-xl p-4">
                  <p className="text-2xl text-cyan-400 font-bold text-center jeje-text">
                    "h3LL0w p0H"
                  </p>
                </div>
              </div>
            </div>
            
            {/* Letter Substitutions */}
            <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-2xl p-6 mb-8">
              <h3 className="text-xl font-bold text-white mb-4 text-center">Jejenese Alphabet</h3>
              <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
                {substitutions.map((sub, i) => (
                  <div key={i} className="bg-white/10 rounded-lg p-3 text-center hover:bg-white/20 transition-colors">
                    <p className="text-2xl font-black text-white">{sub.letter}</p>
                    <p className="text-lg text-cyan-400 font-bold">→</p>
                    <p className="text-2xl font-black text-pink-400">{sub.number}</p>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Examples */}
            <div className="bg-black/30 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-yellow-400 mb-4">📚 Mga Halimbawa</h3>
              <div className="grid md:grid-cols-3 gap-4">
                {jejeneseExamples.map((example, i) => (
                  <div key={i} className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <p className="text-white/60 text-sm mb-1">Normal:</p>
                    <p className="text-white font-bold mb-2">{example.normal}</p>
                    <p className="text-cyan-400/60 text-sm mb-1">Jejenese:</p>
                    <p className="text-pink-400 font-bold jeje-text text-lg">{example.jeje}</p>
                  </div>
                ))}
              </div>
            </div>
            
            {/* SMS Images */}
            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <img 
                src="/images/648838716_1852534198779039_31898546988293864_n.jpg" 
                alt="Jejemon SMS 1"
                className="rounded-2xl shadow-xl w-full hover:scale-105 transition-transform"
              />
              <img 
                src="/images/645126816_888783350635899_1717559360906672225_n.jpg" 
                alt="Jejemon SMS 2"
                className="rounded-2xl shadow-xl w-full hover:scale-105 transition-transform"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Lugar na Pinagmulan Section */}
      <section className="py-20 px-4">
        <div 
          ref={(el) => addToRefs(el, 3)}
          className="reveal max-w-6xl mx-auto"
        >
          <div className="bg-gradient-to-r from-green-600/20 to-teal-600/20 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/10">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center pulse-glow">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white">
                📍 Lugar na Pinagmulan
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="relative order-2 md:order-1">
                <img 
                  src="/images/648538315_1434381092034610_6749736155411989381_n.jpg" 
                  alt="Jejemon Style"
                  className="rounded-2xl shadow-2xl w-full transform rotate-2 hover:rotate-0 transition-transform duration-500"
                />
                <div className="absolute -bottom-4 -left-4 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl p-4 shadow-xl">
                  <p className="text-white font-bold">Metro Manila</p>
                  <p className="text-yellow-300 text-sm">Birthplace of Jejemon</p>
                </div>
              </div>
              
              <div className="space-y-6 order-1 md:order-2">
                <div className="bg-white/5 rounded-2xl p-6 border-l-4 border-green-400">
                  <h3 className="text-2xl font-bold text-green-400 mb-3">🌆 Luzon, Metro Manila</h3>
                  <p className="text-white/90 text-lg leading-relaxed">
                    Ang pinagmulan ng Jejemon ay sa <span className="text-yellow-400 font-bold">Luzon</span>, partikular sa <span className="text-cyan-400 font-bold">Metro Manila</span> at kalapit na urban areas kung saan mataas ang paggamit ng cellphones, SMS, at social media noong huling bahagi ng dekada 2000.
                  </p>
                </div>
                
                <div className="bg-white/5 rounded-2xl p-6 border-l-4 border-pink-400">
                  <h3 className="text-2xl font-bold text-pink-400 mb-3">👥 Kabataan at Teknolohiya</h3>
                  <p className="text-white/90 text-lg leading-relaxed">
                    Dahil sa malaking bilang ng kabataan sa mga lungsod na ito at sa mabilis na paglaganap ng teknolohiya, dito unang lumitaw at sumikat ang Jejemon bago kumalat sa iba pang bahagi ng Pilipinas.
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full font-bold border border-green-500/50">
                    📱 Cellphones
                  </span>
                  <span className="bg-cyan-500/20 text-cyan-400 px-4 py-2 rounded-full font-bold border border-cyan-500/50">
                    💬 SMS
                  </span>
                  <span className="bg-pink-500/20 text-pink-400 px-4 py-2 rounded-full font-bold border border-pink-500/50">
                    🌐 Social Media
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How Did It Develop Section */}
      <section className="py-20 px-4">
        <div 
          ref={(el) => addToRefs(el, 4)}
          className="reveal max-w-6xl mx-auto"
        >
          <div className="bg-gradient-to-r from-purple-600/20 to-indigo-600/20 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/10">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center pulse-glow">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white">
                📈 Paano Ito Umusbong?
              </h2>
            </div>
            
            <div className="relative">
              {/* Timeline */}
              <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-pink-500 via-cyan-500 to-yellow-500 hidden md:block" />
              
              <div className="space-y-8">
                <div className="relative md:pl-20">
                  <div className="hidden md:flex absolute left-4 w-9 h-9 bg-pink-500 rounded-full items-center justify-center border-4 border-purple-900">
                    <span className="text-white font-bold text-sm">1</span>
                  </div>
                  <div className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-pink-500/50 transition-colors">
                    <h3 className="text-xl font-bold text-pink-400 mb-2">🕐 Late 2000s - Early 2010</h3>
                    <p className="text-white/90 leading-relaxed">
                      Ang subkulturang Jejemon at ang kaugnay nitong wika na tinatawag na <span className="text-yellow-400 font-bold">"Jejenese"</span> ay umusbong sa Pilipinas noong huling bahagi ng dekada 2000 hanggang unang bahagi ng 2010.
                    </p>
                  </div>
                </div>
                
                <div className="relative md:pl-20">
                  <div className="hidden md:flex absolute left-4 w-9 h-9 bg-cyan-500 rounded-full items-center justify-center border-4 border-purple-900">
                    <span className="text-white font-bold text-sm">2</span>
                  </div>
                  <div className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-cyan-500/50 transition-colors">
                    <h3 className="text-xl font-bold text-cyan-400 mb-2">🎨 Creative Expression</h3>
                    <p className="text-white/90 leading-relaxed">
                      Ito ay naging isang anyo ng <span className="text-pink-400 font-bold">malikhain, impormal, at minsan ay mapanghamong</span> paraan ng pagpapahayag ng mga kabataan sa digital na komunikasyon.
                    </p>
                  </div>
                </div>
                
                <div className="relative md:pl-20">
                  <div className="hidden md:flex absolute left-4 w-9 h-9 bg-yellow-500 rounded-full items-center justify-center border-4 border-purple-900">
                    <span className="text-white font-bold text-sm">3</span>
                  </div>
                  <div className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-yellow-500/50 transition-colors">
                    <h3 className="text-xl font-bold text-yellow-400 mb-2">📱 SMS Limitations</h3>
                    <p className="text-white/90 leading-relaxed">
                      Lumitaw ito pangunahing dahil sa mga <span className="text-cyan-400 font-bold">limitasyon ng text messaging (SMS)</span> at sa kagustuhan ng mga kabataan na magkaroon ng <span className="text-pink-400 font-bold">natatanging pagkakakilanlan</span> sa internet o online.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Peak Popularity */}
            <div className="mt-8 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-2xl p-8 text-center border-2 border-yellow-500/50">
              <p className="text-6xl mb-4">🔥</p>
              <h3 className="text-3xl font-black text-yellow-400 mb-2">Peak Popularity: 2010</h3>
              <p className="text-white/80 text-lg">Umabot sa kasikatan noong 2010 bilang isang nationwide phenomenon</p>
            </div>
            
            {/* Images */}
            <div className="grid md:grid-cols-3 gap-4 mt-8">
              <img 
                src="/images/649342049_1221329476861682_2224191746970636930_n.jpg" 
                alt="Jejemon Text"
                className="rounded-xl shadow-lg w-full hover:scale-105 transition-transform"
              />
              <img 
                src="/images/629873895_1924332821789737_624263419992109299_n.jpg" 
                alt="Jejemon Note"
                className="rounded-xl shadow-lg w-full hover:scale-105 transition-transform"
              />
              <img 
                src="/images/650044851_26030554349947132_3069001980553113078_n.jpg" 
                alt="Jejemon Message"
                className="rounded-xl shadow-lg w-full hover:scale-105 transition-transform"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Modern Day Impact Section */}
      <section className="py-20 px-4">
        <div 
          ref={(el) => addToRefs(el, 5)}
          className="reveal max-w-6xl mx-auto"
        >
          <div className="bg-gradient-to-r from-red-600/20 to-pink-600/20 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/10">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-red-500 rounded-2xl flex items-center justify-center pulse-glow">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white">
                ⚡ Epekto sa Modernong Panahon
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-green-500/10 rounded-2xl p-6 border-l-4 border-green-400">
                  <h3 className="text-xl font-bold text-green-400 mb-3 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Positibong Epekto
                  </h3>
                  <ul className="space-y-3 text-white/90">
                    <li className="flex items-start gap-3">
                      <span className="text-green-400 mt-1">✓</span>
                      <span>Nagdudulot ng pagbabago sa paraan ng pagsulat at pakikipagkomunikasyon ng mga kabataan</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-green-400 mt-1">✓</span>
                      <span>Mas nagiging <span className="text-yellow-400 font-bold">impormal at malikhain</span> ang paggamit ng wika</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-green-400 mt-1">✓</span>
                      <span>Nagkakaroon ng bagong estilo ng pagbabaybay at paggamit ng simbolo at numero</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-orange-500/10 rounded-2xl p-6 border-l-4 border-orange-400">
                  <h3 className="text-xl font-bold text-orange-400 mb-3 flex items-center gap-2">
                    <MessageCircle className="w-5 h-5" />
                    Negatibong Epekto
                  </h3>
                  <ul className="space-y-3 text-white/90">
                    <li className="flex items-start gap-3">
                      <span className="text-orange-400 mt-1">!</span>
                      <span>Maaaring makaapekto sa <span className="text-pink-400 font-bold">wastong paggamit ng pormal na wika</span></span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-orange-400 mt-1">!</span>
                      <span>Lalo na sa <span className="text-cyan-400 font-bold">akademikong pagsulat</span> kung hindi ito makokontrol</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                  <h3 className="text-xl font-bold text-cyan-400 mb-4">📱 Social Media Impact</h3>
                  <p className="text-white/90 leading-relaxed mb-4">
                    Ang Jejemon ay nakakaapekto sa modernong panahon dahil nagdudulot ito ng pagbabago sa paraan ng pagsulat at pakikipagkomunikasyon ng mga kabataan, kung saan mas nagiging impormal at malikhain ang paggamit ng wika lalo na sa <span className="text-pink-400 font-bold">social media</span> at <span className="text-cyan-400 font-bold">text messaging</span>.
                  </p>
                </div>
                
                <img 
                  src="/images/b0ddacbb-f88a-4e82-a7cd-2486cb353cda.jpg" 
                  alt="Modern Jejemon"
                  className="rounded-2xl shadow-xl w-full hover:scale-105 transition-transform"
                />
                
                <img 
                  src="/images/1029eb0c-84df-4ad3-8e81-6a98a7b925bc.jpg" 
                  alt="Jejemon Message Modern"
                  className="rounded-2xl shadow-xl w-full hover:scale-105 transition-transform"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fun Facts / Trivia Section */}
      <section className="py-20 px-4">
        <div 
          ref={(el) => addToRefs(el, 6)}
          className="reveal max-w-6xl mx-auto"
        >
          <div className="bg-gradient-to-r from-indigo-600/20 to-violet-600/20 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/10">
            <div className="text-center mb-10">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                🎉 Jejemon Trivia
              </h2>
              <p className="text-xl text-white/70">Mga kawili-wiling impormasyon tungkol sa Jejemon</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="jeje-card bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-2xl p-6 border border-white/20">
                <div className="text-5xl mb-4">👕</div>
                <h3 className="text-xl font-bold text-pink-400 mb-2">Fashion Style</h3>
                <p className="text-white/80">
                  Ang mga Jejemon ay kilala sa kanilang oversized shirts, colorful caps, at baggy pants.
                </p>
              </div>
              
              <div className="jeje-card bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl p-6 border border-white/20">
                <div className="text-5xl mb-4">✌️</div>
                <h3 className="text-xl font-bold text-cyan-400 mb-2">Signature Pose</h3>
                <p className="text-white/80">
                  Ang "peace sign" at pouty lips ang iconic pose ng mga Jejemon sa pictures.
                </p>
              </div>
              
              <div className="jeje-card bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-2xl p-6 border border-white/20">
                <div className="text-5xl mb-4">🎵</div>
                <h3 className="text-xl font-bold text-yellow-400 mb-2">Music Connection</h3>
                <p className="text-white/80">
                  Maraming Jejemon ang fans ng rap at hip-hop music, lalo na ang mga OPM rap artists.
                </p>
              </div>
              
              <div className="jeje-card bg-gradient-to-br from-green-500/20 to-teal-500/20 rounded-2xl p-6 border border-white/20">
                <div className="text-5xl mb-4">💇</div>
                <h3 className="text-xl font-bold text-green-400 mb-2">Hairstyle</h3>
                <p className="text-white/80">
                  Ang "emo" hairstyle na may side-swept bangs ay popular sa mga Jejemon.
                </p>
              </div>
              
              <div className="jeje-card bg-gradient-to-br from-red-500/20 to-pink-500/20 rounded-2xl p-6 border border-white/20">
                <div className="text-5xl mb-4">📺</div>
                <h3 className="text-xl font-bold text-red-400 mb-2">Pop Culture</h3>
                <p className="text-white/80">
                  Naging mainstream ang Jejemon at napag-usapan sa TV, radio, at social media.
                </p>
              </div>
              
              <div className="jeje-card bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-2xl p-6 border border-white/20">
                <div className="text-5xl mb-4">🌟</div>
                <h3 className="text-xl font-bold text-purple-400 mb-2">Legacy</h3>
                <p className="text-white/80">
                  Hanggang ngayon, ang Jejemon ay bahagi na ng Philippine internet culture at history.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Jejemon Translator */}
      <section className="py-20 px-4">
        <div 
          ref={(el) => addToRefs(el, 7)}
          className="reveal max-w-4xl mx-auto"
        >
          <div className="bg-gradient-to-r from-fuchsia-600/20 to-pink-600/20 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/10">
            <div className="text-center mb-8">
              <Send className="w-12 h-12 mx-auto text-pink-400 mb-4" />
              <h2 className="text-4xl font-black text-white mb-2">
                🔄 Jejemon Translator
              </h2>
              <p className="text-white/70">Subukan ang Jejenese!</p>
            </div>
            
            <JejemonTranslator />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-black/30">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center gap-4 mb-6">
            <Smartphone className="w-8 h-8 text-pink-400" />
            <MessageSquare className="w-8 h-8 text-cyan-400" />
            <Sparkles className="w-8 h-8 text-yellow-400" />
          </div>
          
          <h3 className="text-3xl font-black text-white mb-4 jeje-text">
            jEjejE... tH4nK y0U f0R r3Ad1nG!
          </h3>
          
          <p className="text-white/60 mb-6">
            Isang infographic tungkol sa iconic na subkultura ng Pilipinas
          </p>
          
          <div className="flex justify-center gap-4 text-sm text-white/40">
            <span>© 2025 Jejemon Infographic</span>
            <span>•</span>
            <span>Made with 💜</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Jejemon Translator Component
function JejemonTranslator() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  const toJejemon = (text: string) => {
    return text
      .replace(/a/gi, (match) => match === 'A' ? '4' : '4')
      .replace(/e/gi, (match) => match === 'E' ? '3' : '3')
      .replace(/i/gi, (match) => match === 'I' ? '1' : '1')
      .replace(/o/gi, (match) => match === 'O' ? '0' : '0')
      .replace(/s/gi, (match) => match === 'S' ? '5' : '5')
      .replace(/g/gi, (match) => match === 'G' ? '6' : '6')
      .replace(/t/gi, (match) => match === 'T' ? '7' : '7')
      .replace(/b/gi, (match) => match === 'B' ? '8' : '8')
      .split('')
      .map((char, i) => i % 2 === 0 ? char.toLowerCase() : char.toUpperCase())
      .join('');
  };

  const handleTranslate = () => {
    setOutput(toJejemon(input));
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-white/70 mb-2">Normal Text:</label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Mag-type ng mensahe..."
          className="w-full bg-white/10 border border-white/20 rounded-xl p-4 text-white placeholder-white/40 focus:outline-none focus:border-pink-500 transition-colors"
          rows={3}
        />
      </div>
      
      <button
        onClick={handleTranslate}
        className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold py-4 rounded-xl hover:from-pink-600 hover:to-purple-600 transition-all transform hover:scale-105"
      >
        🔄 i-Translate sa Jejenese
      </button>
      
      {output && (
        <div className="bg-black/30 rounded-xl p-4">
          <label className="block text-cyan-400 mb-2">Jejenese:</label>
          <p className="text-2xl text-pink-400 font-bold jeje-text break-all">{output}</p>
        </div>
      )}
    </div>
  );
}

export default App;
