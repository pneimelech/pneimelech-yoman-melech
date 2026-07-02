const { execSync } = require('child_process');
execSync('git checkout src/data/calendarData.ts');
console.log("Restored!");
