const fs = require('fs');

const html = fs.readFileSync('public/site/index.html', 'utf8');

// 1. Extract the footer
const footerMatch = html.match(/<footer[^>]*>[\s\S]*?<\/footer>/i);
if (!footerMatch) {
  console.log('Footer not found!');
  process.exit(1);
}
let footerHtml = footerMatch[0];

// 2. Make it visible by replacing Framer's initial hidden state styles
// (This mimics the 'animated' state they copy-pasted from DevTools)
footerHtml = footerHtml.replace(/opacity:\s*0\.?\d*;?/g, 'opacity: 1;');
footerHtml = footerHtml.replace(/transform:\s*translate[YX]\([^)]+\);?/g, 'transform: none;');

// 3. Extract all style blocks for media queries
let stylesHtml = '';
const styleRegex = /<style[^>]*>[\s\S]*?<\/style>/gi;
let match;
while ((match = styleRegex.exec(html)) !== null) {
  stylesHtml += match[0] + '\n';
}

const combinedHtml = footerHtml + '\n' + stylesHtml;

const componentCode = `import React from 'react';
import parse from 'html-react-parser';

export function Footer() {
  const footerHtml = \`
${combinedHtml.replace(/`/g, '\\`').replace(/\$/g, '\\$')}
  \`;

  return (
    <div className="framer-react-footer">
      {parse(footerHtml)}
    </div>
  );
}
`;

fs.writeFileSync('src/components/ui/Footer.tsx', componentCode);
console.log('Successfully recreated Footer.tsx with visibility fixes and media queries.');
