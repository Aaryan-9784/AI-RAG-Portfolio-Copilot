import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import heroImage from '../assets/images/Aryan_Patel_Image.jpeg';

const Typewriter = ({ texts, speed = 150, pause = 1500 }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const handleTyping = () => {
      const currentFullText = texts[currentTextIndex];
      
      if (isDeleting) {
        setDisplayedText(prev => prev.slice(0, -1));
        if (displayedText === '') {
          setIsDeleting(false);
          setCurrentTextIndex((prev) => (prev + 1) % texts.length);
        }
      } else {
        setDisplayedText(currentFullText.slice(0, displayedText.length + 1));
        if (displayedText === currentFullText) {
          setTimeout(() => setIsDeleting(true), pause);
          return;
        }
      }
    };

    const timer = setTimeout(handleTyping, isDeleting ? speed / 2 : speed);
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentTextIndex, texts, speed, pause]);

  return (
    <span className="text-[#a3e635] inline-block min-h-[1.15em]">
      {displayedText}
      <span className="animate-pulse ml-0.5 text-[#a3e635]">|</span>
    </span>
  );
};

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-black overflow-hidden px-6 md:px-12 lg:px-20 pt-20">
      <div className="w-full max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Image Card */}
          <motion.div 
            className="relative flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.9, x: -50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="relative w-72 h-[420px] md:w-[380px] md:h-[500px] rounded-[2rem] overflow-hidden border-2 border-white/10 shadow-2xl shadow-[#a3e635]/15 group bg-neutral-900">
              <img 
                src={heroImage} 
                alt="Aryan Patel" 
                className="w-full h-full object-cover object-bottom transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            
            {/* Decorative Elements behind image */}
            <div className="absolute -z-10 top-8 right-8 w-full h-full border border-white/5 rounded-[2rem] transform translate-x-4 translate-y-4" />
            <div className="absolute -z-10 -bottom-20 -left-20 w-64 h-64 bg-[#a3e635]/20 blur-[100px] rounded-full" />
          </motion.div>

          {/* Right Column: Text Content */}
          <motion.div 
            className="text-left flex flex-col justify-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2.5 mb-3">
              <span className="h-[2px] w-8 bg-[#a3e635] rounded-full" />
              <span className="text-white/70 text-lg md:text-xl font-medium tracking-wide">
                Hi, I'm <strong className="text-white font-semibold">Aryan Patel</strong>
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 text-white leading-[1.15] tracking-tight">
              Aspiring <br />
              <Typewriter texts={['Software Engineer.']} speed={120} pause={2500} />
            </h1>
            
            <p className="text-base md:text-lg text-white/70 mb-8 max-w-xl font-light leading-relaxed">
              Computer Science student at <span className="text-white font-medium">Nirma University</span> passionate about building scalable full-stack applications and solving real-world problems. Experienced in <span className="text-[#a3e635] font-medium">MERN Stack</span>, <span className="text-white font-medium">REST APIs</span>, <span className="text-white font-medium">AWS</span>, and <span className="text-[#a3e635] font-medium">AI-powered applications</span>, with a focus on backend engineering and system design.
            </p>
            
            <div className="flex flex-wrap items-center gap-4 md:gap-6">
              <a
                href="#projects"
                className="px-8 py-4 bg-[#a3e635] text-black text-base md:text-lg rounded-full font-bold hover:bg-[#8cc629] transition-all hover:scale-105 shadow-[0_0_25px_rgba(163,230,53,0.3)] inline-flex items-center gap-2"
              >
                <span>View Projects</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
              <a
                href="#contact"
                className="px-8 py-4 border border-white/20 text-white text-base md:text-lg rounded-full font-medium hover:border-[#a3e635] hover:text-[#a3e635] transition-all hover:bg-white/5"
              >
                Contact Me
              </a>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;
