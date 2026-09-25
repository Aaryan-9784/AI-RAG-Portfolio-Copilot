import React from 'react';
import Footer from './Footer';
import { HiMail, HiLocationMarker, HiPhone } from 'react-icons/hi';

const Contact = () => {
  return (
    <section id="contact" className="min-h-[calc(100vh-5.5rem)] pt-16 md:pt-20 bg-black flex flex-col justify-between">
      <div className="max-w-7xl mx-auto px-6 text-center w-full my-auto py-8">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
          Get In <span className="text-[#a3e635]">Touch</span>
        </h2>
        
        <p className="text-lg md:text-xl text-white/60 mb-8 max-w-2xl mx-auto font-light leading-relaxed">
          “Currently distracted by AI…<br className="hidden sm:inline" />
          Looking for a job that distracts me even more.”
        </p>

        {/* Quick Contact Info Chips */}
        <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 mb-8 text-sm">
          <a
            href="mailto:aaryanpatel9784@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-[#a3e635]/50 text-white/80 hover:text-[#a3e635] transition-all"
          >
            <HiMail className="text-[#a3e635]" size={16} />
            <span>aaryanpatel9784@gmail.com</span>
          </a>

          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/80">
            <HiLocationMarker className="text-[#a3e635]" size={16} />
            <span>Ahmedabad, Gujarat, India</span>
          </div>

          <a
            href="tel:+918238012515"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-[#a3e635]/50 text-white/80 hover:text-[#a3e635] transition-all"
          >
            <HiPhone className="text-[#a3e635]" size={16} />
            <span>+91 8238012515</span>
          </a>
        </div>

        <a
          href="mailto:aaryanpatel9784@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-10 py-4 bg-[#a3e635] text-black rounded-full font-bold text-lg hover:bg-[#8cc629] transition-all hover:scale-105 shadow-[0_0_35px_rgba(163,230,53,0.3)]"
        >
          Say Hello 👋
        </a>
      </div>
      <Footer />
    </section>
  );
};

export default Contact;
