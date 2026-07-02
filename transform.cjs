const fs = require('fs');
let content = fs.readFileSync('src/data/calendarData.ts', 'utf8');

// Remove from interface
content = content.replace(/\s*dallePrompt:\s*string;/g, '');
content = content.replace(/\s*designSuggestion:\s*string;/g, '');

// Remove from objects
content = content.replace(/\s*dallePrompt:\s*".*",/g, '');
content = content.replace(/\s*designSuggestion:\s*".*",/g, '');

fs.writeFileSync('src/data/calendarData.ts', content);
