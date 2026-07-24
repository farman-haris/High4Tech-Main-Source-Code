import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  href?: string;
  children: React.ReactNode;
  className?: string;
  target?: string;
  rel?: string;
  style?: React.CSSProperties;
}

export function Button({ href, children, className, target, rel, style }: ButtonProps) {
  // Merge style properties with the reference CTA styles exactly
  const buttonStyle: React.CSSProperties = {
    backgroundColor: 'var(--token-d98a4c00-7e0c-42c7-87be-9d10760cb03b, rgb(249, 115, 40))',
    borderRadius: '35px',
    boxShadow: 'rgba(249, 115, 40, 0.32) 0px 12px 40px 0px',
    transformOrigin: '50% 50% 0px',
    willChange: 'transform',
    cursor: 'pointer',
    flexFlow: 'row',
    placeContent: 'center',
    alignItems: 'center',
    width: 'min-content',
    textDecoration: 'none',
    display: 'flex',
    position: 'relative',
    overflow: 'visible',
    gap: 'unset',
    justifyContent: 'space-between',
    height: '60px',
    padding: '30px 11px 30px 28px',
    boxSizing: 'border-box',
    ...style
  };

  const innerContent = (
    <>
      {/* Text layer - Animating paddingRight dynamically using Framer Motion variants */}
      <motion.div 
        className="framer-1f5tne9" 
        style={{ transformOrigin: '50% 50% 0px' }}
        variants={{
          rest: { paddingRight: "18px" },
          hover: { paddingRight: "24px" }
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <div 
          className="framer-5zi0ly" 
          data-framer-component-type="RichTextContainer" 
          style={{ 
            '--extracted-r6o4lv': 'var(--token-31ac618e-2676-4a39-9320-7a3775f1f04b, rgb(255, 255, 255))', 
            '--framer-paragraph-spacing': '0px', 
            transform: 'none', 
            transformOrigin: '50% 50% 0px' 
          } as React.CSSProperties}
        >
          <p 
            className="framer-text" 
            style={{ 
              '--font-selector': 'R0Y7TWFucm9wZS02MDA=', 
              '--framer-font-family': '"Manrope", "Manrope Placeholder", sans-serif', 
              '--framer-font-size': '19px', 
              '--framer-font-weight': 600, 
              '--framer-letter-spacing': '-0.04em', 
              '--framer-line-height': '20px', 
              '--framer-text-color': 'var(--extracted-r6o4lv, var(--token-31ac618e-2676-4a39-9320-7a3775f1f04b, rgb(255, 255, 255)))',
              margin: 0
            } as React.CSSProperties}
          >
            {children}
          </p>
        </div>
      </motion.div>

      {/* Circle background containing the arrow SVG */}
      <div 
        className="framer-19n2u30" 
        style={{ 
          backgroundColor: 'var(--token-31ac618e-2676-4a39-9320-7a3775f1f04b, rgb(255, 255, 255))', 
          borderRadius: '23px', 
          transform: 'none', 
          transformOrigin: '50% 50% 0px',
          width: '40px',
          height: '40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0
        }}
      >
        {/* SVG Container - Animating width, height and rotate simultaneously using Framer Motion variants */}
        <motion.div 
          className="framer-146213m-container" 
          style={{ 
            transformOrigin: '50% 50% 0px', 
            willChange: 'transform',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          variants={{
            rest: { rotate: 0, width: "20px", height: "20px" },
            hover: { rotate: 45, width: "22px", height: "22px" }
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <div style={{ display: 'contents' }}>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 256 256" 
              focusable="false" 
              style={{ 
                userSelect: 'none', 
                width: '100%', 
                height: '100%', 
                display: 'inline-block', 
                fill: 'var(--token-8303387e-d4c2-4989-af33-54d2c870c7ac, rgb(47, 47, 47))', 
                color: 'var(--token-8303387e-d4c2-4989-af33-54d2c870c7ac, rgb(47, 47, 47))', 
                flexShrink: 0 
              }}
            >
              <g color="var(--token-8303387e-d4c2-4989-af33-54d2c870c7ac, rgb(47, 47, 47))">
                <path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"></path>
              </g>
            </svg>
          </div>
        </motion.div>
      </div>
    </>
  );

  const baseButtonClasses = "framer-c333K framer-y4yum6 framer-v-1qt9kwa framer-19sxp9s";
  // Filter out any duplicates
  const combinedClassName = className && className.includes("framer-c333K")
    ? className
    : `${baseButtonClasses}${className ? ` ${className}` : ''}`;

  const motionProps: any = {
    className: combinedClassName,
    style: buttonStyle,
    initial: "rest",
    whileHover: "hover",
    animate: "rest",
    variants: {
      rest: { y: 0, scale: 1 },
      hover: { y: -3, scale: 1.02 }
    },
    whileTap: { scale: 0.95 },
    transition: { type: 'spring', stiffness: 400, damping: 15 }
  };

  if (href) {
    return (
      <motion.a 
        href={href} 
        target={target} 
        rel={rel} 
        data-framer-name="Green small"
        {...motionProps}
      >
        {innerContent}
      </motion.a>
    );
  }

  return (
    <motion.button 
      type="button" 
      data-framer-name="Green small"
      {...motionProps}
    >
      {innerContent}
    </motion.button>
  );
}
