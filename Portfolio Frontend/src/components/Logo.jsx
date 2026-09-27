import React from 'react';

/**
 * AP Brand Logo Component
 * Renders the official AP. square emblem with subtle hover glow.
 */
const Logo = ({ size = 42, className = '', withGlow = true }) => {
  return (
    <img
      src="/logo.png"
      alt="AP."
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`inline-block flex-shrink-0 select-none rounded-xl transition-all duration-300 ${
        withGlow ? 'group-hover:drop-shadow-[0_0_12px_rgba(163,230,53,0.45)]' : ''
      } ${className}`}
      loading="eager"
      decoding="async"
    />
  );
};

export default Logo;
