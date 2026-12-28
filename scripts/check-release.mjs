/** Run before publishing: finds placeholders and unready facts that the tests allow while the story is being built. */
import { existsSync, readFileSync } from 'node:fs';
import { balance, validateFacts } from '../src/data/validateFacts.js';
import { STORY } from '../src/story.js';
const facts = JSON.parse(readFileSync('src/data/facts.json', 'utf8')); const problems = validateFacts(facts);
for (const f of facts) if (f.id.startsWith('example-') || /example\.org/.test(JSON.stringify(f.sources))) problems.push(`${f.id}: still an example`);
for (const file of ['index.html', 'src/story.js', 'src/places.js', 'README.md', '.github/workflows/deploy.yml']) if (existsSync(file)) for (const mark of ['OWNER', 'STORY DESCRIPTION', 'STORY IMAGE', 'STORY INTRO', 'Story title', 'Example gauge', 'Replace this', 'One or two plain sentences', 'One plain sentence that opens']) if (readFileSync(file, 'utf8').includes(mark)) problems.push(`${file}: "${mark}" is still a placeholder`);
if (!STORY.identity) problems.push('src/story.js: identity is empty, so this story has no look of its own yet');
if (!existsSync('public/share.jpg')) problems.push('public/share.jpg is missing (1200 x 630, used when the link is shared)');
console.log('Shown facts by direction:'); for (const c of STORY.chapters) console.log(`  ${c.n}. ${c.title}:`, balance(facts)[c.n] ?? 'no facts');
const abstracts = facts.filter((f) => f.role !== 'reserve' && f.checkedBy === 'page').map((f) => f.id); if (abstracts.length) console.log(`Read only as a page or abstract: ${abstracts.join(', ')}`);
if (problems.length) { console.error(`\nNot ready:\n${problems.map((p) => `- ${p}`).join('\n')}`); process.exit(1); } console.log('\nReady.');
