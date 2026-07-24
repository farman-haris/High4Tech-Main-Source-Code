const fs = require('fs');
const html = fs.readFileSync('public/site/index.html', 'utf8');
console.log('Index of svg-1842271029:', html.indexOf('svg-1842271029'));
const idIndex = html.indexOf('id="svg-');
console.log('Index of any svg id:', idIndex);
if (idIndex > -1) {
  console.log(html.substring(idIndex, idIndex + 50));
}
