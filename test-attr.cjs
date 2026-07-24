const { attributesToProps } = require('html-react-parser');
console.log(attributesToProps({
  class: 'test',
  style: 'color: red; opacity: 0; mask-image: linear-gradient(to right); -webkit-mask-image: none;',
  'stroke-width': '1'
}));
