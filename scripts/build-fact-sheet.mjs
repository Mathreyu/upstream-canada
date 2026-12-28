import { readFileSync, writeFileSync } from 'node:fs';
import { CHECKED_BY } from '../src/data/validateFacts.js';
import { STORY } from '../src/story.js';
const facts = JSON.parse(readFileSync('src/data/facts.json', 'utf8'));
let out = `# Fact sheet\n\nGenerated from \`src/data/facts.json\`. Edit that file, then run \`npm run facts\`.\n\n**How each fact was checked**\n${Object.entries(CHECKED_BY).map(([k, v]) => `- **${k}**: ${v}`).join('\n')}\n`;
const show = (f) => `\n### ${f.claim}\n- **Figure:** ${f.value} (${f.year}; ${f.region})${f.basis === 'estimate' ? '\n- **Kind:** an estimate or projection, not a measurement' : ''}\n- **The catch:** ${f.catch}${f.between ? `\n- **In between:** ${f.between}` : ''}\n- **Checked:** ${f.checkedBy}, ${f.checked} (${f.evidence})\n- **Sources:** ${f.sources.map((s) => `[${s.name}](${s.url})`).join('; ')}\n`;
for (const { n, title } of STORY.chapters) out += `\n## Chapter ${n}: ${title}\n${facts.filter((f) => f.chapter === n && f.role !== 'reserve').map(show).join('')}`;
const reserve = facts.filter((f) => f.role === 'reserve'); if (reserve.length) out += `\n## In reserve, not shown on the site\n${reserve.map(show).join('')}`;
writeFileSync('FACT-SHEET.md', out);
