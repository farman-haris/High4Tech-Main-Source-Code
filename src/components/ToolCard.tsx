import React, { type ReactElement } from 'react';

export interface ToolCardProps {
  title: string;
  description: string;
  iconSrc: string;
}

export function ToolCard({ title, description, iconSrc }: ToolCardProps): ReactElement {
  return (
    <div 
      className="framer-CtIJM framer-fJAW8 framer-JVFOJ framer-typmqe framer-v-typmqe" 
      data-framer-name="Desktop" 
      style={{
        backgroundColor: 'var(--token-31ac618e-2676-4a39-9320-7a3775f1f04b, rgb(255, 255, 255))', 
        width: '100%', 
        willChange: 'transform', 
        borderRadius: '14px', 
        boxShadow: 'rgba(0, 0, 0, 0.07) 0px 0.602187px 0.602187px -1.25px, rgba(0, 0, 0, 0.064) 0px 2.28853px 2.28853px -2.5px, rgba(0, 0, 0, 0.025) 0px 10px 10px -3.75px', 
        opacity: 1, 
        transform: 'none'
      }}
    >
      <div className="framer-zqn432" style={{ opacity: 1 }}>
        <div 
          style={{
            position: 'absolute', 
            borderRadius: 'inherit', 
            top: 0, 
            right: 0, 
            bottom: 0, 
            left: 0
          }} 
          data-framer-background-image-wrapper="true"
        >
          <img 
            decoding="auto" 
            loading="lazy" 
            width="50" 
            height="50" 
            src={iconSrc} 
            alt={title} 
            style={{
              display: 'block', 
              width: '100%', 
              height: '100%', 
              borderRadius: 'inherit', 
              objectPosition: 'center', 
              objectFit: 'cover'
            }}
          />
        </div>
      </div>
      <div className="framer-109o0dl" style={{ opacity: 1 }}>
        <div className="framer-1nshcwy" data-framer-name="text" style={{ opacity: 1 }}>
          <div 
            className="framer-q4r5cq" 
            data-framer-name={title} 
            data-framer-component-type="RichTextContainer" 
            style={{ '--framer-paragraph-spacing': '0px', transform: 'none', opacity: 1 } as React.CSSProperties}
          >
            <h3 className="framer-text framer-styles-preset-1iyizo4" data-styles-preset="VnEcUSLXR">
              {title}
            </h3>
          </div>
          <div 
            className="framer-u28b27" 
            data-framer-name={description} 
            data-framer-component-type="RichTextContainer" 
            style={{ '--framer-paragraph-spacing': '0px', transform: 'none', opacity: 1 } as React.CSSProperties}
          >
            <p className="framer-text framer-styles-preset-1299tay" data-styles-preset="wAv3gn1J4">
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
