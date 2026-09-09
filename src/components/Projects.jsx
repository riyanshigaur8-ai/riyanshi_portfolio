import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaGithub, 
  FaExternalLinkAlt, 
  FaBrain, 
  FaGlobe, 
  FaRegFolderOpen, 
  FaChartLine, 
  FaTable, 
  FaTerminal, 
  FaStar,
  FaCogs,
  FaHeart
} from 'react-icons/fa';

// Component to render high-fidelity CSS/SVG project screenshots/mockups
const ProjectScreenshot = ({ id, title, category }) => {
  if (id === 'airbnb-predictor') {
    return (
      <div className="relative w-full h-48 overflow-hidden bg-slate-950 border-b border-gray-800/80 flex flex-col p-4 font-mono text-[10px] text-gray-400">
        <div className="flex justify-between items-center pb-2 border-b border-slate-900 mb-2">
          <span className="text-cyan-400 font-bold">&gt; airbnb_price_model.py</span>
          <span className="text-green-400 font-semibold px-2 py-0.5 bg-green-950/40 rounded border border-green-500/30">
            PLOTLY 4-PANEL
          </span>
        </div>
        <div className="flex-grow flex items-end gap-1.5 relative">
          {/* Simulated Scatter Regression Graph */}
          <svg className="absolute inset-0 w-full h-full text-slate-800/40" viewBox="0 0 100 50">
            <line x1="0" y1="50" x2="100" y2="0" stroke="#00f0ff" strokeWidth="1" strokeDasharray="1,1" />
            <circle cx="20" cy="45" r="1.5" className="fill-purple-500" />
            <circle cx="35" cy="30" r="1.5" className="fill-purple-500" />
            <circle cx="50" cy="20" r="1.5" className="fill-cyan-500" />
            <circle cx="65" cy="25" r="1.5" className="fill-purple-500" />
            <circle cx="80" cy="10" r="1.5" className="fill-cyan-500 animate-pulse" />
          </svg>
          <div className="absolute right-2 top-2 bg-slate-900/90 border border-cyan-500/20 px-2 py-1 rounded text-[8px] space-y-0.5">
            <p className="text-white font-bold">Target R²: 0.60+</p>
            <p className="text-cyan-400">Model: Scikit-learn</p>
          </div>
        </div>
        <div className="mt-2 text-[8px] text-slate-500 flex justify-between border-t border-slate-900 pt-1.5">
          <span className="text-cyan-300">NYC LISTINGS: 48,000+</span>
          <span className="text-purple-300">FLASK: 10+ ROUTES</span>
        </div>
      </div>
    );
  }

  if (id === 'forgemind-ai') {
  return (
    <div className="relative w-full h-48 overflow-hidden bg-slate-950 border-b border-gray-800/80 flex flex-col p-4 font-mono text-[9px] text-gray-400">

      {/* Header */}
      <div className="flex justify-between items-center pb-2 border-b border-slate-900 mb-2">
        <span className="text-purple-400 font-bold">
          &gt; forgemind_orchestrator.py
        </span>

        <span className="text-cyan-400 font-semibold px-2 py-0.5 bg-cyan-950/40 rounded border border-cyan-500/30">
          GOOGLE ADK + GEMINI
        </span>
      </div>

      {/* Agent Network */}
      <div className="space-y-1.5 flex-grow justify-center flex flex-col">

        <div className="flex justify-between items-center">
          <span className="text-slate-300">SkillLens</span>
          <span className="text-emerald-400 font-bold">
            SKILL ANALYSIS
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-slate-300">ProjectScout</span>
          <span className="text-cyan-400 font-bold">
            PROJECT RECOMMENDATION
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-slate-300">SprintPlanner</span>
          <span className="text-purple-400 font-bold">
            ROADMAP GENERATION
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-slate-300">PortfolioForge</span>
          <span className="text-pink-400 font-bold">
            ATS / PORTFOLIO REVIEW
          </span>
        </div>

        {/* Agent orchestration indicator */}
        <div className="mt-1.5">
          <div className="flex justify-between text-[8px] mb-0.5">
            <span className="text-slate-300">
              Multi-Agent Orchestration
            </span>
            <span className="text-emerald-400 font-bold">
              4 / 4 ACTIVE
            </span>
          </div>

          <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
            <div
              className="h-full bg-gradient-to-r from-purple-500 via-cyan-400 to-emerald-400"
              style={{ width: '100%' }}
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-2 text-[8px] text-slate-500 flex justify-between border-t border-slate-900 pt-1.5">
        <span>STACK: FASTAPI • REACT • GEMINI • SQLITE</span>
        <span className="text-emerald-400">
          SYSTEM OPERATIONAL
        </span>
      </div>

    </div>
  );
}
  if (id === 'volunteer-registration-system') {
  return (
    <div className="relative w-full h-48 overflow-hidden bg-slate-950 border-b border-gray-800/80 flex flex-col p-4 font-mono text-[9px] text-gray-400">

      {/* Header */}
      <div className="flex justify-between items-center pb-2 border-b border-slate-900 mb-2">
        <span className="text-cyan-300 font-bold">
          &gt; volunteer_registration_system
        </span>

        <span className="text-cyan-400 font-semibold px-2 py-0.5 bg-cyan-950/40 rounded border border-cyan-500/30">
          VOLUNTEER PORTAL
        </span>
      </div>

      {/* Registration System Overview */}
      <div className="space-y-2 flex-grow justify-center flex flex-col">

        <div>
          <div className="flex justify-between text-[8px] mb-0.5">
            <span className="text-slate-300">
              Volunteer Registration
            </span>
            <span className="text-emerald-400 font-bold">
              ACTIVE
            </span>
          </div>

          <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400"
              style={{ width: '94%' }}
            ></div>
          </div>
        </div>

        <div className="grid grid-cols-3 text-slate-500 border-b border-slate-900 pb-1 text-[8px]">
          <span>MODULE</span>
          <span>STATUS</span>
          <span>ACCESS</span>
        </div>

        <div className="grid grid-cols-3 text-slate-300 text-[8px]">
          <span className="text-cyan-400 font-bold">
            Registration
          </span>
          <span className="text-emerald-400">
            READY
          </span>
          <span className="text-purple-300">
            PUBLIC
          </span>
        </div>

        <div className="grid grid-cols-3 text-slate-300 text-[8px]">
          <span className="text-cyan-400 font-bold">
            Volunteer Data
          </span>
          <span className="text-emerald-400">
            MANAGED
          </span>
          <span className="text-purple-300">
            ADMIN
          </span>
        </div>

      </div>

      {/* Footer */}
      <div className="mt-2 text-[8px] text-slate-500 flex justify-between border-t border-slate-900 pt-1.5">
        <span>REGISTRATION • MANAGEMENT • ADMINISTRATION</span>
        <span className="text-cyan-400">
          SYSTEM ONLINE
        </span>
      </div>

    </div>
  );
}
  if (id === 'she-can-foundation') {
    return (
      <div className="relative w-full h-48 overflow-hidden bg-slate-950 border-b border-gray-800/80 flex flex-col p-4 font-mono text-[9px] text-gray-400 justify-between">
        <div className="flex justify-between items-center pb-2 border-b border-slate-900">
          <span className="text-pink-400 font-bold flex items-center gap-1">
            <FaHeart className="text-pink-500 text-[10px]" /> She Can Foundation Portal
          </span>
          <span className="text-green-400 px-2 py-0.5 bg-green-950/30 rounded border border-green-500/30">
            COMMUNITY LIVE
          </span>
        </div>
        {/* Visual Community Banner Mockup */}
        <div className="p-3 bg-slate-900/60 border border-slate-800 rounded text-[9px] text-slate-300 leading-relaxed">
          <div className="flex items-center justify-between text-pink-300 font-bold mb-1">
            <span>Women Empowerment & Tech Education</span>
            <span className="text-cyan-400 text-[8px]">ACTIVE OUTREACH</span>
          </div>
          <p className="text-slate-400 text-[8px]">
            Interactive resource portal featuring mentorship workshops, leadership pathways, and volunteer registrations.
          </p>
        </div>
        <div className="text-[8px] text-slate-500 flex justify-between border-t border-slate-900 pt-1.5">
          <span className="text-cyan-300">STACKBLITZ DEPLOYED</span>
          <span className="text-pink-400">RESPONSIVE UI</span>
        </div>
      </div>
    );
  }

  // Generative art fallback
  return (
    <div className="relative w-full h-48 overflow-hidden bg-slate-950 border-b border-gray-800/80 flex items-center justify-center">
      <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none"></div>
      <div className="text-center font-mono text-xs text-slate-500">
        &lt; {title} /&gt;
      </div>
    </div>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState('all');

  // Curated showcase matching LinkedIn and user preference (strictly ends with She Can Foundation Portal)
  const curatedProjects = [
    {
      id: 'airbnb-predictor',
      title: 'Airbnb AI Price Prediction Model & Dashboard',
      category: 'ml',
      description: 'End-to-end full-stack ML application. Trained a Scikit-learn price prediction model on 48,000+ real NYC listings with 6 engineered features. Features a 4-panel Plotly dashboard with live scatter map, 10+ Flask routes with user auth, and SQLite history.',
      tech: ['Python', 'Scikit-learn', 'Flask', 'Plotly', 'SQLite', 'Pandas', 'Bootstrap'],
      github: 'https://github.com/riyanshigaur8-ai/Airbnb-ai-price-prediction',
      demo: null,
      featured: true
    },
    {
  id: 'forgemind-ai',

  title: 'ForgeMind AI — Multi-Agent Career Operating System',

  category: 'ai',

  description: 'AI-powered career operating system built with a multi-agent architecture. ForgeMind uses specialized AI agents to analyze skills, recommend projects, generate personalized learning sprints, and improve resumes and portfolios through an intelligent career workflow.',

  tech: [
    'Python',
    'Google ADK',
    'Gemini 2.5 Flash',
    'FastAPI',
    'React',
    'Vite',
    'SQLAlchemy',
    'SQLite',
    'JWT Authentication',
    'Multi-Agent AI'
  ],

  github: 'https://github.com/riyanshigaur8-ai/ForgeMind-AI',

  demo: 'https://forgemind-ai-two.vercel.app',

  featured: true
},
    {
  id: 'volunteer-registration-system',

  title: 'VolunteerHub — Volunteer Registration System',

  category: 'web',

  description: 'A web-based volunteer registration system designed to streamline volunteer onboarding and collect participant information through a simple and organized registration interface.',

  tech: ['HTML', 'CSS', 'JavaScript', 'Web Development', 'Form Handling'],

  github: 'https://github.com/riyanshigaur8-ai/volunteer-registration-system',

  demo: 'https://volunteer-registration-system-cyan.vercel.app/',

  featured: false
},
    {
      id: 'she-can-foundation',
      title: 'She Can Foundation Portal',
      category: 'web',
      description: 'A responsive community platform built to champion women empowerment and educational initiatives. Provides interactive program guides, community announcements, and social impact outreach workflows.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Vite'],
      github: 'https://github.com/riyanshigaur8-ai/She_Can_Foundation_portal',
      demo: 'https://stackblitz.com/edit/stackblitz-starters-9gwn97ph',
      featured: false
    }
  ];

  const filteredProjects = filter === 'all' 
    ? curatedProjects 
    : curatedProjects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-slate-950/10">
      {/* Glow backgrounds */}
      <div className="absolute top-1/3 left-1/4 w-[40vw] h-[40vw] bg-purple-500/5 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-1/3 right-1/4 w-[40vw] h-[40vw] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2"
          >
            &lt; <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Selected Projects</span> /&gt;
          </motion.h2>
          <p className="text-gray-400 font-mono text-sm mt-3">Curated production ML applications, data science models, and community platforms</p>
          <div className="h-[2px] w-24 bg-gradient-to-r from-cyan-500 to-purple-600 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {[
            { id: 'all', label: 'All Projects' },
            { id: 'ml', label: 'Machine Learning & BI' },
            { id: 'web', label: 'Web Applications' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              id={`filter-btn-${tab.id}`}
              className={`px-5 py-2.5 rounded-lg font-mono text-xs uppercase tracking-wider border transition-all duration-300 ${
                filter === tab.id
                  ? 'bg-cyan-500/10 border-cyan-400 text-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.2)]'
                  : 'bg-transparent border-gray-800 text-gray-400 hover:text-white hover:border-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -6 }}
                className="glassmorphism-card rounded-2xl overflow-hidden border border-gray-800/80 flex flex-col justify-between group hover:border-cyan-500/35 hover:shadow-[0_0_30px_rgba(0,240,255,0.15)] bg-slate-950/50 h-full"
              >
                {/* Top content: Screenshot and metadata */}
                <div>
                  {/* Visual Screenshot / Mockup container */}
                  <div className="relative">
                    <ProjectScreenshot id={project.id} title={project.title} category={project.category} />
                    
                    {/* Optional Featured Badge */}
                    {project.featured && (
                      <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 bg-gradient-to-r from-yellow-500 to-amber-600 text-slate-950 text-[9px] font-extrabold uppercase font-mono px-2.5 py-0.5 rounded shadow-lg animate-pulse">
                        <FaStar className="text-[8px]" />
                        <span>Featured</span>
                      </div>
                    )}
                  </div>

                  {/* Content Details */}
                  <div className="p-6">
                    <div className="flex items-center space-x-2 mb-3">
                      {project.category === 'ml' ? (
                        <FaBrain className="text-purple-400 text-xs" />
                      ) : (
                        <FaGlobe className="text-cyan-400 text-xs" />
                      )}
                      <span className="text-[10px] font-mono text-cyan-400 font-semibold uppercase tracking-widest">
                        {project.category === 'ml' ? 'AI MODEL & PIPELINE' : 'SYS INTERFACE'}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors duration-300">
                      {project.title}
                    </h3>
                    
                    <p className="text-sm text-gray-400 leading-relaxed min-h-[72px]">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Content: Technology Badges & Links */}
                <div className="px-6 pb-6 pt-2">
                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-5 content-start">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded bg-gray-900 text-[10px] font-mono text-gray-400 border border-gray-850 group-hover:border-cyan-500/20 group-hover:text-cyan-200 transition-all duration-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Actions links */}
                  <div className="flex items-center justify-between border-t border-gray-900 pt-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1.5 text-xs font-mono text-gray-400 hover:text-white transition-colors duration-300"
                    >
                      <FaGithub className="text-sm" />
                      <span>Source Code</span>
                    </a>
                    
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors duration-300"
                      >
                        <span>Live Demo</span>
                        <FaExternalLinkAlt className="text-[10px]" />
                      </a>
                    )}
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty placeholder */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 glassmorphism rounded-2xl border border-gray-800/80">
            <FaRegFolderOpen className="h-12 w-12 text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white font-mono mb-2">No projects categorized here</h3>
            <p className="text-gray-400 text-xs">Try selecting another filter above.</p>
          </div>
        )}

      </div>
    </section>
  );
};

export default Projects;
