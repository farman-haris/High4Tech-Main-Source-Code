const fs = require('fs');
const html = fs.readFileSync('footer.html', 'utf8');

const componentCode = `import React from 'react';
import parse from 'html-react-parser';

export function Footer() {
  // We keep this as raw HTML so you can easily copy-paste updates directly from Framer 
  // without having to convert class to className or rewrite all the CSS styles!
  const footerHtml = \`
${html.replace(/`/g, '\\`').replace(/\$/g, '\\$')}
  \`;

  return (
    <div className="framer-react-footer">
      {parse(footerHtml)}
    </div>
  );
}
`;

fs.writeFileSync('src/components/ui/Footer.tsx', componentCode);
console.log('Footer.tsx created!');
