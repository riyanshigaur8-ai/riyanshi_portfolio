import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaBriefcase, 
  FaCalendarAlt, 
  FaCheckCircle, 
  FaBrain, 
  FaChartBar, 
  FaAward, 
  FaLaptopCode, 
  FaBuilding,
  FaUsers,
  FaCode,
  FaMapMarkerAlt
} from 'react-icons/fa';

const Experience = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [filterType, setFilterType] = useState('all'); // all, internships, projects

  const experiences = [
    {
      id: 'webstack-intern',
      type: 'internship',
      role: 'Full Stack Developer Intern',
      company: 'Webstack Academy',
      location: 'Bangalore, Karnataka (Remote)',
      badge: 'Developer Intern',
      period: 'June 2026 - July 2026',
      icon: <FaLaptopCode className="text-emerald-400" />,
      accentColor: 'emerald',
      tagline: 'Built "Food Genie", an AI-powered food ordering platform using MERN Stack across a 4-week structured program',
      bullets: [
        'Built Food Genie, an AI-powered food ordering platform using MongoDB, Express.js, React.js, and Node.js (MERN) as the primary internship deliverable.',
        'Implemented full-stack architecture including secure user authentication, restaurant and menu browsing, cart state management, and complete checkout order flows.',
        'Engineered responsive REST API endpoints connecting the React.js client to the Node.js + Express backend with database persistence in MongoDB.',
        'Integrated Groq API for review sentiment analysis, AI food description generator, and personalized user recommendations.'
      ],
      skills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'MERN Stack', 'REST APIs', 'Groq API', 'Tailwind CSS']
    },
    {
      id: 'nayepankh-intern',
      type: 'internship',
      role: 'Campus Ambassador Intern',
      company: 'NayePankh Foundation',
      location: 'Delhi (Remote) — UP Govt. Registered NGO',
      badge: 'Community Intern',
      period: 'June 2026 - Present',
      icon: <FaUsers className="text-amber-400" />,
      accentColor: 'amber',
      tagline: 'Student outreach, community expansion, and social impact mission representation',
      bullets: [
        'Recruited 15+ student volunteers to the Foundation through targeted LinkedIn outreach and personal WhatsApp engagement.',
        'Individually addressed queries and communicated the organization\'s educational mission, youth empowerment programs, and social impact.',
        'Represented NayePankh Foundation within campus and social networks, driving awareness and expanding student community outreach.'
      ],
      skills: ['Community Outreach', 'Student Leadership', 'Social Impact', 'Campus Representation', 'Strategic Communication']
    },
    {
      id: 'airbnb-ml',
      type: 'project',
      role: 'ML Engineer & Full-Stack Developer',
      company: 'Independent / Self-Initiated',
      location: 'Noida, India',
      badge: 'Flagship ML Project',
      period: 'April 2026 - Present (6 months)',
      icon: <FaBrain className="text-cyan-400" />,
      accentColor: 'cyan',
      tagline: 'End-to-end AI-powered web application from data preprocessing to deployed product',
      bullets: [
        'Trained a Scikit-learn price prediction model on 48,000+ real NYC Airbnb listings with 6 engineered features.',
        'Engineered an interactive 4-panel Plotly dashboard featuring a live geospatial scatter map and real-time filters for market analysis.',
        'Architected 10+ Flask routes with secure user authentication, interactive booking flow, profile management, and per-user prediction history in SQLite.',
        'Actively pushing model performance: exploring Random Forest regressor with log-transforms targeting R² 0.60+.'
      ],
      skills: ['Python', 'Scikit-learn', 'Flask', 'Plotly', 'SQLite', 'Pandas', 'Bootstrap', 'Git']
    },
    {
      id: 'tata-analytics',
      type: 'internship',
      role: 'Data Analyst (Virtual Experience Intern)',
      company: 'Tata Group — Forage',
      location: 'Virtual Experience',
      badge: 'Virtual Internship',
      period: 'March 2026 (1 month)',
      icon: <FaChartBar className="text-purple-400" />,
      accentColor: 'purple',
      tagline: 'Predictive risk modeling and delinquency classification for enterprise financial workflows',
      bullets: [
        'Built a logistic regression classifier to predict customer delinquency risk on structured financial records.',
        'Conducted exhaustive exploratory data analysis (EDA) to surface high-leverage risk features and correlate default signals.',
        'Evaluated classification performance using precision, recall, and F1-score optimization.',
        'Synthesized analytical findings into a stakeholder-ready executive risk report simulating an authentic enterprise consulting delivery.'
      ],
      skills: ['Python', 'Scikit-learn', 'Logistic Regression', 'Pandas', 'EDA', 'Financial Risk Analytics'],
      certificate: 'GEN AI Powered Data Analytics Virtual Experience'
    },
    {
      id: 'deloitte-analytics',
      type: 'internship',
      role: 'Data Analyst (Virtual Experience Intern)',
      company: 'Deloitte — Forage',
      location: 'Virtual Experience',
      badge: 'Virtual Internship',
      period: 'March 2026 (1 month)',
      icon: <FaLaptopCode className="text-pink-400" />,
      accentColor: 'pink',
      tagline: 'Industrial telemetry analytics, machine breakdown clustering, and operational BI',
      bullets: [
        'Designed a comprehensive multi-view Tableau dashboard analyzing industrial machine failure patterns across geographically dispersed factories.',
        'Uncovered the top 3 high-risk machines and surfaced shift-based failure clustering using structured sensor telemetry.',
        'Formulated and presented 3 prioritized, evidence-based operational recommendations in a simulated client engagement.'
      ],
      skills: ['Tableau', 'Sensor Telemetry', 'Failure Clustering', 'Data Analytics', 'Operational Strategy'],
      certificate: 'Data Analytics Virtual Experience'
    }
  ];

  const certifications = [
    {
      title: 'Google ADK: Build with Gemini Agents',
      issuer: 'Agentic AI Track',
      date: '2026',
      badgeColor: 'border-cyan-500/40 text-cyan-300 bg-cyan-950/20'
    },
    {
      title: 'GEN AI Powered Data Analytics Virtual Experience',
      issuer: 'Tata Group — Forage',
      date: 'March 2026',
      badgeColor: 'border-purple-500/40 text-purple-300 bg-purple-950/20'
    },
    {
      title: 'Data Analytics Virtual Experience',
      issuer: 'Deloitte — Forage',
      date: 'March 2026',
      badgeColor: 'border-pink-500/40 text-pink-300 bg-pink-950/20'
    }
  ];

  const filteredExperiences = filterType === 'all'
    ? experiences
    : experiences.filter((exp) => exp.type === filterType);

  const selectedExp = experiences[activeTab] || experiences[0];

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-slate-950/30">
      {/* Decorative Glow Elements */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-[130px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-purple-500/5 rounded-full blur-[130px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2"
          >
            &lt; <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Internships & Experience</span> /&gt;
          </motion.h2>
          <p className="text-gray-400 font-mono text-sm mt-3">Industry internships, machine learning engineering, and enterprise virtual experiences</p>
          <div className="h-[2px] w-24 bg-gradient-to-r from-cyan-500 to-purple-600 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {[
            { id: 'all', label: 'All Experience' },
            { id: 'internship', label: 'Internships' },
            { id: 'project', label: 'Flagship ML Projects' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setFilterType(tab.id);
                // Reset activeTab to first visible
                const firstIdx = experiences.findIndex(e => tab.id === 'all' || e.type === tab.id);
                if (firstIdx !== -1) setActiveTab(firstIdx);
              }}
              className={`px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-wider border transition-all duration-300 ${
                filterType === tab.id
                  ? 'bg-cyan-500/10 border-cyan-400 text-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.2)]'
                  : 'bg-transparent border-gray-800 text-gray-400 hover:text-white hover:border-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Experience Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Navigation Tabs (Left Column) */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {filteredExperiences.map((exp) => {
              const originalIndex = experiences.findIndex(e => e.id === exp.id);
              const isSelected = activeTab === originalIndex;
              return (
                <button
                  key={exp.id}
                  onClick={() => setActiveTab(originalIndex)}
                  className={`text-left p-4 sm:p-5 rounded-xl border transition-all duration-300 flex items-start space-x-3.5 group ${
                    isSelected
                      ? 'bg-slate-900/90 border-cyan-500/50 shadow-[0_0_20px_rgba(0,240,255,0.15)]'
                      : 'bg-slate-950/40 border-gray-800/80 hover:border-gray-700 hover:bg-slate-900/40'
                  }`}
                >
                  <div className={`p-2.5 rounded-lg flex-shrink-0 transition-transform duration-300 group-hover:scale-110 ${
                    isSelected ? 'bg-cyan-950/60 border border-cyan-500/30' : 'bg-gray-900 border border-gray-800'
                  }`}>
                    {exp.icon}
                  </div>
                  <div className="overflow-hidden w-full">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono text-[11px] text-gray-500 truncate">{exp.period.split(' ')[0]} {exp.period.split(' ')[1] || ''}</span>
                      <span className={`text-[8px] font-mono px-2 py-0.5 rounded uppercase font-semibold flex-shrink-0 ${
                        exp.accentColor === 'emerald'
                          ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-500/30'
                          : exp.accentColor === 'amber'
                          ? 'bg-amber-950/60 text-amber-400 border border-amber-500/30'
                          : exp.accentColor === 'cyan' 
                          ? 'bg-cyan-950/60 text-cyan-400 border border-cyan-500/30'
                          : exp.accentColor === 'purple'
                          ? 'bg-purple-950/60 text-purple-400 border border-purple-500/30'
                          : 'bg-pink-950/60 text-pink-400 border border-pink-500/30'
                      }`}>
                        {exp.badge}
                      </span>
                    </div>
                    <h4 className={`text-sm sm:text-base font-bold truncate mt-1 transition-colors ${
                      isSelected ? 'text-white' : 'text-gray-300 group-hover:text-white'
                    }`}>
                      {exp.role}
                    </h4>
                    <p className="text-xs font-mono text-gray-400 truncate mt-0.5">
                      {exp.company}
                    </p>
                  </div>
                </button>
              );
            })}

            {/* Certifications Banner Card */}
            <div className="mt-4 p-5 rounded-xl border border-gray-800/80 bg-slate-950/40 glassmorphism">
              <div className="flex items-center space-x-2 mb-3 pb-2 border-b border-gray-900 text-yellow-400">
                <FaAward className="h-4 w-4" />
                <span className="font-mono text-xs uppercase font-bold tracking-wider text-gray-300">
                  Verified Credentials
                </span>
              </div>
              <div className="space-y-3">
                {certifications.map((cert, idx) => (
                  <div key={idx} className="text-xs font-mono">
                    <p className="text-white font-semibold flex items-center gap-1.5">
                      <FaCheckCircle className="text-cyan-400 text-[10px] flex-shrink-0" />
                      <span>{cert.title}</span>
                    </p>
                    <p className="text-gray-500 text-[11px] ml-4 mt-0.5">
                      {cert.issuer} · {cert.date}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Details Display (Right Column) */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedExp.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="glassmorphism-card p-6 sm:p-8 rounded-2xl border border-gray-800/90 shadow-2xl relative overflow-hidden bg-slate-950/60"
              >
                {/* Accent top gradient line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500"></div>

                {/* Role and Organization Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-gray-800/80 mb-6">
                  <div>
                    <span className="inline-block font-mono text-xs text-cyan-400 font-semibold uppercase tracking-wider mb-1">
                      {selectedExp.badge}
                    </span>
                    <h3 className="text-2xl font-bold text-white tracking-tight">
                      {selectedExp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-sm font-mono text-purple-300 mt-1.5">
                      <span className="flex items-center gap-1 text-white font-medium">
                        <FaBuilding className="text-xs text-purple-400" />
                        <span>{selectedExp.company}</span>
                      </span>
                      {selectedExp.location && (
                        <span className="flex items-center gap-1 text-xs text-gray-400">
                          <FaMapMarkerAlt className="text-xs text-cyan-400" />
                          <span>{selectedExp.location}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center font-mono text-xs text-gray-400 bg-gray-900/80 px-3.5 py-1.5 rounded-lg border border-gray-800 self-start sm:self-center">
                    <FaCalendarAlt className="mr-2 text-cyan-400" />
                    <span>{selectedExp.period}</span>
                  </div>
                </div>

                {/* Tagline */}
                <p className="text-sm font-mono text-gray-300 italic mb-6 p-3.5 bg-slate-900/50 rounded-lg border border-slate-800/80">
                  "{selectedExp.tagline}"
                </p>

                {/* Bullet Points */}
                <div className="space-y-4 mb-8">
                  <h4 className="text-xs font-mono text-gray-500 uppercase tracking-widest">
                    // Key Responsibilities & Deliverables
                  </h4>
                  <ul className="space-y-3">
                    {selectedExp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start text-sm text-gray-300 leading-relaxed">
                        <span className="text-cyan-400 mr-3 font-mono font-bold mt-0.5">&gt;</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Badges */}
                <div className="pt-6 border-t border-gray-850">
                  <h4 className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-3">
                    // Technologies & Core Competencies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedExp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-md bg-gray-900/90 text-xs font-mono text-gray-300 border border-gray-800 hover:border-cyan-400/40 hover:text-cyan-300 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;
