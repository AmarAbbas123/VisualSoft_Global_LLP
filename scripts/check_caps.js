const fs = require('fs');
const home = JSON.parse(fs.readFileSync('src/content/pages/home.json', 'utf8'));
const needle = 'id="capabilities-overview"';
const idx = home.contentHtml.indexOf(needle);
console.log('Found index:', idx);
if (idx !== -1) {
  console.log(home.contentHtml.substring(idx, idx + 4000));
}

