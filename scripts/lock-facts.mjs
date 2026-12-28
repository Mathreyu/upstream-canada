/** Records the approved wording of every fact. Run it only after the user has approved a change: npm run lock-facts */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
/** What a visitor reads. Sources, evidence and check dates stay free to improve. */
export const seen = (f) => createHash('sha256').update(JSON.stringify([f.chapter, f.role, f.claim, f.value, f.year, f.region, f.basis, f.direction, f.between ?? '', f.catch])).digest('hex').slice(0, 16);
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const facts = JSON.parse(readFileSync('src/data/facts.json', 'utf8'));
  writeFileSync('tests/facts.lock.json', JSON.stringify(Object.fromEntries(facts.map((f) => [f.id, seen(f)])), null, 2) + '\n'); console.log(`${facts.length} facts locked`);
}
