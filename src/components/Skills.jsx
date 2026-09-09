import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaCode, 
  FaBrain, 
  FaGlobe, 
  FaServer, 
  FaTools, 
  FaPython, 
  FaDatabase, 
  FaReact, 
  FaGitAlt, 
  FaGithub, 
  FaLaptopCode, 
  FaChartBar, 
  FaChartLine,
  FaCogs,
  FaFlask,
  FaBootstrap,
  FaLayerGroup,
  FaTerminal
} from 'react-icons/fa';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const coreHighlights = [
    { name: 'Python', role: 'Language', icon: <FaPython className="text-cyan-400" /> },
    { name: 'Scikit-learn', role: 'ML Pipeline', icon: <FaBrain className="text-purple-400" /> },
    { name: 'Flask', role: 'Backend API', icon: <FaFlask className="text-cyan-300" /> },
    { name: 'Plotly', role: 'Interactive BI', icon: <FaChartLine className="text-cyan-400" /> },
    { name: 'SQLite', role: 'Persistence', icon: <FaDatabase className="text-blue-400" /> },
    { name: 'Pandas', role: 'Data Wrangling', icon: <FaDatabase className="text-teal-400" /> },
    { name: 'Bootstrap', role: 'UI Framework', icon: <FaBootstrap className="text-purple-400" /> },
    { name: 'Tableau', role: 'Analytics', icon: <FaChartBar className="text-green-400" /> },
    { name: 'Git', role: 'Version Control', icon: <FaGitAlt className="text-orange-500" /> }
  ];

  const skillCategories = [
    {
      id: 'ml',
      title: 'Machine Learning & AI',
      icon: <FaBrain className="h-6 w-6 text-purple-400" />,
      tagline: 'Statistical learning models, evaluation pipelines & predictive inference',
      glowColor: 'border-purple-500/30 hover:border-purple-500/60 hover:shadow-[0_0_30px_rgba(157,78,221,0.2)]',
      accent: 'purple',
      skills: [
        { name: 'Python', icon: <FaPython className="text-cyan-400" />, tag: 'Core Language', desc: 'Object-oriented programming, data structures & NumPy' },
        { name: 'Scikit-learn', icon: <FaBrain className="text-purple-400" />, tag: 'Model Training', desc: 'Pipelines, cross-validation & hyperparameter tuning' },
        { name: 'Random Forest & Regression', icon: <FaChartLine className="text-pink-400" />, tag: 'Ensemble Learning', desc: 'Price estimation, feature importance & log-transforms' },
        { name: 'Logistic Regression', icon: <FaBrain className="text-purple-300" />, tag: 'Classification', desc: 'Binary risk scoring, odds ratio & threshold tuning' },
        { name: 'Feature Engineering', icon: <FaCogs className="text-emerald-400" />, tag: 'Preprocessing', desc: 'Encoding, imputation, scaling & dimension transformation' }
      ]
    },
    {
      id: 'analytics',
      title: 'Analytics & Dashboards',
      icon: <FaChartBar className="h-6 w-6 text-cyan-400" />,
      tagline: 'Translating high-dimensional datasets into real-time decision dashboards',
      glowColor: 'border-cyan-500/30 hover:border-cyan-500/60 hover:shadow-[0_0_30px_rgba(0,240,255,0.2)]',
      accent: 'cyan',
      skills: [
        { name: 'Plotly Dashboards', icon: <FaChartLine className="text-cyan-400" />, tag: 'Interactive BI', desc: 'Multi-panel views, scatter maps & reactive filters' },
        { name: 'Tableau BI', icon: <FaChartBar className="text-blue-400" />, tag: 'Visual Analytics', desc: 'Telemetry patterns, failure clustering & KPI reports' },
        { name: 'Pandas & NumPy', icon: <FaDatabase className="text-teal-400" />, tag: 'Data Wrangling', desc: '48,000+ row aggregations, cleaning & EDA' },
        { name: 'Model Evaluation', icon: <FaChartBar className="text-green-400" />, tag: 'Metrics & Testing', desc: 'Precision, Recall, F1-Score, R² & Mean Squared Error' }
      ]
    },
    {
      id: 'backend',
      title: 'Backend & Database Systems',
      icon: <FaServer className="h-6 w-6 text-green-400" />,
      tagline: 'Robust application backends with authentication, session state & storage',
      glowColor: 'border-green-500/30 hover:border-green-500/60 hover:shadow-[0_0_30px_rgba(34,197,94,0.2)]',
      accent: 'green',
      skills: [
        { name: 'Flask Framework', icon: <FaFlask className="text-cyan-300" />, tag: '10+ REST Routes', desc: 'Modular architecture, request routing & Jinja templates' },
        { name: 'User Authentication', icon: <FaCogs className="text-emerald-400" />, tag: 'Security & Auth', desc: 'Session tokens, password hashing & profile management' },
        { name: 'SQLite & SQLAlchemy', icon: <FaDatabase className="text-blue-400" />, tag: 'Data Persistence', desc: 'Per-user prediction history, relational schemas & queries' },
        { name: 'REST APIs & Endpoints', icon: <FaServer className="text-teal-400" />, tag: 'Interface Layer', desc: 'JSON payloads, asynchronous endpoints & HTTP status codes' }
      ]
    },
    {
      id: 'frontend',
      title: 'Frontend & UI Frameworks',
      icon: <FaGlobe className="h-6 w-6 text-pink-400" />,
      tagline: 'Modern, responsive interfaces designed for intuitive user experiences',
      glowColor: 'border-pink-500/30 hover:border-pink-500/60 hover:shadow-[0_0_30px_rgba(236,72,153,0.2)]',
      accent: 'pink',
      skills: [
        { name: 'Bootstrap Framework', icon: <FaBootstrap className="text-purple-400" />, tag: 'CSS Grid & Flex', desc: 'Responsive layouts, navigation bars & modal workflows' },
        { name: 'React 19 & Tailwind CSS', icon: <FaReact className="text-cyan-300" />, tag: 'Component UI', desc: 'State hooks, reactive DOM & modern utility styling' },
        { name: 'HTML5 & Modern CSS3', icon: <FaCode className="text-orange-400" />, tag: 'Markup & Styles', desc: 'Semantic tags, cyber gradients & custom animations' },
        { name: 'JavaScript (ES6+)', icon: <FaCode className="text-yellow-400" />, tag: 'Client Logic', desc: 'DOM manipulation, async/await & client-side validation' }
      ]
    },
    {
      id: 'tools',
      title: 'Engineering Tools & Workflow',
      icon: <FaTools className="h-6 w-6 text-yellow-400" />,
      tagline: 'Version control, developer toolchains and deployment automation',
      glowColor: 'border-yellow-500/30 hover:border-yellow-500/60 hover:shadow-[0_0_30px_rgba(234,179,8,0.2)]',
      accent: 'yellow',
      skills: [
        { name: 'Git & GitHub', icon: <FaGithub className="text-white" />, tag: 'Version Control', desc: 'Branching strategies, pull requests & code review workflows' },
        { name: 'VS Code & Jupyter', icon: <FaLaptopCode className="text-blue-400" />, tag: 'IDE Environment', desc: 'Interactive notebook prototyping & debugging pipelines' },
        { name: 'Vercel Deployment', icon: <FaGlobe className="text-cyan-400" />, tag: 'Hosting & CI/CD', desc: 'Automated Git builds, edge caching & production hosting' }
      ]
    }
  ];

  const filteredCategories = activeCategory === 'all'
    ? skillCategories
    : skillCategories.filter((c) => c.id === activeCategory);

  return (
    <section id="skills" className="py-24 relative tech-grid bg-slate-950/20">
      {/* Decorative Ornaments */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-[110px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-purple-500/5 rounded-full blur-[110px] pointer-events-none"></div>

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
            &lt; <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Tech Stack & Competencies</span> /&gt;
          </motion.h2>
          <p className="text-gray-400 font-mono text-sm mt-3">Production toolset, machine learning pipelines, and software engineering capabilities</p>
          <div className="h-[2px] w-24 bg-gradient-to-r from-cyan-500 to-purple-600 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Flagship Production Stack Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 p-6 rounded-2xl border border-cyan-500/20 bg-slate-950/70 glassmorphism shadow-[0_0_30px_rgba(0,240,255,0.06)]"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-4 border-b border-gray-800/80 mb-5">
            <div className="flex items-center space-x-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
              </span>
              <span className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-wider">
                // Core Production Toolbelt
              </span>
            </div>
            <span className="font-mono text-xs text-gray-400">
              Verified in live full-stack ML apps & virtual analytics engagements
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-3">
            {coreHighlights.map((tech) => (
              <div
                key={tech.name}
                className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-900/60 border border-gray-800/90 hover:border-cyan-400/50 hover:bg-slate-900 hover:shadow-[0_0_15px_rgba(0,240,255,0.15)] transition-all duration-300 transform hover:-translate-y-1 group"
              >
                <div className="text-xl mb-1.5 group-hover:scale-110 transition-transform duration-300">
                  {tech.icon}
                </div>
                <span className="font-mono text-xs font-bold text-white group-hover:text-cyan-300 text-center truncate w-full">
                  {tech.name}
                </span>
                <span className="font-mono text-[9px] text-gray-400 truncate w-full text-center mt-0.5">
                  {tech.role}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {[
            { id: 'all', label: 'All Domains' },
            { id: 'ml', label: 'Machine Learning & AI' },
            { id: 'analytics', label: 'Analytics & BI' },
            { id: 'backend', label: 'Backend & Databases' },
            { id: 'frontend', label: 'Frontend & UI' },
            { id: 'tools', label: 'Workflow & Tools' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={`px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-wider border transition-all duration-300 ${
                activeCategory === tab.id
                  ? 'bg-cyan-500/10 border-cyan-400 text-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.2)]'
                  : 'bg-transparent border-gray-800 text-gray-400 hover:text-white hover:border-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Categorized Skills Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((category) => (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className={`glassmorphism-card p-6 sm:p-8 rounded-2xl border transition-all duration-300 bg-slate-950/60 flex flex-col justify-between ${category.glowColor}`}
              >
                <div>
                  {/* Category Card Header */}
                  <div className="flex items-start justify-between gap-4 pb-5 border-b border-gray-800/80 mb-6">
                    <div className="flex items-center space-x-3.5">
                      <div className="p-3 bg-slate-900 rounded-xl border border-gray-800 shadow-md">
                        {category.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white font-mono">{category.title}</h3>
                        <p className="text-xs text-gray-400 font-mono mt-0.5">{category.tagline}</p>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] px-2.5 py-1 rounded bg-gray-900 border border-gray-800 text-gray-400 whitespace-nowrap">
                      {category.skills.length} Skills
                    </span>
                  </div>

                  {/* Skill Items Grid (Modern Badges instead of tracking bars) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="p-3.5 rounded-xl bg-slate-900/70 border border-gray-800/90 hover:border-cyan-500/40 hover:bg-slate-900/90 transition-all duration-300 group/skill flex flex-col justify-between"
                      >
                        <div className="flex items-start justify-between gap-2 mb-1.5">
                          <div className="flex items-center space-x-2.5">
                            <span className="text-base group-hover/skill:scale-110 transition-transform duration-300">
                              {skill.icon}
                            </span>
                            <h4 className="text-sm font-bold text-white group-hover/skill:text-cyan-300 transition-colors font-mono">
                              {skill.name}
                            </h4>
                          </div>
                        </div>

                        <p className="text-xs text-gray-400 leading-relaxed font-sans mb-2">
                          {skill.desc}
                        </p>

                        <div className="pt-2 border-t border-gray-850 flex justify-between items-center">
                          <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-gray-950 border border-gray-800 text-cyan-400/90">
                            {skill.tag}
                          </span>
                          <span className="text-[10px] text-green-400 font-mono flex items-center gap-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-green-400"></span>
                            <span>Active</span>
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;
