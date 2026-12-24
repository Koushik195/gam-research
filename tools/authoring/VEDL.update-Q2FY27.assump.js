// VEDL Q2FY27 results update: revise assumptions.json (as of 29-Oct-2026, the trading day after the 28-Oct results).
// The initiation's file is in versions/2026-09-30-initiation.json (and the scratch copy). Usage (Team B draft, finished by
// Team A 23-Dec-2026): node tools/authoring/VEDL.update-Q2FY27.assump.js && node src/model.js VEDL, then
// node tools/authoring/VEDL.update-Q2FY27.assump.js --disc && node src/model.js VEDL, repeating --disc until "unchanged".
// Zinc India and the tax+minorities line are re-synced to our published HINDZINC model (its 21-Oct-2026 Q2 update) with
// VEDL.val.js's own syncBuilds()/syncTax() (assumptions only; the initiation text is not touched).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'VEDL', 'research', 'assumptions.json');
const DATE = '2026-10-29';
const HZ_SH = 256.5271353, HZ_PX = 516.5; // HZL shares held (crore) x HZL close 29-Oct-2026 (Screener daily series)
const NDX = 3675 + 11268; // consolidated net debt Sep-26 + HZL net cash (Q2FY27 deck, entity-wise cash and debt)
const DISC = { base: 28, bull: 23, bear: 33 }; // unchanged from the initiation (VEDL.ctx.js)
const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const seg = k => as.segments.find(s => s.key === k);

if (!process.argv.includes('--disc')) {
  if (as.asOf !== '2026-09-30' && as.asOf !== DATE) throw new Error(`unexpected asOf ${as.asOf}`);
  as.asOf = DATE;
  const B = as.ziBuild;
  B.kt = [245, 330, 400]; B.usdT = [800, 850, 950]; B.lme = [3675, 3300, 3150]; B.fx = [95, 95, 95];
  B._q2Why = 'Q2FY27: mined metal 53 kt (H1 102 kt) and EBITDA Rs550 cr (Q1 Rs250 cr), ~US$1,086/t at LME zinc US$3,825 and Rs95.57/US$; H1 ~US$825/t. Gamsberg Phase 2 was commissioned in Q2 (capacity 500 ktpa, running at ~70% of rated throughput), but FY27 guidance was lowered to Gamsberg 250-270 kt + Black Mountain 30-35 kt (Apr-26 deck: 280-300 + 35-40 kt) (deck, 28-Oct-2026). FY27E: 245 kt (was 230; H2 ~143 kt, still below guidance) at US$800/t (was 650) on our HINDZINC update\'s LME zinc US$3,675 (was 3,725) and Rs95/US$ (was 94.5); FY28-29E unchanged at 330 / 400 kt and US$850 / 950 a tonne, Rs95/US$. Cost is still US$1,678/t against FY27 guidance of US$1,500-1,550/t.';
  const cu = seg('cu'), rev = [36000, 36500, 37500];
  cu.growth = rev.map((r, i) => Math.round((r / (i ? rev[i - 1] : cu.base) - 1) * 1e6) / 1e4);
  cu._q2Why = 'Revenue Rs36,000 / 36,500 / 37,500 cr (was 34,000 / 35,000 / 36,000): H1 Rs17,818 cr at an average LME copper of US$13,729/t (Q2 Rs9,280 cr, LME US$14,104; Copper India sales 52 kt, +16% YoY) even with Fujairah rod sales down 74% YoY on the Strait of Hormuz closure (target 20+ kt a quarter by Q3FY27). Margin unchanged at 0.75% / 1.5% / 2%: Q2 EBITDA Rs80 cr (0.9%), H1 Rs91 cr (0.5%), still far from the "at least 5%" management talked of (deck, 28-Oct-2026).';
  seg('zinc')._q2Why = 'Synced to our HINDZINC Q2FY27 update (21-Oct-2026): EBITDA Rs34,222 / 30,644 / 30,787 cr (was 32,999 / 29,424 / 29,510) on silver US$65/oz in FY27 (was 64), LME zinc US$3,675 (was 3,725), Rs95/US$ and a US$100/t lower net cash cost after HZL cut its FY27 cost guidance to US$825-850/t. Zinc India Q2 EBITDA Rs9,243 cr, CoP ex-royalty US$703/t (deck, 28-Oct-2026).';
  as._q2Why = 'Q2FY27 results update (29-Oct-2026). Changed: Zinc India (HINDZINC update), Zinc International volume and US$/t for FY27, copper revenue, the HZL stake at the 29-Oct close, Sep-26 net debt outside HZL, the tax+minorities line (re-synced) and the discount amount on the new look-through value. Unchanged: method, multiples, the 28% / 23% / 33% discount, the 7.5x P/E cross-check, others, other income, interest, capex and payout.';
  const P = as.valuation.parts, hz = P.find(p => /^Hindustan Zinc/.test(p.name)), HZV = Math.round(HZ_SH * HZ_PX);
  hz.adj = { base: HZV, bull: HZV, bear: HZV };
  hz.metricLabel = `256.53 cr shares × ₹${HZ_PX.toFixed(2)} (NSE close, 29-Oct-2026)`;
  hz.note = '256,52,71,353 HZL shares (60.71%), marked at the 29-Oct-2026 close (₹566 at initiation). 4.28 cr of them (~1.0% of HZL) are pledged for a copper-division facility. Our HINDZINC target is ₹580 (HOLD, 21-Oct-2026): at that price the stake would be worth ₹1,48,786 cr.';
  const nd = P.find(p => /net debt/.test(p.name));
  nd.name = 'Less: net debt outside HZL (Sep-26)'; nd.adj = { base: -NDX, bull: -NDX, bear: -NDX };
  nd.metricLabel = 'Group net debt ₹3,675 cr + HZL\'s net cash ₹11,268 cr (Sep-26)';
  nd.note = 'HZL\'s own cash is inside its market value, so only the debt outside HZL is deducted: Vedanta standalone ₹6,779 cr, THL Zinc Ventures ₹4,990 cr, Zinc International ₹1,778 cr, Fujairah ₹945 cr, FACOR ₹308 cr and others (Q2FY27 deck, entity-wise net debt). Jun-26: ₹13,871 cr; group net debt fell but the cash built up inside HZL.';
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  const V = require('./VEDL.val.js'); V.syncBuilds(); V.syncTax();
  console.log('assumptions revised; now node src/model.js VEDL, then this script with --disc');
} else {
  // Discount = pct x look-through (HZL at market + unlisted businesses at EV/EBITDA - net debt outside HZL), per case.
  // Bull/bear operating EV replicate the engine's scenario deltas exactly as VEDL.ctx.js does (segPath), on the new drivers.
  const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'VEDL.json'), 'utf8'));
  if (M.meta.asOf !== DATE) throw new Error('build the model at the update date first');
  const V = require('./VEDL.val.js'); V.syncTax();
  const A = JSON.parse(fs.readFileSync(FILE, 'utf8')), F = M.forecast.F, sep = a => (a[1] + a[2]) / 2;
  const segPath = (k, kase) => { const s = A.segments.find(x => x.key === k), d = kase === 'base' ? {} : (A.scenarios[kase].segments?.[k] || {}); let dr = s.base;
    return s.growth.map((g, i) => { dr *= 1 + (g + (d.growthDelta || 0)) / 100; return dr * (s.marginPct[i] + (d.marginDelta || 0)) / 100; }); };
  const P = A.valuation.parts, mult = (k, c) => P.find(p => p.seg === k).multiple[c], mu = c => P.find(p => p.unalloc).multiple[c];
  const ev = Object.fromEntries(['base', 'bull', 'bear'].map(c => [c, ['zi', 'cu', 'oth'].reduce((a, k) => a + sep(segPath(k, c)) * mult(k, c), 0) + sep(F.unalloc) * mu(c)]));
  const engine = M.forecast.dcf.sotp.parts.filter(p => !/discount|net debt|^Hindustan Zinc/i.test(p.name)).reduce((a, p) => a + p.value, 0);
  if (Math.abs(engine - ev.base) > 2) throw new Error(`scenario replica ${ev.base} vs engine ${engine}`);
  const HZV = Math.round(HZ_SH * HZ_PX), dc = P.find(p => /discount/.test(p.name)), adj = {};
  for (const c of ['base', 'bull', 'bear']) adj[c] = -Math.round((HZV + ev[c] - NDX) * DISC[c] / 100);
  const changed = JSON.stringify(adj) !== JSON.stringify(dc.adj);
  dc.adj = adj;
  dc.note = dc.note.replace(/ Q2FY27 update:.*$/, '') + ` Q2FY27 update: percentages unchanged; the amount is re-struck on the 29-Oct-2026 look-through value (base ₹${Math.round(HZV + ev.base - NDX).toLocaleString('en-IN')} cr).`;
  fs.writeFileSync(FILE, JSON.stringify(A, null, 1));
  console.log(changed ? 'discount UPDATED' : 'discount unchanged', JSON.stringify(adj), 'opsEv', JSON.stringify(Object.fromEntries(Object.entries(ev).map(([k, v]) => [k, Math.round(v)]))), 'LT base', Math.round(HZV + ev.base - NDX));
}
