import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaCode, 
  FaBrain, 
  FaGlobe, 
  FaServer, 
  FaTools, 
  FaPython, 
  FaJava, 
  FaDatabase, 
  FaReact, 
  FaGitAlt, 
  FaGithub, 
  FaLaptopCode, 
  FaChartBar, 
  FaCogs 
} from 'react-icons/fa';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming',
      icon: <FaCode className="h-6 w-6 text-cyan-400" />,
      glowColor: 'hover:shadow-[0_0_25px_rgba(6,182,212,0.25)] hover:border-cyan-500/40',
      skills: [
        { name: 'Python', icon: <FaPython className="text-cyan-400" />, level: 92 },
        { name: 'Java', icon: <FaJava className="text-red-400" />, level: 80 },
        { name: 'SQL', icon: <FaDatabase className="text-blue-400" />, level: 85 },
        { name: 'C', icon: <FaCode className="text-gray-400" />, level: 75 }
      ]
    },
    {
      title: 'AI & Data',
      icon: <FaBrain className="h-6 w-6 text-purple-400" />,
      glowColor: 'hover:shadow-[0_0_25px_rgba(157,78,221,0.25)] hover:border-purple-500/40',
      skills: [
        { name: 'Machine Learning', icon: <FaBrain className="text-purple-400" />, level: 88 },
        { name: 'Deep Learning', icon: <FaBrain className="text-pink-400" />, level: 82 },
        { name: 'Data Analytics', icon: <FaChartBar className="text-green-400" />, level: 85 },
        { name: 'Tableau', icon: <FaDatabase className="text-cyan-400" />, level: 80 }
      ]
    },
    {
      title: 'Web',
      icon: <FaGlobe className="h-6 w-6 text-pink-400" />,
      glowColor: 'hover:shadow-[0_0_25px_rgba(236,72,153,0.25)] hover:border-pink-500/40',
      skills: [
        { name: 'HTML & CSS', icon: <FaCode className="text-orange-400" />, level: 90 },
        { name: 'JavaScript', icon: <FaCode className="text-yellow-400" />, level: 85 },
        { name: 'React', icon: <FaReact className="text-cyan-300" />, level: 88 },
        { name: 'REST APIs', icon: <FaCogs className="text-emerald-400" />, level: 88 }
      ]
    },
    {
      title: 'Backend',
      icon: <FaServer className="h-6 w-6 text-green-400" />,
      glowColor: 'hover:shadow-[0_0_25px_rgba(34,197,94,0.25)] hover:border-green-500/40',
      skills: [
        { name: 'Spring Boot', icon: <FaServer className="text-green-500" />, level: 75 },
        { name: 'FastAPI', icon: <FaServer className="text-teal-400" />, level: 85 },
        { name: 'Flask', icon: <FaServer className="text-gray-300" />, level: 88 },
        { name: 'MySQL', icon: <FaDatabase className="text-blue-500" />, level: 85 }
      ]
    },
    {
      title: 'Tools',
      icon: <FaTools className="h-6 w-6 text-yellow-400" />,
      glowColor: 'hover:shadow-[0_0_25px_rgba(234,179,8,0.25)] hover:border-yellow-500/40',
      skills: [
        { name: 'Git', icon: <FaGitAlt className="text-orange-500" />, level: 88 },
        { name: 'GitHub', icon: <FaGithub className="text-white" />, level: 90 },
        { name: 'VS Code', icon: <FaLaptopCode className="text-blue-400" />, level: 92 }
      ]
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 80,
        damping: 12
      }
    }
  };

  return (
    <section id="skills" className="py-24 relative tech-grid bg-slate-950/20">
      {/* Decorative Ornaments */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-[110px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-purple-500/5 rounded-full blur-[110px] pointer-events-none"></div>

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
            &lt; <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Skills Matrix</span> /&gt;
          </motion.h2>
          <p className="text-gray-400 font-mono text-sm mt-3">Comprehensive system capability and domain competencies</p>
          <div className="h-[2px] w-24 bg-gradient-to-r from-cyan-500 to-purple-600 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Skill Card List */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center"
        >
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              className={`glassmorphism-card p-6 rounded-2xl border border-gray-800/80 transition-all duration-300 ${category.glowColor} group flex flex-col justify-between`}
            >
              <div>
                {/* Card Title */}
                <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-gray-800/60">
                  <div className="p-2.5 bg-gray-900 rounded-lg group-hover:scale-110 transition-transform duration-300 shadow-md">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white font-mono">{category.title}</h3>
                </div>

                {/* Skill Items */}
                <div className="space-y-5">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="space-y-1.5">
                      <div className="flex justify-between text-sm font-mono text-gray-300 items-center">
                        <span className="flex items-center gap-2">
                          {skill.icon}
                          <span>{skill.name}</span>
                        </span>
                        <span className="text-cyan-400 font-semibold">{skill.level}%</span>
                      </div>
                      
                      {/* Gauge Bar */}
                      <div className="h-1.5 w-full bg-gray-900 rounded-full overflow-hidden border border-gray-800">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.1 }}
                          className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;
