const fs = require('fs');

let content = fs.readFileSync('src/data/calendarData.ts', 'utf8');

// Remove digitalPrize from interface
content = content.replace(/\s*digitalPrize\?:\s*string;/g, '');

// Remove digitalPrize from all objects
content = content.replace(/\s*digitalPrize:\s*["'].*?["'],?/g, '');

// Fix the undefined element (double comma or comma followed by empty space and comma)
// e.g., },\n  ,\n  {
content = content.replace(/},\s*,\s*{/g, '},\n  {');

fs.writeFileSync('src/data/calendarData.ts', content);
