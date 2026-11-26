const fs = require('fs');
const files = ['index.html','styles.css','main.js','README.md'];
for (const f of files) if (!fs.existsSync(f)) { console.error('Missing',f); process.exit(1);}
const html = fs.readFileSync('index.html','utf8');
for (const s of ['OSB. Operating System, made Basic.','osb-logo.svg','OSB','OSLANG']) if (!html.includes(s)) { console.error('Missing content',s); process.exit(1);}
console.log('Validation passed');
