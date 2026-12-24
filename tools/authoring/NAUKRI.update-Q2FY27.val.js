// Info Edge Q2FY27 update (29-Oct-2026): re-derive the SOTP parts in assumptions.json after the Q2 estimate changes.
// Same method and multiples as the 30-Sep-2026 initiation (NAUKRI.ctx.js / NAUKRI.val.js): Recruitment 23.5x Sep-28E profit
// after all corporate costs (bull 30x, bear 20x); 99acres 3.75x Sep-28E revenue (bull 4x, bear 3.5x); Jeevansathi + Shiksha 2x
// (bear 1.5x); Eternal and PB Fintech at the 29-Oct-2026 NSE closes (Screener daily series) less the 9% holding-company
// discount (bull 0%, bear 40%); unlisted investments at book (unchanged); cash at 30-Sep-2026 (Q2FY27 deck, Rs4,976 cr).
// This file does not touch the initiation scripts. Usage: node tools/authoring/NAUKRI.update-Q2FY27.val.js [--check]
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'NAUKRI', 'research', 'assumptions.json');
const C = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'NAUKRI', 'research', 'company.json'), 'utf8'));
const check = process.argv.includes('--check');
const AS = JSON.parse(fs.readFileSync(check ? process.argv[process.argv.indexOf('--check') + 1] : FILE, 'utf8'));
const PX = check ? { et: 320, pb: 1063.9, cash: 5034, date: '30-Sep-2026' } : { et: 337.85, pb: 1018.2, cash: 4976, date: '29-Oct-2026' };
const MULT = { rec: { base: 23.5, bull: 30, bear: 20 }, re: { base: 3.75, bull: 4, bear: 3.5 }, oth: { base: 2, bull: 2, bear: 1.5 }, disc: { base: 9, bull: 0, bear: 40 } };
const CASES = ['base', 'bull', 'bear'], T = AS.saBuild.taxRate / 100;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const segPath = (key, c) => { const s = AS.segments.find(x => x.key === key), d = AS.scenarios[c]?.segments?.[key] || {}; let r = s.base; return AS.years.map((_, i) => { r *= 1 + (s.growth[i] + (d.growthDelta || 0)) / 100; return { rev: r, res: r * (s.marginPct[i] + (d.marginDelta || 0)) / 100 }; }); };
const sep = a => (a[1] + a[2]) / 2;
const recPatSep = c => { const p = segPath('rec', c); return sep(p.map((r, i) => (r.res - AS.saBuild.unalloc[i]) * (1 - T))); };
const reSep = c => sep(segPath('re', c).map(r => r.rev)), othSep = c => sep(segPath('oth', c).map(r => r.rev));
const etMv = C.stakes.eternal.sharesGroup * PX.et, pbMv = C.stakes.pbFintech.sharesGroup * PX.pb, L = etMv + pbMv;
const of = f => Object.fromEntries(CASES.map(c => [c, Math.round(f(c))]));
const parts = AS.valuation.parts.map(p => ({ ...p, adj: { ...p.adj } }));
const P = k => parts.find(p => p.name.startsWith(k));
P('Recruitment').adj = of(c => MULT.rec[c] * recPatSep(c));
P('Recruitment').metricLabel = `₹${n0(recPatSep('base'))} cr × ${MULT.rec.base}x (bull ${MULT.rec.bull}x on ₹${n0(recPatSep('bull'))} cr, bear ${MULT.rec.bear}x on ₹${n0(recPatSep('bear'))} cr)`;
P('99acres').adj = of(c => MULT.re[c] * reSep(c));
P('99acres').metricLabel = `₹${n0(reSep('base'))} cr × ${MULT.re.base}x (bull ${MULT.re.bull}x, bear ${MULT.re.bear}x)`;
P('Jeevansathi').adj = of(c => MULT.oth[c] * othSep(c));
P('Jeevansathi').metricLabel = `₹${n0(othSep('base'))} cr × ${MULT.oth.base}x (bear ${MULT.oth.bear}x)`;
P('Eternal').adj = of(() => etMv); P('Eternal').metricLabel = `${C.stakes.eternal.sharesGroup.toFixed(1)} cr shares × ₹${PX.et.toFixed(2)} (NSE close, ${PX.date})`;
P('PB Fintech').adj = of(() => pbMv); P('PB Fintech').metricLabel = `${C.stakes.pbFintech.sharesGroup.toFixed(2)} cr shares × ₹${PX.pb.toFixed(2)} (NSE close, ${PX.date})`;
P('Less').adj = of(c => -MULT.disc[c] / 100 * L); P('Less').metricLabel = `Discount × listed stakes ₹${n0(L)} cr (base ${MULT.disc.base}%, bull ${MULT.disc.bull}%, bear ${MULT.disc.bear}%)`;
P('Cash').adj = of(() => PX.cash); if (!check) { P('Cash').metricLabel = `₹${n0(PX.cash)} cr at 30-Sep-2026`; P('Cash').note = 'Bank deposits and debt funds incl. wholly owned subsidiaries (Q2FY27 deck); no debt other than leases.'; }
const tot = c => parts.reduce((s, p) => s + p.adj[c], 0);
console.log(CASES.map(c => `${c} ${n0(tot(c))} cr = ₹${n0(tot(c) / C.shares.count)}/sh`).join(' | '));
if (check) { const old = JSON.parse(fs.readFileSync(FILE, 'utf8')); console.log('check vs file:', parts.map((p, i) => `${p.adj.base - AS.valuation.parts[i].adj.base}`).join(',')); }
else { AS.valuation.parts = parts; fs.writeFileSync(FILE, JSON.stringify(AS, null, 1)); console.log('assumptions.json SOTP parts written'); }
