import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaDownload, FaEnvelope, FaDatabase, FaBrain, FaMicrochip } from 'react-icons/fa';

const Hero = () => {
  const canvasRef = useRef(null);
  const [typedText, setTypedText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const phrases = [
    'Building Full-Stack ML Apps with Python & Flask',
    'Trained ML Models on 48,000+ Listings',
    'Interactive Plotly & Tableau Dashboards',
    'Scikit-learn & Predictive Modeling'
  ];

  // Typing Effect Logic
  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    let timer;

    const handleTyping = () => {
      if (!isDeleting) {
        setTypedText(currentPhrase.substring(0, typedText.length + 1));
        if (typedText === currentPhrase) {
          timer = setTimeout(() => setIsDeleting(true), 2200);
          return;
        }
      } else {
        setTypedText(currentPhrase.substring(0, typedText.length - 1));
        if (typedText === '') {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
          return;
        }
      }

      const speed = isDeleting ? 30 : 60;
      timer = setTimeout(handleTyping, speed);
    };

    timer = setTimeout(handleTyping, isDeleting ? 30 : 80);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, phraseIndex]);

  // Neural Network Particle Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = [];
    const particleCount = Math.min(70, Math.floor((width * height) / 20000));
    const connectionDistance = 130;
    const mouse = { x: null, y: null, radius: 180 };

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = Math.random() * 2 + 1;
        this.color = Math.random() > 0.4 ? '#00f0ff' : '#9d4edd';
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            this.x += (dx / dist) * force * 1.5;
            this.y += (dy / dist) * force * 1.5;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 6;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.hypot(dx, dy);

          if (dist < connectionDistance) {
            const alpha = (1 - dist / connectionDistance) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);

            const grad = ctx.createLinearGradient(
              particles[i].x,
              particles[i].y,
              particles[j].x,
              particles[j].y
            );
            grad.addColorStop(0, particles[i].color);
            grad.addColorStop(1, particles[j].color);

            ctx.strokeStyle = grad;
            ctx.lineWidth = 0.8;
            ctx.globalAlpha = alpha;
            ctx.stroke();
            ctx.globalAlpha = 1.0;
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      drawConnections();
      animationFrameId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    document.body.addEventListener('mouseleave', handleMouseLeave);

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden tech-grid pt-20"
    >
      {/* Dynamic Background Network */}
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full pointer-events-none z-0"
      />

      {/* Radiant Glow Spheres */}
      <div className="absolute top-1/4 left-1/4 w-[35vw] h-[35vw] bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[35vw] h-[35vw] bg-purple-500/10 rounded-full blur-[130px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center flex flex-col items-center">
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Neon Badging */}
          <motion.div
            variants={itemVariants}
            className="mb-6 inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/20 text-cyan-400 text-sm font-mono tracking-wider shadow-[0_0_20px_rgba(0,240,255,0.15)]"
          >
            <span className="relative flex h-2 w-2 mr-1">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span>&lt; Core.AI // Port Loaded &gt;</span>
          </motion.div>

          {/* Hero Main Header */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4"
          >
            <span className="text-white block sm:inline">Hi, I'm </span>
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent glow-cyan">
              Riyanshi Gaur
            </span>
          </motion.h1>

          {/* Core Subtitle */}
          <motion.h2
            variants={itemVariants}
            className="text-xl sm:text-2xl font-semibold text-gray-300 mb-4 max-w-3xl"
          >
            AI/ML Student · Building Full-Stack ML Apps with Python, Flask & Scikit-learn
          </motion.h2>

          {/* Typewriter Subheading */}
          <motion.div
            variants={itemVariants}
            className="h-10 sm:h-12 mb-8 flex items-center justify-center"
          >
            <p className="text-lg sm:text-2xl font-mono text-gray-300">
              <span className="text-cyan-400">&gt;_ </span>
              <span className="text-white">{typedText}</span>
              <span className="animate-ping ml-1 text-cyan-400 font-bold">|</span>
            </p>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-base sm:text-lg text-gray-400 mb-10 leading-relaxed"
          >
            I don't just study AI — I build with it. Designing and shipping end-to-end full-stack ML web applications: data pipelines, trained models, Flask backends, interactive dashboards, and persistent user flows.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 mb-16 justify-center items-center"
          >
            <a
              href="#projects"
              onClick={(e) => handleScrollTo(e, '#projects')}
              id="hero-cta-projects"
              className="flex items-center justify-center space-x-2 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-semibold px-8 py-3.5 rounded-lg shadow-lg hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <span>View Projects</span>
              <FaArrowRight className="text-sm" />
            </a>

            <a
              href="#experience"
              onClick={(e) => handleScrollTo(e, '#experience')}
              id="hero-cta-experience"
              className="flex items-center justify-center space-x-2 border border-purple-500/40 hover:border-purple-400 bg-purple-950/15 hover:bg-purple-900/20 text-purple-300 hover:text-white font-semibold px-8 py-3.5 rounded-lg transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <FaBrain className="text-sm" />
              <span>Experience & Work</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, '#contact')}
              id="hero-cta-contact"
              className="flex items-center justify-center space-x-2 border border-gray-700 hover:border-cyan-400 bg-gray-900/30 hover:bg-cyan-950/10 text-gray-300 hover:text-cyan-400 font-semibold px-8 py-3.5 rounded-lg transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <FaEnvelope className="text-sm" />
              <span>Contact Me</span>
            </a>
          </motion.div>

          {/* Metric Dashboard */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 max-w-3xl w-full"
          >
            <div className="glassmorphism-card p-5 rounded-xl flex flex-col items-center justify-center text-center">
              <FaBrain className="text-2xl text-purple-400 mb-2" />
              <span className="font-mono text-xl sm:text-2xl font-bold text-white">48,000+</span>
              <span className="text-xs text-gray-400 font-mono">Listings Dataset Modeled</span>
            </div>
            
            <div className="glassmorphism-card p-5 rounded-xl flex flex-col items-center justify-center text-center">
              <FaMicrochip className="text-2xl text-cyan-400 mb-2" />
              <span className="font-mono text-xl sm:text-2xl font-bold text-white">10+ Routes</span>
              <span className="text-xs text-gray-400 font-mono">Flask + Auth & SQLite</span>
            </div>

            <div className="glassmorphism-card p-5 rounded-xl flex flex-col items-center justify-center text-center col-span-2 md:col-span-1">
              <FaDatabase className="text-2xl text-pink-400 mb-2" />
              <span className="font-mono text-xl sm:text-2xl font-bold text-white">Interactive</span>
              <span className="text-xs text-gray-400 font-mono">Plotly & Tableau BI</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Ambient bottom divider line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-800 to-transparent"></div>
    </section>
  );
};

export default Hero;
