'use client';
import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';


export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'work', 'about', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      title: "ESPRESSO ROAST",
      category: "Product Rendering",
      image: "https://www.adobe.com/products/substance3d/discover/media_15270bfd7327e2d6627f6225a8943980405f6be00.png?width=1200&format=pjpg&optimize=medium",
      tags: ["Blender"]
    },
    {
      title: "Character Studies",
      category: "Character Art",
      image: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=800&q=80",
      tags: ["ZBrush", "Maya", "Marvelous Designer"]
    },
    {
      title: "Product Visualization",
      category: "Product Design",
      image: "https://images.unsplash.com/photo-1593642532842-98d0fd5ebc1a?w=800&q=80",
      tags: ["Cinema 4D", "Octane", "After Effects"]
    },
    {
      title: "Abstract Geometrics",
      category: "Motion Graphics",
      image: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=800&q=80",
      tags: ["Houdini", "Redshift", "Compositing"]
    },
    {
      title: "Sci-Fi Assets",
      category: "Game Assets",
      image: "https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0?w=800&q=80",
      tags: ["3ds Max", "Substance Painter", "Unity"]
    },
    {
      title: "Organic Sculptures",
      category: "Digital Sculpture",
      image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800&q=80",
      tags: ["ZBrush", "KeyShot", "Photoshop"]
    }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    
    <div className="bg-black text-white min-h-screen">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-200 bg-clip-text text-transparent">
            Sachintha.3D
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            {['home', 'work', 'about', 'contact'].map(item => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`capitalize transition-colors hover:text-blue-400 ${activeSection === item ? 'text-blue-400' : 'text-white/70'}`}
              >
                {item}
              </button>
            ))}
          </div>

          <button 
            className="md:hidden text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-xl border-b border-white/10">
            <div className="px-6 py-4 flex flex-col gap-4">
              {['home', 'work', 'about', 'contact'].map(item => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="capitalize text-left text-white/70 hover:text-blue-400 transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        id="home" 
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-black to-blue-900/20"></div>
        
        {/* Animated Grid */}
        <div className="absolute inset-0 opacity-80">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(to right, rgba(148,163,184,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.1) 1px, transparent 2px)',
            backgroundSize: '100px 100px'
          }}></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <div className="mb-6 inline-block">
            <div className="px-4 py-2 bg-gradient-to-r from-blue-300/10 to-blue-100/10 border border-blue-300/20 rounded-full text-sm text-green-400">
              <span className="text-green animate-pulse">● &nbsp;</span> Available for freelance work
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-blue-100 bg-clip-text text-transparent animate-spin">
              3D Artist
            </span>
            <br />
            <span className="text-white">& Digital Creator</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/60 mb-12 max-w-2xl mx-auto">
            Crafting immersive digital experiences through stunning 3D visuals and innovative design
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollToSection('work')}
              className="px-8 text-black py-4 bg-white rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer hover:scale-105"
            >
              View My Work
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 bg-white/5 border border-white/10 rounded-full font-semibold hover:bg-white/10 transition-all duration-300 cursor-pointer hover:scale-105"
            >
              Get In Touch
            </button>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-400/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </motion.section>

      {/* Work Section */}
      <section id="work" className="py-24 px-6 relative">
        <motion.div 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="max-w-7xl mx-auto relative z-10"
        >
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-blue-100 bg-clip-text text-transparent">
              Featured Work
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              A selection of my recent projects showcasing various styles and techniques
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group relative bg-white/5 rounded-2xl overflow-hidden border border-white/10"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-blue-400 text-sm mb-2">{project.category}</p>
                    <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors">
                      View Project <ExternalLink size={16} />
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-blue-400 text-sm mb-1">{project.category}</p>
                  <h3 className="text-lg font-bold">{project.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 relative">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="max-w-6xl mx-auto"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-blue-100 bg-clip-text text-transparent">
                About Me
              </h2>
              <p className="text-white/70 text-lg mb-6 leading-relaxed">
                I'm a passionate 3D artist with over 8 years of experience creating stunning digital art for games, films, and commercial projects. My expertise spans across multiple disciplines including character design, environment art, and motion graphics.
              </p>
              <p className="text-white/70 text-lg mb-8 leading-relaxed">
                I believe in pushing the boundaries of what's possible in 3D art, constantly exploring new techniques and tools to bring imaginative concepts to life.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { label: "Years Experience", value: "8+" },
                  { label: "Projects Completed", value: "150+" },
                  { label: "Happy Clients", value: "80+" },
                  { label: "Awards Won", value: "12" }
                ].map((stat, idx) => (
                  <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-4">
                    <div className="text-3xl font-bold text-blue-400 mb-1">{stat.value}</div>
                    <div className="text-white/60 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Skills & Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {['Blender', 'Maya', 'ZBrush', 'Substance', 'Unreal Engine', 'Cinema 4D', 'Houdini', 'After Effects'].map((skill, idx) => (
                    <span key={idx} className="px-4 py-2 bg-gradient-to-r from-blue-300/10 to-blue-100/10 border border-blue-300/20 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden border border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&q=80" 
                  alt="3D Artist workspace"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-to-br from-blue-300/30 to-blue-100/30 rounded-full blur-3xl"></div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 relative">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-blue-100 bg-clip-text text-transparent">
            Let's Create Together
          </h2>
          <p className="text-white/70 text-lg mb-12 max-w-2xl mx-auto">
            Have a project in mind? I'm always open to discussing new opportunities and creative collaborations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a 
              href="mailto:hello@nexus3d.com"
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Mail size={20} />
              Email Me
            </a>
            <button className="cursor-pointer px-8 py-4 bg-white/5 border border-white/10 rounded-full font-semibold hover:bg-white/10 transition-all duration-300">
              Download Resume
            </button>
          </div>

          <div className="flex items-center justify-center gap-6">
            <a href="#" className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-blue-500/20 hover:border-blue-400/50 transition-all duration-300">
              <Github size={20} />
            </a>
            <a href="#" className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-blue-500/20 hover:border-blue-400/50 transition-all duration-300">
              <Linkedin size={20} />
            </a>
            <a href="#" className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-blue-500/20 hover:border-blue-400/50 transition-all duration-300">
              <ExternalLink size={20} />
            </a>
          </div>
        </motion.div>
      </section>


      {/* Footer */}
      
      <motion.footer
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-12 px-6 rounded-t-4xl border-t border-white/10 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-purple-950/10 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Large Text */}
          <div className="text-center mt-[-4rem] mb-12">
            <h2 className="text-9xl md:text-9xl lg:text-[14rem] font-extrabold bg-gradient-to-t from-white to-white-600 bg-clip-text text-transparent">
              VIXO
            </h2>
          </div>

          {/* Navigation Links */}
          <div className="flex justify-center gap-8 mb-8 text-sm">
            <button 
              onClick={() => scrollToSection('work')}
              className="text-white/60 hover:text-white transition-colors"
            >
              Work
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-white/60 hover:text-white transition-colors"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-white/60 hover:text-white transition-colors"
            >
              Contact
            </button>
          </div>

          {/* Social Icons */}
          <div className="flex items-center justify-center gap-6 mb-8">
            <a 
              href="https://linkedin.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all duration-300"
            >
              <Linkedin size={18} />
            </a>
            <a 
              href="https://facebook.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all duration-300"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a 
              href="mailto:hello@sachintha.com"
              className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all duration-300"
            >
              <Mail size={18} />
            </a>
            <a 
              href="tel:+1234567890"
              className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all duration-300"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center text-white/40 text-sm">
            <p>© 2024 Sachintha. All rights reserved.</p>
          </div>
        </div>
         {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-400/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      
      </motion.footer>
    </div>
  );
}