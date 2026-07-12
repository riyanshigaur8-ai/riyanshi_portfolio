import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaBrain, FaTerminal, FaCode, FaDatabase, FaMagic } from 'react-icons/fa';

const About = () => {
  const [activeTab, setActiveTab] = useState('profile');

  const terminalData = {
    name: 'Riyanshi Gaur',
    role: 'B.Tech Student in Artificial Intelligence & Machine Learning',
    passions: [
      'Artificial Intelligence',
      'Machine Learning & Deep Learning',
      'Data Analytics',
      'Full Stack Development'
    ],
    status: 'Seeking software or data engineering internships',
    philosophy: 'Integrating high-performance models into production systems.'
  };

  const timelineEvents = [
    {
      year: '2022 - 2025',
      title: 'Diploma in Computer Science & Engineering',
      institution: 'Polytechnic Institution',
      description: 'Acquired core foundations in software development, data structures, database design, and systems engineering.',
      icon: <FaCode className="text-cyan-400" />
    },
    {
      year: '2025 - 2028',
      title: 'B.Tech in Artificial Intelligence & Machine Learning',
      institution: 'Galgotias College of Engineering & Technology',
      description: 'Currently pursuing. Diving deep into statistical learning, neural networks, analytics dashboards, and large language model structures.',
      icon: <FaBrain className="text-purple-400" />
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-950/10">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2"
          >
            &lt; <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">About Me</span> /&gt;
          </motion.h2>
          <div className="h-[2px] w-24 bg-gradient-to-r from-cyan-500 to-purple-600 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Timeline & Bio Column */}
          <div className="lg:col-span-6 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <h3 className="text-2xl font-bold text-white flex items-center space-x-2">
                <FaMagic className="text-cyan-400 animate-spin" style={{ animationDuration: '4s' }} />
                <span>Passionate AI/ML & Web Engineer</span>
              </h3>
              
              <p className="text-gray-300 leading-relaxed font-sans text-lg">
                I am specialized in building intelligent solutions. With academic training in 
                <span className="text-cyan-400 font-semibold font-mono"> AIML</span> and hands-on 
                experience in full-stack architecture, I thrive on engineering pipelines that translate high-complexity models into elegant, accessible user interfaces.
              </p>
              
              <p className="text-gray-400 leading-relaxed font-sans">
                My curiosity ranges from training deep learning architectures to implementing role-based access management, constructing database migrations, and visualizing complex business insights.
              </p>
            </motion.div>

            {/* Timeline */}
            <div className="relative border-l border-gray-800 ml-4 space-y-8">
              {timelineEvents.map((event, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative pl-8 group"
                >
                  {/* Icon Node */}
                  <div className="absolute -left-[17px] top-1.5 z-10 flex items-center justify-center h-8 w-8 rounded-full border border-gray-800 bg-[#030712] shadow-xl group-hover:border-cyan-400 transition-colors duration-300">
                    {event.icon}
                  </div>
                  
                  {/* Event Details */}
                  <span className="font-mono text-xs text-cyan-400 font-bold tracking-wider">{event.year}</span>
                  <h4 className="text-lg font-bold text-white mt-1 group-hover:text-cyan-300 transition-colors duration-300">{event.title}</h4>
                  <span className="text-xs text-gray-500 font-mono block mb-2">{event.institution}</span>
                  <p className="text-sm text-gray-400 leading-relaxed">{event.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Terminal / JSON Info Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full rounded-xl overflow-hidden border border-gray-800 shadow-2xl glassmorphism"
            >
              {/* Header */}
              <div className="bg-gray-950/80 px-4 py-3 flex items-center justify-between border-b border-gray-800/80">
                <div className="flex items-center space-x-2">
                  <div className="h-3 w-3 rounded-full bg-red-500/80"></div>
                  <div className="h-3 w-3 rounded-full bg-yellow-500/80"></div>
                  <div className="h-3 w-3 rounded-full bg-green-500/80"></div>
                  <span className="ml-2 font-mono text-xs text-gray-400">guest@riyanshi-gaur:~</span>
                </div>
                <div className="flex items-center space-x-1.5 bg-gray-900 px-2 py-0.5 rounded border border-gray-800 text-[10px] text-cyan-400 font-mono">
                  <FaTerminal className="h-3 w-3" />
                  <span>bash</span>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex bg-gray-900/40 border-b border-gray-800">
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`px-4 py-2.5 font-mono text-xs border-r border-gray-800 transition-colors duration-300 ${
                    activeTab === 'profile'
                      ? 'bg-gray-900 text-cyan-400 border-b-2 border-b-cyan-400'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  bio.json
                </button>
                <button
                  onClick={() => setActiveTab('interests')}
                  className={`px-4 py-2.5 font-mono text-xs border-r border-gray-800 transition-colors duration-300 ${
                    activeTab === 'interests'
                      ? 'bg-gray-900 text-cyan-400 border-b-2 border-b-cyan-400'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  specializations.txt
                </button>
              </div>

              {/* Body */}
              <div className="p-6 bg-gray-950/45 min-h-[300px] font-mono text-sm leading-relaxed text-gray-300">
                {activeTab === 'profile' ? (
                  <div className="space-y-2">
                    <p className="text-gray-500"># Fetch Riyanshi metadata</p>
                    <p>
                      <span className="text-cyan-400">guest@riyanshi-gaur</span>
                      <span className="text-white">:~#</span>{' '}
                      <span className="text-purple-400">cat bio.json</span>
                    </p>
                    <pre className="text-green-400 text-xs sm:text-sm overflow-x-auto whitespace-pre-wrap pt-2">
                      {JSON.stringify(terminalData, null, 2)}
                    </pre>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-gray-500"># Display core technical focus areas</p>
                    <p>
                      <span className="text-cyan-400">guest@riyanshi-gaur</span>
                      <span className="text-white">:~#</span>{' '}
                      <span className="text-purple-400">cat specializations.txt</span>
                    </p>
                    <div className="grid grid-cols-1 gap-2 pt-2 text-xs sm:text-sm">
                      <div className="p-2.5 bg-gray-900/80 rounded border border-gray-800 flex items-center justify-between">
                        <span className="text-purple-300 font-bold">1. AI & Deep Learning</span>
                        <span className="text-xs text-gray-500">TensorFlow, PyTorch, Neural Nets</span>
                      </div>
                      <div className="p-2.5 bg-gray-900/80 rounded border border-gray-800 flex items-center justify-between">
                        <span className="text-cyan-300 font-bold">2. Predictive Modeling</span>
                        <span className="text-xs text-gray-500">Scikit-learn, Regression, Trees</span>
                      </div>
                      <div className="p-2.5 bg-gray-900/80 rounded border border-gray-800 flex items-center justify-between">
                        <span className="text-pink-300 font-bold">3. Data Analytics</span>
                        <span className="text-xs text-gray-500">Tableau, Pandas, SQL</span>
                      </div>
                      <div className="p-2.5 bg-gray-900/80 rounded border border-gray-800 flex items-center justify-between">
                        <span className="text-green-300 font-bold">4. Full Stack Systems</span>
                        <span className="text-xs text-gray-500">React.js, Flask, FastAPI, Spring Boot</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
