import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaBrain, FaGlobe, FaRegFolderOpen, FaChartLine, FaTable, FaTerminal, FaStar } from 'react-icons/fa';

// Component to render high-fidelity CSS/SVG project screenshots/mockups
const ProjectScreenshot = ({ id, title, category }) => {
  const isMl = category === 'ml';

  // Customize screenshots based on project IDs
  if (id === 'airbnb-predictor') {
    return (
      <div className="relative w-full h-48 overflow-hidden bg-slate-950 border-b border-gray-800/80 flex flex-col p-4 font-mono text-[10px] text-gray-400">
        <div className="flex justify-between items-center pb-2 border-b border-slate-900 mb-2">
          <span className="text-cyan-400 font-bold">&gt; airbnb_price_model.py</span>
          <span className="text-green-500">TRAINED</span>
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
          <div className="absolute right-2 top-2 bg-slate-900/90 border border-cyan-500/20 px-2 py-1 rounded text-[8px]">
            <p className="text-white">R² Score: 0.912</p>
            <p className="text-cyan-400">MSE: 12.04</p>
          </div>
        </div>
        <div className="mt-2 text-[8px] text-slate-500 flex justify-between">
          <span>LISTINGS: 48,254</span>
          <span>EPOCHS: 150/150</span>
        </div>
      </div>
    );
  }

  if (id === 'neuralscribe-digit-rec') {
    return (
      <div className="relative w-full h-48 overflow-hidden bg-slate-950 border-b border-gray-800/80 flex p-4 font-mono text-[10px] text-gray-400 gap-4">
        {/* Draw Area Canvas Mock */}
        <div className="w-[45%] h-full border border-slate-800 rounded bg-slate-900/60 flex items-center justify-center relative">
          <svg className="w-[80%] h-[80%] text-cyan-400" viewBox="0 0 40 40">
            <path d="M 12,12 Q 22,10 25,18 T 18,32" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="animate-pulse" />
          </svg>
          <span className="absolute bottom-1 left-1 text-[7px] text-slate-500">CANVAS_FEED</span>
        </div>
        {/* Classification Probability Chart */}
        <div className="w-[55%] flex flex-col justify-center gap-1.5">
          <div className="text-white text-[9px] font-bold border-b border-slate-900 pb-1 mb-1">INFERENCE:</div>
          <div>
            <div className="flex justify-between text-[8px] mb-0.5">
              <span>Digit 7</span>
              <span className="text-cyan-400">98.6%</span>
            </div>
            <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-cyan-400" style={{ width: '98.6%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-[8px] mb-0.5">
              <span>Digit 2</span>
              <span className="text-purple-400">0.8%</span>
            </div>
            <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-purple-500" style={{ width: '8%' }}></div>
            </div>
          </div>
          <span className="text-[7px] text-emerald-400 mt-1">// PYTORCH_CNN</span>
        </div>
      </div>
    );
  }

  if (id === 'rbac-system') {
    return (
      <div className="relative w-full h-48 overflow-hidden bg-slate-950 border-b border-gray-800/80 flex flex-col p-4 font-mono text-[9px] text-gray-400">
        <div className="flex justify-between items-center pb-2 border-b border-slate-900 mb-2">
          <span className="text-white font-bold flex items-center gap-1"><FaTable className="text-cyan-400" /> user_registry.db</span>
          <span className="text-cyan-400">STATUS: SECURE</span>
        </div>
        {/* Mock database table */}
        <div className="space-y-1.5 flex-grow justify-center flex flex-col">
          <div className="grid grid-cols-3 text-slate-500 border-b border-slate-900 pb-1 text-[8px]">
            <span>USER_ID</span>
            <span>ROLE</span>
            <span>POLICIES</span>
          </div>
          <div className="grid grid-cols-3 text-slate-300">
            <span className="text-white truncate">Riyanshi G.</span>
            <span className="text-purple-400">Admin</span>
            <span className="text-green-400">ALL_PERMS</span>
          </div>
          <div className="grid grid-cols-3 text-slate-300">
            <span className="truncate">Guest_2041</span>
            <span className="text-gray-400">Visitor</span>
            <span className="text-yellow-400">READ_ONLY</span>
          </div>
        </div>
        <div className="mt-2 text-[8px] text-slate-600 flex justify-between">
          <span>SQLITE_MIGRATED</span>
          <span>ROLES: 4</span>
        </div>
      </div>
    );
  }

  if (id === 'sentimentpulse-bert') {
    return (
      <div className="relative w-full h-48 overflow-hidden bg-slate-950 border-b border-gray-800/80 flex flex-col p-4 font-mono text-[10px] text-gray-400 justify-between">
        <div className="flex justify-between items-center pb-1.5 border-b border-slate-900">
          <span className="text-pink-400 font-bold">bert-base-sentiment</span>
          <span className="text-green-400">ONLINE</span>
        </div>
        {/* Text Input Panel Mock */}
        <div className="p-2 bg-slate-900/60 border border-slate-800 rounded text-[8px] italic text-slate-300 leading-tight">
          "This model is performing perfectly under high scale!"
        </div>
        {/* Sentiment Gauge dial */}
        <div className="flex items-center justify-between text-xs pt-1">
          <span className="text-green-400 font-bold">POLARITY: POSITIVE</span>
          <span className="bg-green-950/45 border border-green-500/30 text-green-400 text-[9px] px-1.5 py-0.5 rounded font-bold">
            Score: 94%
          </span>
        </div>
      </div>
    );
  }

  if (id === 'api-aggregator-system') {
    return (
      <div className="relative w-full h-48 overflow-hidden bg-slate-950 border-b border-gray-800/80 flex flex-col p-4 font-mono text-[9px] text-gray-400">
        <div className="flex justify-between items-center pb-2 border-b border-slate-900 mb-2">
          <span className="text-white font-bold flex items-center gap-1"><FaTerminal className="text-cyan-400" /> api_query_console</span>
          <span className="text-green-400">200 OK</span>
        </div>
        {/* JSON response mockup */}
        <pre className="text-slate-300 text-[8px] bg-slate-900/50 p-2 rounded flex-grow overflow-hidden leading-tight">
{`{
  "status": "active",
  "endpoint": "/v1/metrics",
  "cache_hits": 4512,
  "load_time": "12.4ms",
  "aggregations": ["TAT", "DB_LOGS"]
}`}
        </pre>
      </div>
    );
  }

  // Generative art for dynamically fetched repositories
  return (
    <div className="relative w-full h-48 overflow-hidden bg-slate-950 border-b border-gray-800/80 flex items-center justify-center">
      <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/20 to-slate-950 pointer-events-none"></div>

      {isMl ? (
        <svg className="w-full h-full p-8 text-purple-500/20" viewBox="0 0 100 50">
          <circle cx="20" cy="25" r="3" className="fill-cyan-400" />
          <circle cx="50" cy="15" r="3" className="fill-purple-400" />
          <circle cx="50" cy="35" r="3" className="fill-purple-400" />
          <circle cx="80" cy="25" r="3" className="fill-pink-400" />
          <line x1="20" y1="25" x2="50" y2="15" stroke="currentColor" strokeWidth="0.5" />
          <line x1="20" y1="25" x2="50" y2="35" stroke="currentColor" strokeWidth="0.5" />
          <line x1="50" y1="15" x2="80" y2="25" stroke="currentColor" strokeWidth="0.5" />
          <line x1="50" y1="35" x2="80" y2="25" stroke="currentColor" strokeWidth="0.5" />
          <path d="M 5 45 Q 40 10 95 45" fill="none" stroke="rgba(0, 240, 255, 0.4)" strokeWidth="1" />
        </svg>
      ) : (
        <svg className="w-full h-full p-8 text-cyan-500/20" viewBox="0 0 100 50">
          <rect x="10" y="10" width="80" height="30" rx="2" stroke="currentColor" strokeWidth="0.5" />
          <line x1="10" y1="18" x2="90" y2="18" stroke="currentColor" strokeWidth="0.5" />
          <path d="M 30 28 L 22 33 L 30 38" stroke="#00f0ff" strokeWidth="1" fill="none" />
          <path d="M 70 28 L 78 33 L 70 38" stroke="#9d4edd" strokeWidth="1" fill="none" />
          <line x1="53" y1="26" x2="47" y2="40" stroke="#ff007f" strokeWidth="1" />
        </svg>
      )}

      {/* Code tag overlay */}
      <div className="absolute bottom-3 left-4 text-[9px] font-mono text-slate-500 uppercase tracking-widest truncate max-w-[80%]">
        {title}
      </div>
    </div>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [githubProjects, setGithubProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorOccurred, setErrorOccurred] = useState(false);

  // Fallback data with local items matching requested credentials
  const fallbackProjects = [
    {
      id: 'airbnb-predictor',
      title: 'Airbnb Listings Analyzer & Predictor',
      category: 'ml',
      description: 'An AI engine parsing over 48,000 listings to forecast pricing trends, leveraging robust regression models and Tableau business intelligence panels.',
      tech: ['Python', 'Scikit-learn', 'Pandas', 'Tableau', 'Matplotlib'],
      github: 'https://github.com/riyanshigaur8-ai',
      demo: null,
      featured: true
    },
    {
      id: 'neuralscribe-digit-rec',
      title: 'NeuralScribe Digit Recognizer',
      category: 'ml',
      description: 'An interactive handwritten digit drawing canvas connected to a convolutional neural network built with PyTorch, achieving 98.6% inference accuracy.',
      tech: ['PyTorch', 'CNN', 'FastAPI', 'HTML5 Canvas', 'React.js'],
      github: 'https://github.com/riyanshigaur8-ai',
      demo: 'https://github.com/riyanshigaur8-ai',
      featured: true
    },
    {
      id: 'rbac-system',
      title: 'Role-Based Access Management',
      category: 'web',
      description: 'A secure full-stack platform managing users, roles, and administrative credentials, supported by sqlite/sqlalchemy databases.',
      tech: ['React.js', 'Flask', 'SQLite', 'SQLAlchemy', 'Tailwind CSS'],
      github: 'https://github.com/riyanshigaur8-ai',
      demo: null,
      featured: false
    },
    {
      id: 'sentimentpulse-bert',
      title: 'SentimentPulse Natural Language Analyzer',
      category: 'ml',
      description: 'A BERT-powered sentiment dashboard evaluating text input in real-time, mapping polarity weights onto interactive react charts.',
      tech: ['Python', 'HuggingFace', 'Transformers', 'FastAPI', 'React.js'],
      github: 'https://github.com/riyanshigaur8-ai',
      demo: 'https://github.com/riyanshigaur8-ai',
      featured: false
    },
    {
      id: 'api-aggregator-system',
      title: 'REST API Aggregator Engine',
      category: 'web',
      description: 'A high-throughput service fetching, caching, and consolidating metadata schemas from multi-domain public REST APIs.',
      tech: ['React.js', 'Spring Boot', 'MySQL', 'REST APIs', 'Vite'],
      github: 'https://github.com/riyanshigaur8-ai',
      demo: null,
      featured: false
    }
  ];

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        setLoading(true);
        const res = await fetch('https://api.github.com/users/riyanshigaur8-ai/repos?sort=updated&per_page=30');
        if (!res.ok) {
          throw new Error('Failed to fetch repos');
        }
        const data = await res.json();
        
        if (data && Array.isArray(data) && data.length > 0) {
          const mapped = data.map((repo, idx) => {
            const description = repo.description || 'Intelligent repository containing modular configurations and clean code logic.';
            const name = repo.name.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
            
            const repoContent = (repo.name + ' ' + description + ' ' + (repo.language || '')).toLowerCase();
            const isMl = 
              repoContent.includes('ml') || 
              repoContent.includes('machine-learning') || 
              repoContent.includes('deep-learning') || 
              repoContent.includes('ai') || 
              repoContent.includes('predict') || 
              repoContent.includes('neural') || 
              repoContent.includes('classifier') || 
              repoContent.includes('nlp') ||
              repoContent.includes('python') ||
              repoContent.includes('dataset') ||
              repoContent.includes('data');

            return {
              id: repo.id.toString(),
              title: name,
              category: isMl ? 'ml' : 'web',
              description: description,
              tech: repo.topics && repo.topics.length > 0 ? repo.topics.slice(0, 5) : [repo.language || 'Software', 'AI/ML'],
              github: repo.html_url,
              demo: repo.homepage || null,
              featured: idx < 2 // Highlight the top 2 repositories as featured
            };
          });
          setGithubProjects(mapped);
          setErrorOccurred(false);
        } else {
          setErrorOccurred(true);
        }
      } catch (err) {
        console.error(err);
        setErrorOccurred(true);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  const projectsToDisplay = errorOccurred ? fallbackProjects : githubProjects;

  const filteredProjects = filter === 'all' 
    ? projectsToDisplay 
    : projectsToDisplay.filter(p => p.category === filter);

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
          <div className="h-[2px] w-24 bg-gradient-to-r from-cyan-500 to-purple-600 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {[
            { id: 'all', label: 'All' },
            { id: 'ml', label: 'Machine Learning & Deep Learning' },
            { id: 'web', label: 'Web & API Integrations' }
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

        {/* Loading & Error States */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="h-10 w-10 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 font-mono text-sm text-gray-400 animate-pulse">Syncing repositories with GitHub API...</p>
          </div>
        ) : (
          <motion.div 
            layout 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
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
                  className="glassmorphism-card rounded-2xl overflow-hidden border border-gray-800/80 flex flex-col justify-between group hover:border-cyan-500/35 hover:shadow-[0_0_30px_rgba(0,240,255,0.15)] bg-slate-950/40 h-full"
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

                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors duration-300 truncate">
                        {project.title}
                      </h3>
                      
                      <p className="text-sm text-gray-400 leading-relaxed min-h-[72px] line-clamp-3">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Content: Technology Badges & Links */}
                  <div className="px-6 pb-6 pt-2">
                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-5 h-[56px] overflow-hidden content-start">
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
                      
                      {project.demo ? (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors duration-300"
                        >
                          <span>Live Demo</span>
                          <FaExternalLinkAlt className="text-[10px]" />
                        </a>
                      ) : (
                        <span className="text-[10px] font-mono text-gray-600 italic">Static Module</span>
                      )}
                    </div>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Empty placeholder */}
        {!loading && filteredProjects.length === 0 && (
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
