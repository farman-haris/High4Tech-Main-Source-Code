const fs = require('fs');
const html = fs.readFileSync('public/site/index.html', 'utf8');

const regex = /<style[^>]*>([\s\S]*?)<\/style>/gi;
let match;

while ((match = regex.exec(html)) !== null) {
  const css = match[1];
  const rules = css.split('}');
  for (const rule of rules) {
    if (rule.includes('hmfbln') || rule.includes('zushbq')) {
      console.log(rule.trim() + '}');
    }
  }
}
