const fs = require('fs');
const who = JSON.parse(fs.readFileSync('src/content/pages/who-we-are.json', 'utf8'));
const html = who.contentHtml;
const heroEnd = html.indexOf('</section>') + '</section>'.length;
console.log(html.substring(0, heroEnd));

