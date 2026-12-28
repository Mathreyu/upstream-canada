const REQUIRED = ['id', 'chapter', 'role', 'claim', 'value', 'year', 'region', 'basis', 'direction', 'catch', 'evidence', 'checkedBy', 'sources', 'checked'];
export const CHECKED_BY = {
  data: 'Calculated from the published data',
  full: 'Read in the full paper or report',
  page: 'Read on the source page or in the abstract, not the full paper',
  excerpt: 'Seen only in search results or second-hand, and not shown on the site',
};
const BASIS = ['measured', 'estimate'];
const DIRECTION = ['better', 'worse', 'neutral'];
const PERIOD = /\b\d{3,4}s?\s*(to|-|–)\s*\d{3,4}s?\b/;

/** Problems in the ledger, or an empty list. RESERVE facts are kept but never shown. */
export function validateFacts(facts) {
  const problems = []; const seen = new Set();
  for (const fact of facts) {
    const say = (text) => problems.push(`${fact.id}: ${text}`);
    for (const key of REQUIRED) { const v = fact[key]; if (!v || (Array.isArray(v) && !v.length)) say(`missing ${key}`); }
    if (fact.checkedBy && !CHECKED_BY[fact.checkedBy]) say('checkedBy must be data, full, page or excerpt');
    if (fact.basis && !BASIS.includes(fact.basis)) say('basis must be measured or estimate');
    if (fact.direction && !DIRECTION.includes(fact.direction)) say('direction must be better, worse or neutral');
    // two end points can hide what happened in the middle
    if (PERIOD.test(fact.year ?? '') && !fact.between) say('covers a period, so it needs "between"');
    if (fact.checkedBy === 'excerpt' && fact.role !== 'reserve') say('seen only in an excerpt, so its role must be reserve');
    if ((fact.sources ?? []).some((s) => !s.url?.startsWith('https://'))) say('source must be https');
    if (seen.has(fact.id)) say('duplicate id');
    seen.add(fact.id);
  }
  return problems;
}

/** How many shown facts point each way, per chapter. A lopsided count is a question to answer, not an error. */
export function balance(facts) {
  const out = {};
  for (const f of facts) if (f.role !== 'reserve') { const c = (out[f.chapter] ??= { better: 0, worse: 0, neutral: 0 }); c[f.direction]++; }
  return out;
}
