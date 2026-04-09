const fs = require('fs');
const content = fs.readFileSync('c:\\Users\\sistem2\\.antigravity\\extensions\\.f1ecd9e1-3ce6-44ea-be56-75c256ea704a\\uta-platform\\frontend-web\\src\\app\\admin\\companies\\page.tsx', 'utf8');
const index = content.indexOf('<Calendar className="w-3.5 h-3.5" /> {date}');
console.log(JSON.stringify(content.substring(index - 100, index + 100)));
