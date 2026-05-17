/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { 
  MessageCircle, 
  Globe, 
  MapPin, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Leaf,
  Layers,
  Coins,
  Cpu
} from "lucide-react";
import { useEffect, useState, useRef } from "react";

const LinkCard3D = ({ title, subtitle, image, link, delay, sideObject }: any) => {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className="group relative block w-full mb-32 perspective-1000"
    >
      <div className="relative h-[250px] md:h-[350px] w-full rounded-[30px] bg-graphite border border-white/5 shadow-2xl preserve-3d group-hover:border-copper/40 transition-colors duration-700">
        
        {/* Minimalist Image Plate */}
        <div className="absolute inset-0 rounded-[30px] overflow-hidden">
          <motion.img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover opacity-30 group-hover:opacity-60 transition-all duration-1000 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-matte via-transparent to-transparent opacity-60" />
        </div>

        {/* The Giant "Out of Frame" 3D Object - This is the HERO now */}
        <motion.div 
          className="absolute -top-20 -right-10 w-56 h-56 md:w-80 md:h-80 pointer-events-none"
          style={{ transform: "translateZ(100px)" }}
          animate={{ 
            y: [0, -15, 0],
            rotateZ: [2, 5, 2],
          }}
          transition={{ 
            duration: 7, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        >
          <div className="relative w-full h-full perspective-1000">
            <img 
              src={sideObject} 
              className="w-full h-full object-cover rounded-3xl border-4 border-copper/10 shadow-[0_40px_80px_rgba(0,0,0,0.8)] transition-transform duration-500 group-hover:scale-110"
              alt="3D Focus"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -inset-4 bg-copper/20 blur-3xl opacity-0 group-hover:opacity-40 transition-opacity rounded-full scale-110" />
          </div>
        </motion.div>

        {/* Action Button - Floating within card */}
        <div className="absolute bottom-8 left-8 flex items-center space-x-3 bg-matte/90 border border-white/10 px-6 py-3 rounded-full group-hover:bg-copper group-hover:border-transparent transition-all shadow-xl group-hover:px-8">
          <span className="text-[10px] uppercase tracking-[0.3em] font-black text-offwhite">Ver Detalhes</span>
          <ArrowRight size={14} className="text-copper group-hover:text-white" />
        </div>
      </div>

      {/* TEXT BELOW CARD - As requested "tire o texto de cima do cardes" */}
      <div className="mt-8 px-2">
        <h3 className="text-3xl md:text-4xl font-serif font-black text-offwhite mb-2 uppercase tracking-tighter group-hover:text-copper transition-colors">
          {title}
        </h3>
        <p className="text-[11px] md:text-sm text-cement/40 font-medium tracking-[0.2em] uppercase group-hover:text-cement/80 transition-colors">
          {subtitle}
        </p>
      </div>
    </motion.a>
  );
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const whatsappLink = "https://wa.me/553192020603";
  const mapsLink = "https://www.google.com/maps/search/?api=1&query=Rua+Serra+Verde+39205-000+Três+Marias+MG";

  const cards = [    {
      title: "Orçamento",
      subtitle: "Descubra quanto sua obra pode economizar.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200",
      sideObject: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800", // Luxurious house corner
      link: whatsappLink,
      delay: 0.05
    },
    {
      title: "Projetos",
      subtitle: "Veja obras reais e sofisticadas.",
      image: "https://images.unsplash.com/photo-1600607687940-4ad2364581a0?q=80&w=1200",
      sideObject: "https://images.unsplash.com/photo-1628744448839-4467000e3953?q=80&w=800", // Finished wall
      link: whatsappLink,
      delay: 0.1
    },
    {
      title: "Site Oficial",
      subtitle: "Conheça todos os detalhes da TERRABRICKS.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200",
      sideObject: "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=800", // Modern sculpture/object
      link: "https://terrabricks.com.br",
      delay: 0.15
    },
    {
      title: "Como Funciona",
      subtitle: "Sistema estrutural inteligente.",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1200",
      sideObject: "https://images.unsplash.com/photo-1541888941295-1e87bb24bc39?q=80&w=800", // Brick focus
      link: whatsappLink,
      delay: 0.2
    },
    {
      title: "Benefícios",
      subtitle: "Muito além da construção tradicional.",
      image: "https://images.unsplash.com/photo-1490197413361-57350d2e7d5d?q=80&w=1200",
      sideObject: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800", // Sustainability Icon
      link: whatsappLink,
      delay: 0.25
    },
    {
      title: "Onde Estamos",
      subtitle: "Conheça nossa estrutura e logística.",
      image: "https://images.unsplash.com/photo-1516937622178-7455838204b7?q=80&w=1200",
      sideObject: "https://images.unsplash.com/photo-1506485334402-45734d3d173c?q=80&w=800", // Map/Structure pin
      link: mapsLink,
      delay: 0.3
    },
    {
      title: "Especialista",
      subtitle: "Atendimento rápido e personalizado.",
      image: "https://images.unsplash.com/photo-1503387762-592dea58ef23?q=80&w=1200",
      sideObject: "https://images.unsplash.com/photo-1600566753190-17f0bab2a6c4?q=80&w=800", // Blueprint
      link: whatsappLink,
      delay: 0.35
    }
  ];

  return (
    <div className="relative min-h-screen selection:bg-copper selection:text-white bg-matte overflow-x-hidden">
      {/* Cinematic Background */}
      <div className="fixed inset-0 concrete-texture pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(184,115,51,0.15),transparent_70%)] pointer-events-none" />
      <div className="fixed top-1/4 -right-1/4 w-[600px] h-[600px] bg-copper/5 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="fixed bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-copper/5 rounded-full blur-[120px] animate-pulse-glow" />

      {/* Floating Particles Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-copper rounded-full"
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%",
              opacity: Math.random()
            }}
            animate={{ 
              y: [0, -100, 0],
              opacity: [0, 1, 0]
            }}
            transition={{ 
              duration: 5 + Math.random() * 10, 
              repeat: Infinity,
              delay: Math.random() * 5
            }}
          />
        ))}
      </div>

      <main className="relative z-10 max-w-2xl mx-auto px-6 py-20">
        
        <header className="mb-48 text-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="relative inline-block mb-12"
          >
            {/* The 3D Giant Brick behind the logo - Central Masterpiece */}
            <motion.div 
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] pointer-events-none"
              style={{ transformStyle: "preserve-3d" }}
              animate={{ rotateY: 360, rotateX: 10 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            >
              <img 
                src="https://images.unsplash.com/photo-1541888941295-1e87bb24bc39?q=80&w=1200" 
                className="w-full h-full object-contain opacity-50 drop-shadow-[0_0_100px_rgba(184,115,51,0.4)]"
                alt="Realistic 3D Brick"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-[2px] h-32 bg-gradient-to-b from-transparent via-copper to-transparent mb-12" />
              <h1 className="text-6xl md:text-9xl font-serif font-black tracking-[0.3em] text-offwhite uppercase mb-6 drop-shadow-[0_20px_50px_rgba(0,0,0,1)]">
                Terrabricks
              </h1>
              <motion.div 
                className="flex items-center space-x-6 text-copper-bright"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                <div className="w-12 h-[2px] bg-copper" />
                <span className="text-[12px] uppercase tracking-[0.8em] font-black">Industrial Luxury</span>
                <div className="w-12 h-[2px] bg-copper" />
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <h2 className="text-2xl md:text-3xl font-serif text-cement/80 mb-4 max-w-lg mx-auto leading-tight italic">
              "Construção inteligente <br /> começa aqui."
            </h2>
            <p className="text-copper-bright/60 text-xs uppercase tracking-widest font-medium">
              Economia, resistência e sustentabilidade
            </p>
          </motion.div>
        </header>

        {/* Link Cards Container */}
        <div className="space-y-4">
          {cards.map((card, idx) => (
            <LinkCard3D key={idx} {...card} />
          ))}
        </div>

        {/* Cinematic Footer */}
        <footer className="mt-40 pb-20 text-center border-t border-white/5 pt-20">
          <motion.div 
            className="flex justify-center space-x-12 mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {[Globe, MessageCircle, MapPin].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ scale: 1.2, color: "#b87333" }}
                className="text-white/20 transition-colors"
              >
                <Icon size={24} />
              </motion.a>
            ))}
          </motion.div>

          <h4 className="text-lg font-serif font-bold tracking-[0.4em] text-copper uppercase mb-4">
            Terrabricks
          </h4>
          <p className="text-white/30 text-[10px] uppercase tracking-[0.2em] max-w-xs mx-auto leading-relaxed">
            A revolução do tijolo ecológico <br />
            Produzindo o futuro da arquitetura brasileira.
          </p>
          
          <div className="mt-12 text-[9px] text-white/10 uppercase tracking-widest">
            © {new Date().getFullYear()} Cinematic Series • Premium Edition
          </div>
        </footer>
      </main>

      {/* Floating CTA */}
      <AnimatePresence>
        {scrolled && (
          <motion.a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="fixed bottom-10 right-6 z-50 copper-gradient text-white px-8 py-4 rounded-full shadow-2xl shadow-copper/20 flex items-center space-x-3 font-black text-[10px] uppercase tracking-[0.2em] border border-white/20"
          >
            <Zap size={16} fill="white" />
            <span>Orçamento Imediato</span>
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
}
