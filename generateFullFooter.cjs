const fs = require('fs');

const html = fs.readFileSync('public/site/index.html', 'utf8');

const startStr = '<div class="framer-1xba38v" data-framer-name="process">';
const endStr = '</footer>';

const start = html.indexOf(startStr);
const end = html.indexOf(endStr, start);

if (start >= 0 && end >= 0) {
  let footerHtml = html.substring(start, end + endStr.length);
  
  // The user asked for media queries and styles for the footer.
  // We can extract all <style> blocks from index.html and append them to the Footer component.
  // Since Framer's CSS is global, this will ensure the Footer always has its styles,
  // even if rendered outside FramerPageFrame.
  let stylesHtml = '';
  const styleRegex = /<style[^>]*>[\s\S]*?<\/style>/gi;
  let match;
  while ((match = styleRegex.exec(html)) !== null) {
    stylesHtml += match[0] + '\n';
  }
  
  // Combine them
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
  console.log('Successfully created Footer.tsx with full content and styles.');
} else {
  console.log('Could not find start or end tags.');
}
