import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPaperPlane, FaCheckCircle, FaExclamationTriangle, FaGlobe } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('idle'); // idle, sending, success, error

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }

    setStatus('sending');

    // Riyanshi can replace this placeholder endpoint ID with her own Formspree Form ID
    const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mqaebror';

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message
        })
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('api_error');
      }
    } catch (err) {
      console.error(err);
      setStatus('network_error');
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden tech-grid bg-slate-950/10">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none"></div>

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
            &lt; <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Establish Connection</span> /&gt;
          </motion.h2>
          <p className="text-gray-400 font-mono text-sm mt-3">Let's discuss collaborations, projects, or internship openings</p>
          <div className="h-[2px] w-24 bg-gradient-to-r from-cyan-500 to-purple-600 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-stretch">
          
          {/* Channels & Info Column */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <h3 className="text-xl font-bold text-white font-mono flex items-center space-x-2">
                <span>// Connection Channels</span>
              </h3>
              
              <p className="text-gray-400 leading-relaxed text-sm">
                Feel free to reach out for machine learning opportunities, full-stack ML application development, or general collaboration. I am actively seeking internship roles in AI/ML engineering and data analytics.
              </p>

              <div className="space-y-4">
                {/* Email link */}
                <a
                  href="mailto:riyanshigaur8@gmail.com"
                  id="contact-email"
                  className="flex items-center space-x-4 p-4 rounded-xl border border-gray-800 bg-slate-900/10 hover:border-cyan-500/35 hover:bg-cyan-950/5 transition-all duration-300 group"
                >
                  <div className="p-3 bg-gray-900 rounded-lg text-cyan-400 group-hover:scale-110 transition-transform duration-300">
                    <FaEnvelope className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">EMAIL ENDPOINT</h4>
                    <p className="text-sm font-mono text-white">riyanshigaur8@gmail.com</p>
                  </div>
                </a>

                {/* LinkedIn link */}
                <a
                  href="https://www.linkedin.com/in/riyanshi-gaur-73aab7384/"
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-linkedin"
                  className="flex items-center space-x-4 p-4 rounded-xl border border-gray-800 bg-slate-900/10 hover:border-purple-500/35 hover:bg-purple-950/5 transition-all duration-300 group"
                >
                  <div className="p-3 bg-gray-900 rounded-lg text-purple-400 group-hover:scale-110 transition-transform duration-300">
                    <FaLinkedin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">LINKEDIN MATRIX</h4>
                    <p className="text-sm font-mono text-white">riyanshi-gaur-73aab7384</p>
                  </div>
                </a>

                {/* GitHub link */}
                <a
                  href="https://github.com/riyanshigaur8-ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-github"
                  className="flex items-center space-x-4 p-4 rounded-xl border border-gray-800 bg-slate-900/10 hover:border-pink-500/35 hover:bg-pink-950/5 transition-all duration-300 group"
                >
                  <div className="p-3 bg-gray-900 rounded-lg text-pink-400 group-hover:scale-110 transition-transform duration-300">
                    <FaGithub className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">GITHUB PORTAL</h4>
                    <p className="text-sm font-mono text-white">github.com/riyanshigaur8-ai</p>
                  </div>
                </a>
              </div>
            </motion.div>

            {/* Geolocation specs */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="p-5 rounded-xl border border-gray-800 bg-gray-950/60 font-mono text-xs text-gray-500 space-y-2 mt-6"
            >
              <div className="flex items-center justify-between text-[10px] border-b border-gray-900 pb-2 mb-2">
                <span className="flex items-center"><FaGlobe className="mr-1.5 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} /> GEOLOCATION VECTORS</span>
                <span className="text-green-400 font-bold">ONLINE</span>
              </div>
              <div className="flex justify-between">
                <span>LATITUDE VECTOR:</span>
                <span className="text-white">28.5355° N</span>
              </div>
              <div className="flex justify-between">
                <span>LONGITUDE VECTOR:</span>
                <span className="text-white">77.3910° E</span>
              </div>
              <div className="flex justify-between">
                <span>LOCATION:</span>
                <span className="text-white">Noida, Uttar Pradesh, India</span>
              </div>
            </motion.div>
          </div>

          {/* Contact form Column */}
          <div className="lg:col-span-7">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glassmorphism p-8 rounded-2xl border border-gray-800/80 shadow-2xl relative overflow-hidden h-full flex flex-col justify-between"
            >
              {/* Overlay for successful sending */}
              <AnimatePresence>
                {status === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-slate-950/95 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 z-20"
                  >
                    <FaCheckCircle className="h-14 w-14 text-cyan-400 mb-4 animate-bounce" />
                    <h3 className="text-2xl font-bold text-white mb-2 font-mono">Signal Decoupled!</h3>
                    <p className="text-gray-400 text-sm max-w-sm mb-6">
                      Transmission successfully routed. I will decrypt your message and reply via email shortly.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="px-6 py-2.5 rounded-lg font-mono text-xs uppercase tracking-wider border border-cyan-500/30 text-cyan-400 hover:bg-cyan-950/20 transition-all duration-300"
                    >
                      Transmit New Signal
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Form header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-900">
                <span className="font-mono text-xs text-gray-500">// TRANSLINK CHANNEL</span>
              </div>

              {/* Form fields */}
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="name" className="text-xs font-mono text-gray-400">Visitor Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      disabled={status === 'sending'}
                      className="tech-input"
                      placeholder="Alan Turing"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="email" className="text-xs font-mono text-gray-400">Email Endpoint *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      disabled={status === 'sending'}
                      className="tech-input"
                      placeholder="alan@turing.org"
                    />
                  </div>
                </div>

                <div className="flex flex-col space-y-2">
                  <label htmlFor="subject" className="text-xs font-mono text-gray-400">Subject Vector</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    disabled={status === 'sending'}
                    className="tech-input"
                    placeholder="AIML Project Collaboration"
                  />
                </div>

                <div className="flex flex-col space-y-2">
                  <label htmlFor="message" className="text-xs font-mono text-gray-400">Payload Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    disabled={status === 'sending'}
                    className="tech-input resize-none"
                    placeholder="Describe your research details or project scope..."
                  />
                </div>

                {status === 'error' && (
                  <div className="flex items-center space-x-2 text-red-400 text-xs font-mono p-3 bg-red-950/20 border border-red-500/20 rounded-lg">
                    <FaExclamationTriangle className="flex-shrink-0" />
                    <span>Incomplete payload. Please satisfy required fields.</span>
                  </div>
                )}

                {status === 'api_error' && (
                  <div className="flex items-center space-x-2 text-red-400 text-xs font-mono p-3 bg-red-950/20 border border-red-500/20 rounded-lg">
                    <FaExclamationTriangle className="flex-shrink-0" />
                    <span>Transmission failed. Formspree API returned an error. Please verify Formspree ID or email me directly.</span>
                  </div>
                )}

                {status === 'network_error' && (
                  <div className="flex items-center space-x-2 text-red-400 text-xs font-mono p-3 bg-red-950/20 border border-red-500/20 rounded-lg">
                    <FaExclamationTriangle className="flex-shrink-0" />
                    <span>Network connection failure. Please check your internet connection and try again.</span>
                  </div>
                )}

                <button
                  type="submit"
                  id="contact-submit-btn"
                  disabled={status === 'sending'}
                  className={`w-full flex items-center justify-center space-x-2 py-3 rounded-lg font-mono text-sm font-semibold tracking-wide border transition-all duration-300 ${
                    status === 'sending'
                      ? 'bg-purple-950/20 border-purple-500/30 text-purple-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 border-transparent text-white shadow-lg hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transform hover:-translate-y-0.5'
                  }`}
                >
                  {status === 'sending' ? (
                    <>
                      <div className="h-4 w-4 border-2 border-purple-400 border-t-transparent rounded-full animate-spin mr-2"></div>
                      <span>Transmitting signal...</span>
                    </>
                  ) : (
                    <>
                      <FaPaperPlane className="text-xs mr-2 animate-pulse" />
                      <span>Transmit Message</span>
                    </>
                  )}
                </button>
              </form>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
