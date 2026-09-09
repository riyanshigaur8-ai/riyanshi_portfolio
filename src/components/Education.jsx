import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCalendarAlt, FaAward, FaBookOpen } from 'react-icons/fa';

const Education = () => {
  const timelineData = [
    {
      year: '2022 - 2025',
      title: 'Diploma in Computer Science & Engineering',
      institution: 'M.G. Polytechnic',
      grade: 'Grade: 79.6%',
      details: 'Laid strong programming and computer science roots, focusing on software syntax, systems design, object-oriented concepts, and relational database paradigms.',
      bullets: [
        'Studied core algorithms, operating systems, and discrete mathematics.',
        'Completed major project on full-stack system architecture.',
        'Excelled in programming labs including C, Java, and SQL.'
      ],
      icon: <FaBookOpen className="text-cyan-400" />
    },
    {
      year: '2025 - 2028',
      title: 'B.Tech in Artificial Intelligence & Machine Learning',
      institution: 'Galgotias College of Engineering & Technology',
      grade: 'Pursuing (AIML Specialization)',
      details: 'Deepening concepts in artificial intelligence, neural architectures, deep learning models, advanced stats, and high-performance computing systems.',
      bullets: [
        'Exploring machine learning algorithms, Scikit-learn modeling, and feature engineering.',
        'Building dynamic web interfaces connected to Flask backends, Plotly dashboards, and SQLite databases.',
        'Actively participating in engineering hackathons and applied ML projects.'
      ],
      icon: <FaGraduationCap className="text-purple-400" />
    }
  ];

  return (
    <section id="education" className="py-24 relative tech-grid bg-slate-950/20">
      {/* Decorative gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2"
          >
            &lt; <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Education Timeline</span> /&gt;
          </motion.h2>
          <p className="text-gray-400 font-mono text-sm mt-3">Chronological map of my academic background and engineering milestones</p>
          <div className="h-[2px] w-24 bg-gradient-to-r from-cyan-500 to-purple-600 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Timeline Path Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical central path line */}
          <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-[1px] bg-slate-800 pointer-events-none z-0"></div>

          {timelineData.map((item, index) => {
            const isEven = index % 2 === 0;
            
            return (
              <div 
                key={index} 
                className={`relative flex flex-col md:flex-row items-start md:items-center justify-between mb-16 last:mb-0 ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Center Node Bullet */}
                <div className="absolute left-4 md:left-1/2 -ml-[12px] top-1.5 z-10 flex items-center justify-center h-6 w-6 rounded-full border-2 border-slate-850 bg-[#030712] shadow-xl group">
                  <div className={`h-2.5 w-2.5 rounded-full ${isEven ? 'bg-cyan-400 animate-pulse' : 'bg-purple-400'} group-hover:scale-110 transition-transform`} />
                </div>

                {/* Date Label Side */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.5 }}
                  className={`hidden md:flex w-[44%] items-center font-mono text-sm text-gray-500 px-6 ${
                    isEven ? 'justify-start' : 'justify-end'
                  }`}
                >
                  <FaCalendarAlt className="mr-2 opacity-60" />
                  <span>{item.year}</span>
                </motion.div>

                {/* Card Container */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ type: 'spring', stiffness: 85, damping: 12 }}
                  className="w-full md:w-[44%] pl-10 md:pl-0"
                >
                  <div className="glassmorphism-card p-6 rounded-2xl border border-gray-800/80 hover:border-cyan-500/25 transition-all duration-300">
                    
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div>
                        <span className="md:hidden flex items-center font-mono text-xs text-cyan-400 mb-2">
                          <FaCalendarAlt className="mr-1.5" />
                          {item.year}
                        </span>
                        
                        <h3 className="text-lg font-bold text-white leading-snug group-hover:text-cyan-300 transition-colors duration-300">
                          {item.title}
                        </h3>
                      </div>
                      
                      <div className="p-2.5 bg-gray-900 rounded-xl border border-gray-850 flex-shrink-0 text-cyan-400">
                        {item.icon}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 justify-between items-center mb-4">
                      <span className="text-sm font-mono text-cyan-400/90 font-medium">{item.institution}</span>
                      <span className="px-2 py-0.5 rounded bg-gray-900 border border-gray-800 text-[10px] font-mono text-pink-400 font-bold">
                        {item.grade}
                      </span>
                    </div>

                    <p className="text-sm text-gray-400 leading-relaxed mb-4">{item.details}</p>

                    {/* Bullets details list */}
                    <ul className="space-y-2 border-t border-gray-900 pt-4">
                      {item.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start text-xs text-gray-400 leading-relaxed">
                          <span className="text-cyan-400 mr-2 font-mono">&gt;</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Education;
