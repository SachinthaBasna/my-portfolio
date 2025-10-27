"use client";
import React, { useState, useEffect, useRef } from 'react';
import { ExternalLink, Mail, ArrowRight, Menu, X, Linkedin, Instagram, Facebook, Github } from 'lucide-react';
import { motion, useInView } from 'framer-motion';

// Blur Text Component
interface BlurTextProps {
  text: string;
  delay?: number;
  animateBy?: 'words' | 'characters';
  direction?: 'top' | 'bottom';
  className?: string;
}

const BlurText = ({ text, delay = 150, animateBy = 'words', direction = 'bottom', className = '' }: BlurTextProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  
  const segments = animateBy === 'words' ? text.split(' ') : text.split('');
  
  const variants = {
    hidden: { 
      opacity: 0, 
      filter: 'blur(20px)',
      y: direction === 'top' ? -20 : 20
    },
    visible: { 
      opacity: 1, 
      filter: 'blur(0px)',
      y: 0
    }
  };

  return (
    <span ref={ref} className={className}>
      {segments.map((segment, i) => (
        <motion.span
          key={i}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{
            duration: 0.4,
            delay: i * (delay / 1000),
            ease: [0.25, 0.4, 0.25, 1]
          }}
          variants={variants}
          style={{ display: 'inline-block', marginRight: animateBy === 'words' ? '0.3em' : '0' }}
        >
          {segment}
        </motion.span>
      ))}
    </span>
  );
};

export default function Portfolio() {
  const [scrollY, setScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll function
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('a[href^="#"]');
      if (target) {
        e.preventDefault();
        const id = target.getAttribute('href')?.slice(1);
        const element = id ? document.getElementById(id) : null;
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setMobileMenuOpen(false);
        }
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  // EDIT: Add your project thumbnails here
  const featuredWorks = [
    { id: 1, title: 'Product Render', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=400&fit=crop' },
    { id: 2, title: 'Brand Asset', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=400&fit=crop' },
    { id: 3, title: '3D Animation', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&h=400&fit=crop' },
  ];

  // EDIT: Add your social media links here (Easy to add new ones)
  const socialLinks = [
    { name: 'LinkedIn', url: '#', Icon: Linkedin },
    { name: 'Instagram', url: '#', Icon: Instagram },
    { name: 'GitHub', url: '#', Icon: Github },
    // To add more: { name: 'Twitter', url: '#', Icon: Twitter },
  ];

  // EDIT: Add your portfolio platform links here with placeholder images
  // Replace placeholder images with your custom icons
  const portfolioLinks = [
    { name: 'Behance', url: '#', iconPlaceholder: 'https://1000logos.net/wp-content/uploads/2020/11/Behance-Logo-2020.jpg' },
    { name: 'ArtStation', url: '#', iconPlaceholder: 'https://cdnb.artstation.com/p/marketplace/presentation_assets/002/468/233/large/file.jpg?1676997546' },
    { name: 'Dribbble', url: '#', iconPlaceholder: 'https://cdn-icons-png.flaticon.com/512/124/124037.png' },
    // To add more: { name: 'Platform', url: '#', iconPlaceholder: 'your-icon-url' },
  ];

  // EDIT: Add your tools with placeholder images
  // Replace placeholder images with your custom icons
  const tools = [
    { name: 'Blender', iconPlaceholder: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Blender_logo_no_text.svg/2503px-Blender_logo_no_text.svg.png' },
    { name: 'Figma', iconPlaceholder: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Figma-logo.svg/1667px-Figma-logo.svg.png' },
    // To add more: { name: 'Tool', iconPlaceholder: 'your-icon-url' },
  ];

  // EDIT: Add your services here
  const services = [
    {
      title: 'Product Rendering',
      description: 'Photorealistic 3D visualization of products for marketing and e-commerce',
      icon: '📦',
    },
    {
      title: '3D Animation',
      description: 'Dynamic animated content for brands, explainer videos, and promotional material',
      icon: '🎬',
    },
    {
      title: '3D Brand Assets',
      description: 'Custom 3D logos, mascots, and visual identity elements for modern brands',
      icon: '✨',
    },
  ];

  // EDIT: Add your projects by category
  const projectCategories = [
    {
      name: 'Product Rendering',
      projects: [
        { id: 1, title: 'Premium Headphones', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=400&fit=crop' },
        { id: 2, title: 'Luxury Watch', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=400&fit=crop' },
        { id: 3, title: 'Sneaker Design', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop' },
      ]
    },
    {
      name: '3D Animation',
      projects: [
        { id: 4, title: 'Brand Intro', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&h=400&fit=crop' },
        { id: 5, title: 'Product Demo', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop' },
        { id: 6, title: 'Explainer Video', image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop' },
      ]
    },
    {
      name: 'Brand Assets',
      projects: [
        { id: 7, title: '3D Logo Design', image: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=600&h=400&fit=crop' },
        { id: 8, title: 'Mascot Character', image: 'https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?w=600&h=400&fit=crop' },
        { id: 9, title: 'Brand Elements', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=400&fit=crop' },
      ]
    },
  ];

  // EDIT: Add your YouTube video thumbnails (16:9) here
  const youtubeVideos = [
    { id: 1, title: 'Coming Soon', thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=450&fit=crop', isPlaceholder: true },
    { id: 2, title: 'Coming Soon', thumbnail: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=800&h=450&fit=crop', isPlaceholder: true },
    { id: 3, title: 'Coming Soon', thumbnail: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=450&fit=crop', isPlaceholder: true },
  ];

  return (
    <div className="bg-black text-white min-h-screen scroll-smooth">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-xl border-b border-blue-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-lg sm:text-xl font-bold text-blue-400">
              
            </h1>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex gap-6 text-sm">
              {['Home', 'About', 'Services', 'Projects', 'Content', 'Articles', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-400 hover:text-blue-400 transition-colors duration-300"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-400 hover:text-blue-400 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3">
              {['Home', 'About', 'Services', 'Projects', 'Content', 'Articles', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block text-gray-400 hover:text-blue-400 transition-colors duration-300 py-2"
                >
                  {item}
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section with Bento Grid */}
      <section id="home" className="min-h-screen pt-24 pb-12 sm:pb-16 px-4 sm:px-6 relative overflow-hidden">
        {/* Background Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/20 via-black to-black pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Bento Grid Layout - Fully Responsive */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4 auto-rows-auto">
            
            {/* Main Intro Card - Large */}
            <div className="sm:col-span-2 lg:col-span-7 bg-gradient-to-br from-blue-950/40 to-black border border-blue-500/20 rounded-3xl p-6 sm:p-8 lg:p-12 flex flex-col justify-center min-h-[350px] sm:min-h-[400px]">
              <div className="inline-block mb-4">
                <span className="px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-xs flex items-center gap-2 w-fit">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <BlurText text="Available for Projects" delay={160} />
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4"><BlurText text="I'm" delay={160} /><span className="text-blue-400"><BlurText text="Sachintha👋" delay={160} />
                </span>
              </h1>
              <BlurText 
                text="A 3D Generalist and Digital Creator specializing in photorealistic product rendering, 3D animation, and brand asset creation. Transforming ideas into stunning visual experiences."
                delay={50}
                className="text-gray-400 text-base sm:text-lg mb-6 sm:mb-8 max-w-xl block"
              />
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <a
                  href="#contact"
                  className="group px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-full font-medium flex items-center justify-center gap-2 transition-all duration-300"
                >
                  <BlurText text="View Projects" delay={160} />
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#services"
                  className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full font-medium transition-all duration-300 text-center"
                >
                  <BlurText text="Get in Touch" delay={160} />
                </a>
              </div>
            </div>

            {/* Featured Work 1 */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="sm:col-span-1 lg:col-span-5 bg-gradient-to-br from-blue-950/20 to-black border border-blue-500/20 rounded-3xl overflow-hidden group cursor-pointer min-h-[200px]"
            >
              <div className="relative h-full min-h-[200px]">
                <img src={featuredWorks[0].image} alt={featuredWorks[0].title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4 sm:p-6">
                  <span className="text-sm font-medium">{featuredWorks[0].title}</span>
                </div>
              </div>
            </motion.div>

            {/* Featured Work 2 */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="sm:col-span-1 lg:col-span-3 bg-gradient-to-br from-blue-950/20 to-black border border-blue-500/20 rounded-3xl overflow-hidden group cursor-pointer min-h-[200px]"
            >
              <div className="relative h-full min-h-[200px]">
                <img src={featuredWorks[1].image} alt={featuredWorks[1].title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4 sm:p-6">
                  <span className="text-sm font-medium">{featuredWorks[1].title}</span>
                </div>
              </div>
            </motion.div>

            {/* Social Links - EASY TO ADD MORE */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="sm:col-span-1 lg:col-span-4 bg-gradient-to-br from-blue-950/20 to-black border border-blue-500/20 rounded-3xl p-5 sm:p-6 min-h-[200px]"
            >
              <h3 className="text-sm text-gray-400 mb-4">Connect With Me</h3>
              <div className="space-y-3">
                {socialLinks.map((social, index) => {
                  const Icon = social.Icon;
                  return (
                    <motion.a
                      key={social.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 bg-white/5 hover:bg-blue-500/20 border border-white/10 hover:border-blue-500/30 rounded-2xl transition-all duration-300 group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-medium text-sm">{social.name}</span>
                      </div>
                      <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-400 transition-colors" />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>

            {/* Featured Work 3 */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="sm:col-span-1 lg:col-span-5 bg-gradient-to-br from-blue-950/20 to-black border border-blue-500/20 rounded-3xl overflow-hidden group cursor-pointer min-h-[200px]"
            >
              <div className="relative h-full min-h-[200px]">
                <img src={featuredWorks[2].image} alt={featuredWorks[2].title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4 sm:p-6">
                  <span className="text-sm font-medium">{featuredWorks[2].title}</span>
                </div>
              </div>
            </motion.div>

            {/* Portfolio Links - EASY TO ADD MORE WITH CUSTOM ICONS */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="sm:col-span-2 lg:col-span-5 bg-gradient-to-br from-blue-950/20 to-black border border-blue-500/20 rounded-3xl p-5 sm:p-6"
            >
              <h3 className="text-sm text-gray-400 mb-4">View My Portfolio</h3>
              <div className="grid grid-cols-3 gap-3">
                {portfolioLinks.map((platform, index) => (
                  <motion.a
                    key={platform.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="aspect-square bg-white/5 hover:bg-blue-500/20 border border-white/10 hover:border-blue-500/30 rounded-2xl flex flex-col items-center justify-center transition-all duration-300 group p-3"
                  >
                    {/* Replace this img with your custom icon */}
                    <img src={platform.iconPlaceholder} alt={platform.name} className="w-12 h-12 mb-2 rounded-lg" />
                    <span className="text-xs font-medium text-center">{platform.name}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Tools/Tech Stack - WITH CUSTOM ICONS */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="sm:col-span-2 lg:col-span-7 bg-gradient-to-br from-blue-950/20 to-black border border-blue-500/20 rounded-3xl p-5 sm:p-6"
            >
              <h3 className="text-sm text-gray-400 mb-4">Tools I Use</h3>
              <div className="flex flex-wrap gap-3">
                {tools.map((tool, index) => (
                  <motion.div
                    key={tool.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
                    className="flex items-center gap-3 px-5 py-3 bg-blue-500/10 border border-blue-500/30 rounded-2xl"
                  >
                    {/* Replace this img with your custom icon */}
                    <img src={tool.iconPlaceholder} alt={tool.name} className="w-6 h-6 rounded" />
                    <span className="text-blue-300 text-sm font-medium">{tool.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* About/Intro Section */}
      <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 bg-black">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-950/20 to-black border border-blue-500/20 rounded-3xl p-6 sm:p-8 lg:p-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 sm:mb-8 text-blue-400">
              <BlurText text="A Little About Me" delay={100} />
            </h2>
            <BlurText
              text="I’m Sachintha Basnayaka, a 3D Designer and Creative Visual Artist with over 5 years of experience crafting detailed, story-driven visuals. I specialize in creating realistic product renders, stylized 3D concepts, and cinematic visuals that blend design, lighting, and emotion."
              delay={30}
              className="text-gray-300 text-base sm:text-lg leading-relaxed mb-4 sm:mb-6 block"
            />
            <BlurText
              text="I’ve spent the past few years mastering Blender and integrating it with design and storytelling to help brands and creators visualize ideas that stand out. From sleek product shots to imaginative 3D worlds, I bring both technical precision and creative depth to every project."
              delay={30}
              className="text-gray-300 text-base sm:text-lg leading-relaxed block"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 sm:py-24 px-4 sm:px-6 bg-gradient-to-b from-black to-blue-950/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-blue-400">
              <BlurText text="What I Do" delay={120} />
            </h2>
            <BlurText text="Specialized services for modern brands" delay={80} className="text-gray-400 text-base sm:text-lg" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-blue-950/20 to-black border border-blue-500/20 rounded-3xl p-6 sm:p-8 hover:border-blue-500/40 transition-all duration-300 group"
              >
                <div className="text-4xl sm:text-5xl mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm sm:text-base">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects by Category */}
      <section id="projects" className="py-16 sm:py-24 px-4 sm:px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-blue-400">
              <BlurText text="Featured Projects" delay={120} />
            </h2>
            <BlurText text="Explore my work across different categories" delay={80} className="text-gray-400 text-base sm:text-lg" />
          </div>

          <div className="space-y-12 sm:space-y-16">
            {projectCategories.map((category, catIndex) => (
              <div key={catIndex}>
                <motion.h3 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-blue-400"
                >
                  {category.name}
                </motion.h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {category.projects.map((project, projIndex) => (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, delay: projIndex * 0.1 }}
                      className="bg-gradient-to-br from-blue-950/20 to-black border border-blue-500/20 rounded-3xl overflow-hidden group cursor-pointer hover:border-blue-500/40 transition-all duration-300"
                    >
                      <div className="relative aspect-video">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4 sm:p-6">
                          <h4 className="font-medium text-sm sm:text-base">{project.title}</h4>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* YouTube Content Section */}
      <section id="content" className="py-16 sm:py-24 px-4 sm:px-6 bg-gradient-to-b from-black to-blue-950/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-blue-400">
              <BlurText text="Latest Content" delay={120} />
            </h2>
            <BlurText text="Blender tutorials and 3D workflow tips" delay={80} className="text-gray-400 text-base sm:text-lg mb-6 block" />
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm sm:text-base"
            >
              Visit My YouTube Channel
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {youtubeVideos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-blue-950/20 to-black border border-blue-500/20 rounded-3xl overflow-hidden group cursor-pointer hover:border-blue-500/40 transition-all duration-300"
              >
                <div className="relative aspect-video">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-500/20 border border-blue-500/50 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3">
                        <div className="text-2xl sm:text-3xl">▶</div>
                      </div>
                      <span className="text-gray-300 font-medium text-sm sm:text-base">Coming Soon</span>
                    </div>
                  </div>
                </div>
                <div className="p-4 sm:p-6">
                  <h3 className="font-medium text-gray-300 text-sm sm:text-base">{video.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Articles & Thoughts Section */}
      <section id="articles" className="py-16 sm:py-24 px-4 sm:px-6 bg-black">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-blue-950/40 to-black border border-blue-500/20 rounded-3xl p-8 sm:p-12"
          >
            <div className="text-4xl sm:text-5xl mb-4 sm:mb-6">📝</div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
              <BlurText text="Articles & Thoughts" delay={100} />
            </h2>
            <BlurText 
              text="Read my insights on 3D art, workflow optimization, and the future of digital creation."
              delay={50}
              className="text-gray-400 text-base sm:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto block"
            />
            <a
              href="/articles"
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-blue-500 hover:bg-blue-600 rounded-full font-medium transition-all duration-300"
            >
              Read Articles
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 sm:py-24 px-4 sm:px-6 bg-gradient-to-b from-black to-blue-950/10">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-blue-400">
              <BlurText text="Let's Create Together" delay={120} />
            </h2>
            <BlurText text="Have a project in mind? Let's discuss how I can help bring your vision to life." delay={50} className="text-gray-400 text-base sm:text-lg block" />
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-blue-950/20 to-black border border-blue-500/20 rounded-3xl p-6 sm:p-8"
          >
            <div className="space-y-4 sm:space-y-6">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 sm:px-6 py-3 sm:py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-blue-500/50 focus:outline-none text-white placeholder-gray-500 transition-colors text-sm sm:text-base"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 sm:px-6 py-3 sm:py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-blue-500/50 focus:outline-none text-white placeholder-gray-500 transition-colors text-sm sm:text-base"
                />
              </div>
              <div>
                <textarea
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 sm:px-6 py-3 sm:py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-blue-500/50 focus:outline-none text-white placeholder-gray-500 transition-colors resize-none text-sm sm:text-base"
                />
              </div>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  alert('Contact form submitted! Connect this to your email service.');
                }}
                className="w-full px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 rounded-2xl font-medium transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                Get In Touch
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 sm:px-6 bg-black border-t border-blue-500/10">
        <div className="max-w-7xl mx-auto">
          {/* Logo */}
          <div className="text-center mb-8">
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold bg-gradient-to-b from-gray-400 to-gray-700 bg-clip-text text-transparent tracking-wider">
              Sachintha.me
            </h2>
          </div>

          {/* Navigation Links */}
          <div className="flex justify-center gap-8 mb-8 text-sm">
            <a href="#work" className="text-gray-400 hover:text-white transition-colors">Work</a>
            <a href="#about" className="text-gray-400 hover:text-white transition-colors">About</a>
            <a href="#contact" className="text-gray-400 hover:text-white transition-colors">Contact</a>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center gap-4 mb-8">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 flex items-center justify-center transition-all duration-300"
            >
              <Linkedin className="w-5 h-5 text-gray-400" />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 flex items-center justify-center transition-all duration-300"
            >
              <Facebook className="w-5 h-5 text-gray-400" />
            </a>
            <a
              href="mailto:your@email.com"
              className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 flex items-center justify-center transition-all duration-300"
            >
              <Mail className="w-5 h-5 text-gray-400" />
            </a>
            <a
              href="tel:+1234567890"
              className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 flex items-center justify-center transition-all duration-300"
            >
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-gray-500 text-sm">© 2024 Sachintha. All rights reserved</p>
          </div>
        </div>
      </footer>
    </div>
  );
}