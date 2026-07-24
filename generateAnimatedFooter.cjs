const fs = require('fs');

const html = fs.readFileSync('public/site/index.html', 'utf8');

// 1. Extract only the <footer> tag
const footerMatch = html.match(/<footer[^>]*>[\s\S]*?<\/footer>/i);
if (!footerMatch) {
  console.log('Footer not found!');
  process.exit(1);
}
let footerHtml = footerMatch[0];

// 2. Pre-process: strip the entire ticker section from the footer HTML.
// We will render the ticker ourselves as a clean React component.
// The ticker container is the first <div class="framer-11bq99h-container"> block.
footerHtml = footerHtml.replace(
  /<div class="framer-11bq99h-container"[\s\S]*?<\/div>\s*<div class="framer-m2z8m6-container"/,
  '<div class="framer-m2z8m6-container"'
);

// 3. Extract all style blocks (fonts, breakpoint, framer CSS)
let stylesHtml = '';
const styleRegex = /<style[^>]*>[\s\S]*?<\/style>/gi;
let match;
while ((match = styleRegex.exec(html)) !== null) {
  stylesHtml += match[0] + '\n';
}

// 4. Extract SVG definitions
let svgDefsHtml = '';
const templateIndex = html.indexOf('<svg xmlns="http://www.w3.org/2000/svg" id="svg-templates"');
if (templateIndex > -1) {
  const endIndex = html.indexOf('</svg>', templateIndex) + 6;
  svgDefsHtml = html.substring(templateIndex, endIndex);
}

const combinedHtml = footerHtml + '\n' + stylesHtml + '\n' + svgDefsHtml;

const componentCode = `import React from 'react';
import parse, { domToReact, attributesToProps, Element, HTMLReactParserOptions, DOMNode } from 'html-react-parser';
import { motion } from 'framer-motion';
import { Button } from './Button';
import { BackToTopButton } from './BackToTopButton';

// ─── Ticker items data ────────────────────────────────────────────────────────
const TICKER_ITEMS = [
  { value: '4+',   label: 'years of experience' },
  { value: '>95%', label: 'client retention rate' },
  { value: '60+',  label: 'satisfied clients' },
  { value: '100',  label: 'projects finished' },
];

// Star/diamond SVG separator (matches the Framer original)
const TickerStar = () => (
  <svg
    aria-hidden="true"
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ flexShrink: 0, opacity: 0.5 }}
  >
    <path
      d="M16 2L18.8 13.2L30 16L18.8 18.8L16 30L13.2 18.8L2 16L13.2 13.2L16 2Z"
      fill="rgb(130,255,31)"
    />
  </svg>
);

// One ticker item: "VALUE / label"
const TickerItem = ({ value, label }: { value: string; label: string }) => (
  <li className="footer-ticker-item">
    <TickerStar />
    <div className="footer-ticker-text">
      <span className="footer-ticker-value">{value} /</span>
      <span className="footer-ticker-label"> {label}</span>
    </div>
  </li>
);

// The full seamless ticker band
function FooterTicker() {
  return (
    <div
      className="footer-ticker-band"
      style={{ backgroundColor: 'rgb(28,28,28)', width: '100%', overflow: 'hidden' }}
    >
      <div className="footer-ticker-mask">
        <ul className="footer-ticker-track">
          {TICKER_ITEMS.map((item, i) => (
            <TickerItem key={i} value={item.value} label={item.label} />
          ))}
          {/* Exact clone for seamless loop */}
          {TICKER_ITEMS.map((item, i) => (
            <TickerItem key={'clone-' + i} value={item.value} label={item.label} aria-hidden />
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Footer() {
  const footerHtml = \`
${combinedHtml.replace(/`/g, '\\`').replace(/\$/g, '\\$')}
  \`;

  const options: HTMLReactParserOptions = {
    replace: (domNode: DOMNode) => {
      if (domNode instanceof Element && domNode.attribs) {

        // --- 1. Smooth Appear (Scroll Animations) ---
        if (
          domNode.attribs.style?.includes('translateY(40px)') ||
          domNode.attribs.style?.includes('opacity: 0') ||
          domNode.attribs.style?.includes('opacity:0')
        ) {
          let newStyle = (domNode.attribs.style || '')
            .replace(/opacity:\s*0\.?\d*;?/g, '')
            .replace(/transform:\s*translate[YX]\([^)]+\);?/g, '');
          const props = attributesToProps({ ...domNode.attribs, style: newStyle });
          return (
            <motion.div
              {...props}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              {domNode.children && domToReact(domNode.children as any, options)}
            </motion.div>
          );
        }

        // --- 2. Hover Effects for Links/Buttons ---
        if (domNode.name === 'a') {
          if (domNode.attribs['data-framer-name'] === 'Green small') {
            const props = attributesToProps(domNode.attribs);
            return <Button {...props}>Book a call</Button>;
          }
          if (domNode.attribs['data-framer-name'] === 'Homepage') {
            const props = attributesToProps(domNode.attribs);
            return (
              <BackToTopButton {...props}>
                {domNode.children && domToReact(domNode.children as any, options)}
              </BackToTopButton>
            );
          }
          if (domNode.attribs['aria-label'] === 'Link to social network') {
            const props = attributesToProps(domNode.attribs);
            return (
              <motion.a
                {...props}
                whileHover={{ rotate: 180, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              >
                {domNode.children && domToReact(domNode.children as any, options)}
              </motion.a>
            );
          }
          const props = attributesToProps(domNode.attribs);
          return (
            <motion.a
              {...props}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            >
              {domNode.children && domToReact(domNode.children as any, options)}
            </motion.a>
          );
        }
      }
    }
  };

  return (
    <div className="framer-react-footer" style={{ overflow: 'hidden', position: 'relative' }}>
      <style>{\`
        /* ================================================================
           TICKER — standalone implementation, zero Framer dependency
        ================================================================ */
        .footer-ticker-band {
          position: relative;
          z-index: 2;
        }

        .footer-ticker-mask {
          display: flex;
          width: 100%;
          height: 80px;
          overflow: hidden;
          -webkit-mask-image: linear-gradient(
            to right,
            rgba(0,0,0,0) 0%,
            rgba(0,0,0,1) 12.5%,
            rgba(0,0,0,1) 87.5%,
            rgba(0,0,0,0) 100%
          );
          mask-image: linear-gradient(
            to right,
            rgba(0,0,0,0) 0%,
            rgba(0,0,0,1) 12.5%,
            rgba(0,0,0,1) 87.5%,
            rgba(0,0,0,0) 100%
          );
          align-items: center;
        }

        .footer-ticker-track {
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;
          align-items: center;
          gap: 40px;
          padding: 0;
          margin: 0;
          list-style: none;
          width: max-content;
          /* Seamless CSS keyframe — 50% because the list is doubled */
          animation: footer-ticker-scroll 25s linear infinite;
          will-change: transform;
        }

        .footer-ticker-track:hover {
          animation-play-state: paused;
        }

        @keyframes footer-ticker-scroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .footer-ticker-item {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 18px;
          flex-shrink: 0;
          white-space: nowrap;
        }

        .footer-ticker-text {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 6px;
          font-family: "Manrope", sans-serif;
          font-size: 26px;
          font-weight: 600;
          letter-spacing: -0.04em;
          line-height: 64px;
        }

        .footer-ticker-value {
          color: rgb(130,255,31);
        }

        .footer-ticker-label {
          color: rgb(255,255,255);
        }

        /* ================================================================
           FOOTER RESPONSIVE OVERRIDES
        ================================================================ */

        /* Always fluid outer wrapper */
        .framer-react-footer .framer-sytJQ.framer-12lthsw {
          width: 100% !important;
        }

        /* Available bar: always fluid */
        .framer-react-footer .framer-abyEz.framer-1kl4k2x {
          width: 100% !important;
        }

        /* Background SVG pattern: hide below desktop */
        @media (max-width: 1199px) {
          .framer-react-footer .framer-37mfe2 { display: none !important; }
        }

        /* ---- TABLET (≤ 1199px) ---- */
        @media (max-width: 1199px) {
          .footer-ticker-text { font-size: 22px !important; line-height: 56px !important; }
          .footer-ticker-mask { height: 70px; }

          .framer-react-footer .framer-abyEz.framer-1kl4k2x { padding: 24px !important; }
          .framer-react-footer .framer-sytJQ .framer-1k02kps { padding: 0 24px !important; }
          .framer-react-footer .framer-sytJQ .framer-xlcn7j {
            flex-direction: column !important; gap: 49px !important; padding: 80px 0 !important;
          }
          .framer-react-footer .framer-sytJQ .framer-j4gkgo {
            flex: none !important; align-items: center !important; gap: 40px !important; width: 100% !important;
          }
          .framer-react-footer .framer-sytJQ .framer-cb5u3o {
            flex: none !important; align-items: center !important; gap: 50px !important;
            width: 100% !important; padding: 0 !important;
          }
          .framer-react-footer .framer-sytJQ .framer-6hbiar,
          .framer-react-footer .framer-sytJQ .framer-1etm9ro {
            align-items: center !important;
          }
          .framer-react-footer .framer-sytJQ .framer-pby614 { padding: 32px !important; }
          .framer-react-footer .framer-sytJQ .framer-shayr0 { gap: 312px !important; }
          .framer-react-footer .framer-xklM4.framer-13idm0b { gap: 20px !important; }
          .framer-react-footer .framer-xklM4 .framer-1xbcmj7 { height: 70px !important; }
          .framer-react-footer .framer-xklM4 .framer-1ebbikj,
          .framer-react-footer .framer-xklM4 .framer-xbadqj,
          .framer-react-footer .framer-xklM4 .framer-jxcfdn,
          .framer-react-footer .framer-xklM4 .framer-1tim463 { height: 70px !important; width: 70px !important; }
          .framer-react-footer .framer-xklM4 .framer-5o2f6b  { width: 20px !important; height: 70px !important; }
          .framer-react-footer .framer-xklM4 .framer-1ynu5jr { width: 27px !important; height: 70px !important; }
          .framer-react-footer .framer-xklM4 .framer-1ygijdq { gap: 14px !important; width: min-content !important; }
          .framer-react-footer .framer-xklM4 .framer-1hne2nq { width: min-content !important; }
        }

        /* ---- PHONE (≤ 809px) ---- */
        @media (max-width: 809px) {
          .footer-ticker-text { font-size: 18px !important; line-height: 48px !important; }
          .footer-ticker-mask { height: 60px; }
          .footer-ticker-track { gap: 28px !important; }

          .framer-react-footer .framer-abyEz.framer-1kl4k2x { padding: 24px !important; }
          .framer-react-footer .framer-sytJQ .framer-1k02kps { padding: 0 24px !important; }
          .framer-react-footer .framer-sytJQ .framer-xlcn7j {
            flex-direction: column !important; gap: 38px !important; padding: 50px 0 !important;
          }
          .framer-react-footer .framer-sytJQ .framer-j4gkgo {
            flex: none !important; align-items: center !important; gap: 22px !important;
            width: 100% !important; padding: 0 0 38px !important;
          }
          .framer-react-footer .framer-sytJQ .framer-cb5u3o {
            flex: none !important; align-items: center !important; gap: 44px !important;
            width: 100% !important; padding: 0 !important;
          }
          .framer-react-footer .framer-sytJQ .framer-6hbiar { gap: 26px !important; width: 100% !important; }
          .framer-react-footer .framer-sytJQ .framer-1etm9ro { align-items: center !important; gap: 10px !important; }
          .framer-react-footer .framer-sytJQ .framer-u0dw4h {
            white-space: pre-wrap !important; will-change: unset !important;
            word-break: break-word !important; width: 100% !important;
          }
          .framer-react-footer .framer-sytJQ .framer-pby614 { padding: 40px 24px !important; }
          .framer-react-footer .framer-sytJQ .framer-1345umq {
            flex-direction: column !important; justify-content: flex-start !important; gap: 32px !important;
            max-width: 100% !important;
          }
          .framer-react-footer .framer-sytJQ .framer-shayr0 {
            flex-direction: column !important; align-items: center !important; gap: 28px !important;
          }
          .framer-react-footer .framer-xklM4.framer-13idm0b { gap: 0 !important; }
          .framer-react-footer .framer-xklM4.framer-13idm0b > * { margin: 0 9px !important; }
          .framer-react-footer .framer-xklM4.framer-13idm0b > :first-child { margin-left: 0 !important; }
          .framer-react-footer .framer-xklM4.framer-13idm0b > :last-child  { margin-right: 0 !important; }
          .framer-react-footer .framer-xklM4 .framer-1ygijdq { gap: 0 !important; }
          .framer-react-footer .framer-xklM4 .framer-1ygijdq > * { margin: 7px 0 !important; }
          .framer-react-footer .framer-xklM4 .framer-1ygijdq > :first-child { margin-top: 0 !important; }
          .framer-react-footer .framer-xklM4 .framer-1ygijdq > :last-child  { margin-bottom: 0 !important; }
          .framer-react-footer .framer-xklM4 .framer-1xbcmj7 { height: 70px !important; }
          .framer-react-footer .framer-xklM4 .framer-1ebbikj,
          .framer-react-footer .framer-xklM4 .framer-xbadqj,
          .framer-react-footer .framer-xklM4 .framer-jxcfdn,
          .framer-react-footer .framer-xklM4 .framer-1tim463 { height: 70px !important; width: 70px !important; }
          .framer-react-footer .framer-xklM4 .framer-5o2f6b  { width: 20px !important; height: 70px !important; }
          .framer-react-footer .framer-xklM4 .framer-1ynu5jr { width: 27px !important; height: 70px !important; }
          .framer-react-footer .framer-xklM4 .framer-1hne2nq { width: min-content !important; }
          .framer-react-footer .framer-xklM4 .framer-4n2bu1  { white-space: pre !important; width: auto !important; }
        }
      \`}</style>

      {/* Standalone ticker — completely independent of Framer HTML/CSS */}
      <FooterTicker />

      {/* Parsed Framer footer (ticker div already stripped from footerHtml) */}
      {parse(footerHtml, options)}
    </div>
  );
}
`;

fs.writeFileSync('src/components/ui/Footer.tsx', componentCode);
console.log('Footer.tsx regenerated with standalone ticker component!');
