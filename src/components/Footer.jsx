import React from 'react';
import { FaHeart, FaGithub, FaLinkedin, FaEnvelope, FaMicrochip } from 'react-icons/fa';

const Footer = () => {
  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-950/80 border-t border-gray-900 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand */}
          <div className="flex items-center space-x-2">
            <FaMicrochip className="h-5 w-5 text-cyan-400" />
            <span className="font-mono text-base font-bold tracking-wider text-white">
              RG // FULL-STACK ML & AI
            </span>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm font-mono text-gray-400">
            {['Home', 'About', 'Experience', 'Skills', 'Projects', 'Education', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={(e) => handleScrollTo(e, `#${item.toLowerCase()}`)}
                className="hover:text-cyan-400 transition-colors duration-300"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Socials */}
          <div className="flex items-center space-x-4">
            <a
              href="https://github.com/riyanshigaur8-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-slate-900/60 border border-gray-850 hover:border-cyan-500/20 rounded-lg text-gray-400 hover:text-white transition-all duration-300"
              title="GitHub"
            >
              <FaGithub className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/riyanshi-gaur-73aab7384/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-slate-900/60 border border-gray-850 hover:border-purple-500/20 rounded-lg text-gray-400 hover:text-white transition-all duration-300"
              title="LinkedIn"
            >
              <FaLinkedin className="h-4 w-4" />
            </a>
            <a
              href="mailto:riyanshigaur8@gmail.com"
              className="p-2.5 bg-slate-900/60 border border-gray-850 hover:border-pink-500/20 rounded-lg text-gray-400 hover:text-white transition-all duration-300"
              title="Email"
            >
              <FaEnvelope className="h-4 w-4" />
            </a>
          </div>

        </div>

        {/* Footer Credit Line */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 pt-8 border-t border-gray-900/50 text-xs font-mono text-gray-505">
          <div className="flex items-center space-x-1 text-gray-500">
            <span>Made with</span>
            <FaHeart className="text-red-500 animate-pulse text-xs" />
            <span>by</span>
            <span className="text-gray-300 font-bold">Riyanshi Gaur</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-500">
            <span>Powered by</span>
            <span className="text-cyan-400/80">React 19</span>
            <span>+</span>
            <span className="text-purple-400/80">Tailwind CSS v4</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
