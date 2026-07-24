import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface BackToTopProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function BackToTopButton({ children, className, style }: BackToTopProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const baseClasses = "framer-iZvLf framer-nwQmU framer-l5myzk framer-v-l5myzk framer-b542wu";
  const hoverClass = isHovered ? " hover" : "";
  
  // Filter out any duplicates
  const combinedClassName = className && className.includes("framer-iZvLf")
    ? (isHovered && !className.includes("hover") ? `${className} hover` : className)
    : `${baseClasses}${hoverClass}${className ? ` ${className}` : ''}`;

  return (
    <motion.a
      href="#top"
      onClick={handleScrollToTop}
      className={combinedClassName}
      style={{
        ...style,
        cursor: 'pointer'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2 }}
      data-framer-name="Homepage"
    >
      {children}
    </motion.a>
  );
}
