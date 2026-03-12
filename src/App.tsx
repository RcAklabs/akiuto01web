import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Zap, Rocket, Code, GraduationCap, ChevronRight, Github, Instagram, Twitter } from 'lucide-react';

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 glass py-4 px-6 md:px-12 flex justify-between items-center">
    <div className="flex items-center gap-2">
      <Cpu className="text-neon-cyan w-8 h-8" />
      <span className="font-display font-bold text-xl tracking-tighter">ROBOCAMP</span>
    </div>
    <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest text-white/70">
      <a href="#home" className="hover:text-neon-cyan transition-colors">Inicio</a>
      <a href="#courses" className="hover:text-neon-cyan transition-colors">Cursos</a>
      <a href="#about" className="hover:text-neon-cyan transition-colors">Nosotros</a>
      <a href="#contact" className="hover:text-neon-cyan transition-colors">Contacto</a>
    </div>
    <button className="px-5 py-2 bg-neon-cyan text-black font-bold text-xs uppercase tracking-widest rounded-full hover:bg-white transition-all neon-border">
      Inscribirse
    </button>
  </nav>
);

const Hero = () => (
  <section id="home" className="relative min-h-screen flex flex-col justify-center items-center pt-20 overflow-hidden">
    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-cyan/10 rounded-full blur-[120px] -z-10 animate-pulse" />
    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[120px] -z-10 animate-pulse delay-700" />
    
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-center px-6 max-w-4xl"
    >
      <span className="text-neon-cyan font-mono text-xs uppercase tracking-[0.3em] mb-4 block">Temporada de Vacaciones 2026</span>
      <h1 className="font-display text-5xl md:text-8xl font-bold leading-none tracking-tighter mb-6">
        CONSTRUYE EL <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-blue">FUTURO</span> HOY
      </h1>
      <p className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
        Aprende robótica con Arduino. De la teoría a la creación real. Diseñado para mentes curiosas de escuelas y colegios.
      </p>
      <div className="flex flex-col md:flex-row gap-4 justify-center">
        <button className="px-8 py-4 bg-white text-black font-bold rounded-full flex items-center justify-center gap-2 hover:bg-neon-cyan transition-all group">
          Explorar Cursos <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
        <button className="px-8 py-4 glass text-white font-bold rounded-full hover:bg-white/10 transition-all">
          Ver Proyectos
        </button>
      </div>
    </motion.div>

    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5, duration: 1 }}
      className="mt-20 w-full max-w-6xl px-6"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-white/5">
        {[
          { label: 'Estudiantes', val: '500+' },
          { label: 'Proyectos', val: '120+' },
          { label: 'Mentores', val: '15' },
          { label: 'Sedes', val: 'Digital' },
        ].map((stat, i) => (
          <div key={i} className="text-center">
            <div className="font-display text-2xl font-bold text-neon-cyan">{stat.val}</div>
            <div className="text-[10px] uppercase tracking-widest text-white/30">{stat.label}</div>
          </div>
        ))}
      </div>
    </motion.div>
  </section>
);

const CourseCard = ({ title, level, desc, icon: Icon }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="glass p-8 rounded-3xl flex flex-col h-full group transition-all hover:border-neon-cyan/50"
  >
    <div className="w-12 h-12 rounded-2xl bg-neon-cyan/10 flex items-center justify-center mb-6 group-hover:bg-neon-cyan group-hover:text-black transition-all">
      <Icon className="w-6 h-6" />
    </div>
    <span className="text-[10px] font-mono text-neon-cyan uppercase tracking-widest mb-2">{level}</span>
    <h3 className="font-display text-2xl font-bold mb-4">{title}</h3>
    <p className="text-white/40 text-sm leading-relaxed mb-8 flex-grow">
      {desc}
    </p>
    <button className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 text-white group-hover:text-neon-cyan transition-colors">
      Más información <ChevronRight className="w-4 h-4" />
    </button>
  </motion.div>
);

const Courses = () => (
  <section id="courses" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
      <div className="max-w-xl">
        <span className="text-neon-cyan font-mono text-xs uppercase tracking-widest mb-4 block">Nuestros Programas</span>
        <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tighter">ELIGE TU NIVEL DE <br />INGENIERÍA</h2>
      </div>
      <p className="text-white/40 max-w-xs text-sm font-light">
        Programas intensivos de 4 semanas diseñados para maximizar el aprendizaje práctico.
      </p>
    </div>
    
    <div className="grid md:grid-cols-3 gap-8">
      <CourseCard 
        level="Principiante"
        title="Fundamentos de Arduino"
        desc="Aprende las bases de la electrónica y programación C++. Enciende tu primer LED y crea sensores de luz automáticos."
        icon={Zap}
      />
      <CourseCard 
        level="Intermedio"
        title="Robótica Móvil"
        desc="Construye y programa tu propio robot seguidor de líneas y evitador de obstáculos. Control inalámbrico vía Bluetooth."
        icon={Rocket}
      />
      <CourseCard 
        level="Avanzado"
        title="IoT & Domótica"
        desc="Conecta tus proyectos a la nube. Controla dispositivos desde tu smartphone y crea sistemas inteligentes para el hogar."
        icon={Cpu}
      />
    </div>
  </section>
);

const Features = () => (
  <section id="about" className="py-24 bg-white/5">
    <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-20 items-center">
      <div className="relative">
        <div className="aspect-square rounded-3xl overflow-hidden glass p-4">
          <img 
            src="https://picsum.photos/seed/robotics/800/800" 
            alt="Arduino Project" 
            className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute -bottom-10 -right-10 glass p-8 rounded-3xl hidden md:block max-w-[240px]">
          <GraduationCap className="text-neon-cyan w-10 h-10 mb-4" />
          <p className="text-sm font-medium leading-tight">Certificación oficial al completar el programa.</p>
        </div>
      </div>
      
      <div>
        <span className="text-neon-cyan font-mono text-xs uppercase tracking-widest mb-4 block">¿Por qué nosotros?</span>
        <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tighter mb-8">METODOLOGÍA <br />LEARN-BY-DOING</h2>
        
        <div className="space-y-8">
          {[
            { title: 'Kits Premium', desc: 'Recibe un kit completo de Arduino con más de 30 componentes de alta calidad.', icon: Cpu },
            { title: 'Mentores Expertos', desc: 'Ingenieros apasionados que te guiarán paso a paso en cada desafío.', icon: GraduationCap },
            { title: 'Comunidad Global', desc: 'Únete a nuestro Discord exclusivo y comparte tus creaciones con otros makers.', icon: Code },
          ].map((item, i) => (
            <div key={i} className="flex gap-6">
              <div className="shrink-0 w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                <item.icon className="w-5 h-5 text-neon-cyan" />
              </div>
              <div>
                <h4 className="font-bold mb-1">{item.title}</h4>
                <p className="text-white/40 text-sm font-light">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section id="contact" className="py-24 px-6 md:px-12 max-w-4xl mx-auto text-center">
    <div className="glass p-12 md:p-20 rounded-[40px] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-neon-cyan/5 rounded-full blur-[80px] -z-10" />
      
      <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tighter mb-8">¿LISTO PARA <br />EMPEZAR?</h2>
      <p className="text-white/50 mb-12 max-w-lg mx-auto">
        Las inscripciones para la temporada de verano están abiertas. Cupos limitados por grupo para atención personalizada.
      </p>
      
      <form className="flex flex-col md:flex-row gap-4 max-w-md mx-auto">
        <input 
          type="email" 
          placeholder="Tu correo electrónico" 
          className="flex-grow px-6 py-4 rounded-full bg-white/5 border border-white/10 focus:border-neon-cyan outline-none transition-all"
        />
        <button className="px-8 py-4 bg-neon-cyan text-black font-bold rounded-full hover:bg-white transition-all whitespace-nowrap">
          Unirme ahora
        </button>
      </form>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 px-6 md:px-12 border-t border-white/5">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex items-center gap-2">
        <Cpu className="text-neon-cyan w-6 h-6" />
        <span className="font-display font-bold tracking-tighter">ROBOCAMP</span>
      </div>
      
      <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] text-white/30">
        <a href="#" className="hover:text-white transition-colors">Privacidad</a>
        <a href="#" className="hover:text-white transition-colors">Términos</a>
        <a href="#" className="hover:text-white transition-colors">Cookies</a>
      </div>
      
      <div className="flex gap-4">
        <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-neon-cyan transition-all"><Github className="w-4 h-4" /></a>
        <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-neon-cyan transition-all"><Instagram className="w-4 h-4" /></a>
        <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-neon-cyan transition-all"><Twitter className="w-4 h-4" /></a>
      </div>
    </div>
    <div className="text-center mt-12 text-[10px] text-white/10 uppercase tracking-widest">
      © 2026 RoboCamp Arduino. All rights reserved.
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="selection:bg-neon-cyan selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Courses />
        <Features />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
