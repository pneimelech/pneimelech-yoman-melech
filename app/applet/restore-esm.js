import { execSync } from 'child_process';
execSync('git checkout src/data/calendarData.ts');
console.log("Restored!");
