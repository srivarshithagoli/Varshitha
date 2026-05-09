import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Twitter, Linkedin, ArrowUpRight, Mail, ExternalLink, Award, Code, Send, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import SmoothScroll, { ScrollVideo } from './components/SmoothScroll';

// Assets
import medCoreImg from './assets/MedCore.png';
import pingUpImg from './assets/PingUp.png';
import resumeImg from './assets/Resu-me.png';
import voidImg from './assets/Void.png';
import codechefImg from './assets/Codechef.png';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    id: '01',
    title: 'MedCore',
    category: 'Healthcare Tech',
    description: 'Comprehensive medical management system focused on efficiency and patient care.',
    image: medCoreImg,
  },
  {
    id: '02',
    title: 'PingUp',
    category: 'Real-time Communication',
    description: 'A high-performance chat application featuring real-time messaging and social connectivity.',
    image: pingUpImg,
  },
  {
    id: '03',
    title: 'Resu-me',
    category: 'Web Application',
    description: 'Professional resume builder with dynamic templates and real-time previewing.',
    image: resumeImg,
  },
  {
    id: '04',
    title: 'Void',
    category: 'Experimental Design',
    description: 'A minimalist exploration of dark UI patterns and creative development.',
    image: voidImg,
  },
];

const SKILLS = [
  { category: "Programming Languages", items: ['C++', 'Java', 'Python', 'C', 'JavaScript', 'TypeScript'] },
  { category: "Frameworks & Libraries", items: ['React', 'Next.js', 'TailwindCSS', 'GSAP'] },
  { category: "Databases", items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase', 'Pinecone'] },
  { category: "Tools & Platforms", items: ['Docker', 'Git', 'GitHub', 'VS Code', 'Linux'] },
  { category: "Soft Skills", items: ['Problem Solving', 'Creativity', 'Time Management', 'Teamwork'] }
];

const ACHIEVEMENTS = [
  { year: '2024', title: 'CodeChef Competitor', detail: '3★ Rating & Active Problem Solver', image: codechefImg },
  { year: '2024', title: 'Full-Stack Developer', detail: 'Building scalable applications' },
  { year: '2023', title: 'UI/UX Enthusiast', detail: 'Focusing on micro-interactions' },
];

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLHeadingElement>(null);
  const [isHomeVisible, setIsHomeVisible] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = ['Projects', 'Achievements', 'Contact'];

  useEffect(() => {

    const ctx = gsap.context(() => {
      // Toggle Nav Visibility based on Home section
      ScrollTrigger.create({
        trigger: "#hero-section",
        start: "top top",
        end: "bottom 20%",
        onEnterBack: () => setIsHomeVisible(true),
        onLeave: () => setIsHomeVisible(false),
      });

      // Scroll Progress
      gsap.to('#scroll-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.3
        }
      });

      // Hero Main Text
      gsap.from(heroTextRef.current, {
        y: 100,
        opacity: 0,
        scale: 0.8,
        duration: 1.5,
        ease: 'power4.out',
        delay: 0.5,
      });

      // Character split effect for Hero
      gsap.from('.hero-tagline span', {
        y: 20,
        opacity: 0,
        stagger: 0.05,
        duration: 1,
        ease: 'power3.out',
        delay: 1.2,
      });

      // Section Headers
      gsap.utils.toArray('.section-header').forEach((header: any) => {
        gsap.from(header, {
          scrollTrigger: {
            trigger: header,
            start: 'top 85%',
          },
          y: 50,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
        });
      });

      // Project Cards
      gsap.utils.toArray('.project-card').forEach((card: any) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
          },
          scale: 0.95,
          opacity: 0,
          duration: 1.2,
          ease: 'power2.out',
        });
      });

    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <SmoothScroll>
      <div ref={containerRef} className="relative min-h-screen selection:bg-accent selection:text-white">
        {/* Background Video Animation Overlay */}
        <ScrollVideo src="/video.webm" />
        {/* Full Navigation - Only visible at top */}
        <AnimatePresence>
          {isHomeVisible && !isMenuOpen && (
            <motion.nav 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-0 left-0 w-full z-40 flex justify-between items-center px-8 py-10"
            >
              <div className="flex flex-col">
                <div className="text-2xl font-bold tracking-tighter cursor-pointer"></div>
                <div className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-40 mt-1">Software Developer</div>
              </div>
              <div className="flex gap-10 items-center">
                {navItems.map((item) => (
                  <a 
                    key={item} 
                    href={`#${item.toLowerCase()}`}
                    className="text-xs uppercase tracking-[0.2em] font-bold hover:text-accent transition-colors"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        {/* Burger Button - Visible when not at top or menu open */}
        <AnimatePresence>
          {(!isHomeVisible || isMenuOpen) && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="fixed top-8 right-8 z-50 w-16 h-16 bg-ink text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-accent transition-colors cursor-pointer"
            >
              {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </motion.button>
          )}
        </AnimatePresence>

        {/* Dark Overlay Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-0 z-40 bg-ink text-white flex flex-col items-center justify-center"
            >
              <div className="flex flex-col gap-8 text-center">
                {navItems.map((item, i) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.1 }}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-5xl md:text-8xl font-bold font-display tracking-tighter hover:text-accent transition-colors"
                  >
                    {item.toUpperCase()}
                  </motion.a>
                ))}
              </div>
              
              <div className="absolute bottom-12 flex gap-8">
                {[
                  { Icon: Github, href: "https://github.com/Srivarshithagoli" },
                  { Icon: Twitter, href: "#" },
                  { Icon: Linkedin, href: "https://www.linkedin.com/in/sri-varshitha-goli-570a3b33b" }
                ].map(({ Icon, href }, i) => (
                  <motion.a 
                    key={i}
                    href={href} 
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.6 }}
                    transition={{ delay: 0.5 }}
                    className="hover:opacity-100 hover:text-accent transition-all"
                  >
                    <Icon className="w-6 h-6" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hero Section */}
        <section id="hero-section" className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[length:40px_40px] -z-10" />
          
          <h1 
            ref={heroTextRef}
            className="text-[10vw] sm:text-[12vw] lg:text-[14vw] text-center whitespace-normal leading-[0.8] mb-8"
          >
            SRI <span className="text-white bg-ink px-4 select-none">VARSHITHA</span>
          </h1>

          <div className="hero-tagline mb-20 flex gap-4 overflow-hidden">
            {"".split(" ").map((word, i) => (
              <span key={i} className="inline-block text-sm uppercase tracking-[0.3em] font-bold opacity-60">
                {word}
              </span>
            ))}
          </div>

          <div className="flex flex-col items-center justify-center animate-bounce opacity-40">
            <span className="text-[10px] uppercase tracking-widest font-bold mb-2">Scroll to explore</span>
            <div className="w-[1px] h-12 bg-ink" />
          </div>
        </section>


        {/* Projects Section */}
        <section id="projects" className="py-32 bg-transparent text-ink overflow-hidden z-10 relative">
          <div className="px-6 max-w-7xl mx-auto mb-20">
            <h2 className="section-header text-7xl md:text-9xl mb-4">WORKS</h2>
            <div className="h-1 w-full bg-ink/10" />
          </div>

          <div className="flex flex-col gap-32 px-6 max-w-7xl mx-auto">
            {PROJECTS.map((project) => (
              <div key={project.id} className="project-card group relative flex flex-col md:flex-row gap-12 items-center">
                <div className="flex-1 overflow-hidden rounded-xl aspect-[4/3] bg-gray-200">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0"
                  />
                </div>
                <div className="flex-1 text-left">
                  <span className="text-accent font-bold text-lg mb-2 block">{project.id} /</span>
                  <h3 className="text-5xl md:text-7xl mb-6">{project.title.toUpperCase()}</h3>
                  <p className="text-xl text-gray-600 mb-8 max-w-md">{project.description}</p>
                  <div className="flex gap-4">
                    <span className="px-4 py-2 border border-ink/20 rounded-full text-xs uppercase tracking-tighter">
                      {project.category}
                    </span>
                    <button className="p-3 bg-ink text-white rounded-full hover:bg-accent transition-colors">
                      <ExternalLink className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements Section */}
        <section id="achievements" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-4 mb-20 section-header">
              <Award className="w-12 h-12 text-accent" />
              <h2 className="text-7xl md:text-[8rem]">CREDITS</h2>
            </div>
            
            <div className="border-t border-ink">
              {ACHIEVEMENTS.map((item, idx) => (
                <div key={idx} className="group py-12 border-b border-ink/10 flex flex-col md:flex-row justify-between items-center hover:px-8 transition-all duration-500 relative">
                  <div className="flex gap-12 items-center">
                    <span className="text-gray-400 font-mono">{item.year}</span>
                    <h3 className="text-3xl md:text-4xl group-hover:text-accent transition-colors">{item.title}</h3>
                  </div>
                  <span className="text-sm uppercase tracking-widest hidden md:block">{item.detail}</span>
                  
                  {item.image && (
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-48 h-32 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-10 group-hover:translate-x-0 pointer-events-none z-20 hidden lg:block">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover rounded-lg shadow-2xl border border-white/20" />
                    </div>
                  )}
                  
                  <ArrowUpRight className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-32 bg-white border-y border-ink">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center gap-4 mb-20 section-header">
              <Code className="w-12 h-12" />
              <h2 className="text-7xl">TOOLKIT</h2>
            </div>
            
            <div className="skills-container flex flex-col gap-16">
              {SKILLS.map((group) => (
                <div key={group.category} className="space-y-6">
                  <h3 className="text-sm uppercase tracking-[0.3em] font-bold opacity-40">{group.category}</h3>
                  <div className="flex flex-wrap gap-4">
                    {group.items.map((skill) => (
                      <span 
                        key={skill}
                        className="px-6 py-3 border-2 border-[#0a0a0a] text-[#0a0a0a] text-lg font-bold uppercase inline-block"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section id="contact" className="py-32 px-6 bg-[#f0f0f0]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
            <div>
              <h2 className="text-7xl md:text-8xl section-header mb-8">GET IN <br /> TOUCH</h2>
              <div className="space-y-6">
                <div className="flex gap-4 items-center">
                  <Mail className="w-6 h-6" />
                  <a href="mailto:srivarshithagoli@gmail.com" className="text-xl font-medium hover:text-accent transition-colors">srivarshithagoli@gmail.com</a>
                </div>
                <div className="flex gap-4 items-center">
                  <Linkedin className="w-6 h-6" />
                  <a href="https://www.linkedin.com/in/sri-varshitha-goli-570a3b33b" target="_blank" rel="noopener noreferrer" className="text-xl font-medium hover:text-accent transition-colors">in/sri-varshitha-goli</a>
                </div>
              </div>
            </div>
            
            <form className="space-y-8 bg-white p-12 rounded-3xl shadow-xl border border-ink/5">
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-widest opacity-60">Full Name</label>
                <input type="text" placeholder="John Doe" className="w-full text-2xl font-display font-bold border-b-2 border-ink py-4 focus:outline-none focus:border-accent bg-transparent" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-widest opacity-60">Message</label>
                <textarea rows={4} placeholder="I have a project in mind..." className="w-full text-2xl font-display font-bold border-b-2 border-ink py-4 focus:outline-none focus:border-accent bg-transparent resize-none" />
              </div>
              <button className="w-full bg-ink text-white p-8 rounded-full text-xl font-bold hover:bg-accent transition-colors flex items-center justify-center gap-4 group">
                SEND MESSAGE <Send className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </button>
            </form>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 border-t border-ink/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-sm font-bold opacity-60">© 2026 VARSHITHA GOLI. ALL RIGHTS RESERVED.</div>
          <div className="flex gap-12">
            {[
              { Icon: Github, href: "https://github.com/Srivarshithagoli" },
              { Icon: Twitter, href: "#" },
              { Icon: Linkedin, href: "https://www.linkedin.com/in/sri-varshitha-goli-570a3b33b" }
            ].map(({ Icon, href }, i) => (
              <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                <Icon className="w-6 h-6" />
              </a>
            ))}
          </div>
          <div className="text-xs uppercase tracking-widest font-mono">LO_01:45_IST</div>
        </footer>

        {/* Scroll Progress Indicator */}
        <motion.div 
          className="fixed bottom-0 left-0 h-1 bg-accent z-50 origin-left w-full"
          style={{ scaleX: 0 }}
          id="scroll-progress"
        />
      </div>
    </SmoothScroll>
  );
}
