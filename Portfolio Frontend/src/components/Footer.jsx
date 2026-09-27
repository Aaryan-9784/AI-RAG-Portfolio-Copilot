import React from 'react';
import socials from '../data/socials.json';
import * as FaIcons from 'react-icons/fa';
import * as SaIcons from 'react-icons/si';
import Logo from './Logo';

const IconComponent = ({ iconName }) => {
  const Icon = FaIcons[iconName] || SaIcons[iconName];
  return Icon ? <Icon /> : null;
};

const Footer = () => {
  return (
    <footer className="w-full border-t border-white/10 pt-8 pb-28">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Brand / Logo */}
        <a
          href="#home"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a3e635] rounded-xl"
          aria-label="Aryan Patel - Back to top"
        >
          <Logo size={32} className="transition-transform duration-300 group-hover:scale-105" />
          <span className="text-lg font-bold text-white tracking-tight group-hover:text-white transition-colors">
            Aryan Patel<span className="text-[#a3e635]">.</span>
          </span>
        </a>

        {/* Social Icons */}
        <div className="flex space-x-6">
          {socials.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-[#a3e635] text-xl transition-colors"
              aria-label={social.platform}
            >
              <IconComponent iconName={social.icon} />
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-white/50 text-sm">
          © {new Date().getFullYear()} Aryan Patel. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;
