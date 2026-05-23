const fs = require('fs');

const orKey = process.env.OPENROUTER_API_KEY || '';
const oaKey = process.env.OPENAI_API_KEY || '';

fs.writeFileSync(
  'config.local.js',
  `window.ENV_OPENROUTER_KEY = "${orKey}";\nwindow.ENV_OPENAI_KEY = "${oaKey}";\n`
);

console.log('config.local.js generated (keys ' + (orKey ? 'present' : 'empty') + ')');
