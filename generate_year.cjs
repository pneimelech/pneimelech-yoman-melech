const fs = require('fs');

const months = [
  { id: 'cheshvan', name: 'חשוון', days: 29 },
  { id: 'kislev', name: 'כסלו', days: 30 },
  { id: 'tevet', name: 'טבת', days: 29 },
  { id: 'shvat', name: 'שבט', days: 30 },
  { id: 'adar', name: 'אדר', days: 29 },
  { id: 'nisan', name: 'ניסן', days: 30 },
  { id: 'iyar', name: 'אייר', days: 29 },
  { id: 'sivan', name: 'סיוון', days: 30 },
  { id: 'tamuz', name: 'תמוז', days: 29 },
  { id: 'av', name: 'אב', days: 30 },
  { id: 'elul', name: 'אלול', days: 29 },
];

const hebrewLetters = ['', "א'", "ב'", "ג'", "ד'", "ה'", "ו'", "ז'", "ח'", "ט'", "י'", "י''א", "י''ב", "י''ג", "י''ד", "ט''ו", "ט''ז", "י''ז", "י''ח", "י''ט", "כ'", "כ''א", "כ''ב", "כ''ג", "כ''ד", "כ''ה", "כ''ו", "כ''ז", "כ''ח", "כ''ט", "ל'"];

let newEntries = [];

for (const month of months) {
  for (let i = 1; i <= month.days; i++) {
    const dayHebrew = `${hebrewLetters[i]} ב${month.name}`;
    newEntries.push(`  {
    id: "${month.id}-${i}",
    dateHebrew: "${dayHebrew}",
    title: "",
    verse: "פסוק יומי (יושלם מהספר)",
    lesson: "תוכן יומי (יושלם מהספר)",
    encyclopedia: "הידעת (יושלם מהספר)",
    mission: "משימה יומית (תושלם מהספר)",
    digitalPrize: "פרס יומי"
  }`);
  }
}

let content = fs.readFileSync('src/data/calendarData.ts', 'utf8');
// Remove the trailing ];
content = content.replace(/\n\];\s*$/, '');
content += ',\n' + newEntries.join(',\n') + '\n];\n';
fs.writeFileSync('src/data/calendarData.ts', content);
