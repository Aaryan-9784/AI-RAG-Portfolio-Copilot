import React from 'react';

/**
 * Unified AP Brand Logo Component
 * Directly renders /favicon.svg so the logo is 100% identical across the entire project and browser favicon.
 */
const Logo = ({ size = 38, className = '', withGlow = true }) => {
  return (
    <img
      src="/favicon.svg"
      alt="Aryan Patel Logo"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`inline-block flex-shrink-0 select-none rounded-[22%] transition-all duration-300 ${
        withGlow ? 'group-hover:drop-shadow-[0_0_10px_rgba(163,230,53,0.4)]' : ''
      } ${className}`}
      loading="eager"
      decoding="async"
    />
  );
};

export default Logo;
