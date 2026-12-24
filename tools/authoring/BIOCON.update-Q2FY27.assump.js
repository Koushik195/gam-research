// Biocon Q2FY27 results update (5-Nov-2026): revise assumptions.json. Two passes:
//   node tools/authoring/BIOCON.update-Q2FY27.assump.js          -> drivers (segment build, interest, other income, tax)
//   node src/model.js BIOCON
//   node tools/authoring/BIOCON.update-Q2FY27.assump.js --sotp   -> sum of the parts on the new model, implied P/E per case
//   node src/model.js BIOCON
// The initiation's BIOCON.ctx.js / ctx2.js / sotp.js are hard-wired to 30-Sep-2026 (sector factors, own-history
// multiples, interest check on the old debt path) and are NOT re-run. The SOTP here keeps the initiation's multiples
// (biosimilars 21x / 22x / 19.5x, generics 9.5x / 11.5x / 8x Sep-28E EBITDA) and its parts logic (ctx2 lines 66-86):
// segment EBITDA from this build, biopharma net debt = initiation's Sep-28E figure plus the cumulative profit shortfall,
// Syngene and Bicara at market less 20% (marked to the latest closes before 5-Nov-2026).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'BIOCON', 'research', 'assumptions.json');
const H = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'BIOCON', 'research', 'history.json'), 'utf8'));
const DATE = '2026-11-05';
const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const r2 = v => Math.round(v * 100) / 100;
const SEGS = ['biosimilars', 'generics', 'services'];
const BL = as.businessLines;

if (!process.argv.includes('--sotp')) {
  as.asOf = DATE;
  BL.growth = { biosimilars: [14, 13, 10], generics: [16, 12, 10], services: [-10, 6, 10] };
  BL._q2Why = 'Q2FY27 (5-Nov-2026 update): biosimilars Rs2,809 cr (+3% YoY, -2% QoQ) after ~5% of the quarter\'s revenue (~US$20 mn, insulin and mAbs) slipped into October on shipping delays (CEO, CFO, 4-Nov-2026 call); H1 +9%. FY27E biosimilars +14% (was +17%): H2 must grow ~19% in rupees (incl. the ~Rs135-175 cr spill-over, management\'s "strong double-digit" dollar growth plus 6-8% currency). Generics +16% unchanged (H1 +15%). Services -10% (was -8%): H1 -12% (Rs1,569 cr); Q2 Rs833 cr (+13% QoQ) but FY27 is "a transition year". FY28-29E growth unchanged (Brazil pertuzumab PDP US$400 mn over 10 years from Q4FY27 and EU pertuzumab from early CY27 support FY28 biosimilars +13%).';
  BL.margin.biosimilars = [24, 25.5, 26.5];
  BL.margin.generics = [7, 9, 11];
  BL.margin.services = [18, 22, 24.5];
  BL.margin._q2Why = 'Q2FY27 segment EBITDA (company basis, incl. other income): biosimilars Rs623 cr (22%; H1 24%), generics Rs64 cr (8%; H1 8%, from 1% a year ago), services Rs175 cr (20%; H1 18%). Biosimilars FY27E 24.0% (was 25.0%): H1 was 24% on the company basis (~23% on ours), and management\'s "mid-20s" is for the year with H2 carrying the deferred sales and launch inventory; FY28E 25.5% (was 26.0%): Q2 showed US price competition in denosumab/bevacizumab and higher freight and solvent costs (~US$10 mn in H1). Generics FY27E 7% (was 6%) on the better utilisation. Services FY28E 22% (was 23%): Syngene\'s recovery from the lost biologics client looks slower.';
  // segment build -> engine growth and margin
  const base26 = SEGS.reduce((s, k) => s + BL.base[k], 0);
  const rev = Object.fromEntries(SEGS.map(k => { let v = BL.base[k]; return [k, [0, 1, 2].map(i => (v *= 1 + BL.growth[k][i] / 100))]; }));
  const tot = [0, 1, 2].map(i => SEGS.reduce((s, k) => s + rev[k][i], 0));
  const eb = [0, 1, 2].map(i => SEGS.reduce((s, k) => s + rev[k][i] * BL.margin[k][i] / 100, 0) + BL.margin.corporate[i]);
  as.revenueGrowth = tot.map((t, i) => r2((t / (i ? tot[i - 1] : base26) - 1) * 100));
  as.ebitdaMargin = eb.map((e, i) => r2(e / tot[i] * 100));
  as._q2RevenueWhy = `5-Nov-2026: revenue growth ${as.revenueGrowth.join(' / ')}% for FY27-29E from the revised business-line build (was 11.38 / 11.58 / 10.0). Q2FY27 revenue from operations Rs4,389 cr (+2% YoY, +1% QoQ), 4% below our path (biosimilars shipments deferred into October; Syngene). FY27E Rs${Math.round(tot[0]).toLocaleString('en-IN')} cr needs H2 of ~Rs${Math.round(tot[0] - 8725).toLocaleString('en-IN')} cr (+${Math.round(((tot[0] - 8725) / (16927 - 8237) - 1) * 100)}% YoY).`;
  as._q2MarginWhy = `5-Nov-2026: EBITDA margin ${as.ebitdaMargin.join(' / ')}% (was 19.98 / 22.08 / 23.03) = the revised segment build: EBITDA Rs${eb.map(x => Math.round(x).toLocaleString('en-IN')).join(' / ')} cr. Q2FY27 EBITDA Rs831 cr on our (Screener) basis, 18.9%, vs our ~20.1% path; H1 Rs1,678 cr (19.2%).`;
  as.interest = [910, 830, 720];
  as._q2InterestWhy = 'Q2FY27 finance cost Rs240 cr (Q1 Rs213 cr): working capital for the launches and the rupee (CFO, 4-Nov call: "unlikely that there will be a large increase hereafter", lower as debt is retired). H1 Rs453 cr + ~Rs230 cr a quarter in H2 = Rs910 cr (was 820); FY28-29E Rs830 / 720 cr (was 745 / 630): debt falls more slowly on the lower profit and the inventory build.';
  as.taxRate = [16, 22, 23];
  as._q2TaxWhy = 'H1FY27 tax was a net credit (Q1 -7%, Q2 -3% of PBT on Screener); FY27E 16% (was 18%) = a ~22% rate on H2 PBT plus the H1 credit. FY28-29E unchanged.';
  // other income: gross less Syngene minorities pre-tax (same build as BIOCON.ctx.js section 2)
  const SY = as.syngene, GROSS = [180, 220, 240];
  const synPat = [0, 1, 2].map(i => (SY.revenue26 * rev.services[i] / BL.base.services * BL.margin.services[i] / 100 - SY.dep[i] - SY.interest[i] + SY.otherIncome[i]) * (1 - SY.tax / 100));
  as.otherIncome = synPat.map((p, i) => Math.round(GROSS[i] - p * SY.minority / 100 / (1 - as.taxRate[i] / 100)));
  as._q2OtherIncomeWhy = `Gross other income Rs180 / 220 / 240 cr (was 220 / 230 / 240): Q1 Rs41 cr, Q2 Rs28 cr (Screener), cash used for working capital. Less Syngene's minorities pre-tax on the revised services build (Syngene PAT Rs${synPat.map(Math.round).join(' / ')} cr): Rs${as.otherIncome.join(' / ')} cr (was 155 / 57 / -2).`;
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log('drivers written:', JSON.stringify({ g: as.revenueGrowth, m: as.ebitdaMargin, oi: as.otherIncome, tot: tot.map(Math.round), eb: eb.map(Math.round) }));
} else {
  const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BIOCON.json'), 'utf8'));
  if (M.meta.asOf !== DATE) throw new Error('rebuild the model at the update date first');
  const F = M.forecast.F, SC = M.forecast.scenarios, SH = F.shares, A = M.annual, b = A.labels.length - 1;
  const init = H.events.find(e => e.type === 'initiation');
  const sep = a => (a[1] + a[2]) / 2;
  const rev = Object.fromEntries(SEGS.map(k => { let v = BL.base[k]; return [k, [0, 1, 2].map(i => (v *= 1 + BL.growth[k][i] / 100))]; }));
  const ebB = [0, 1, 2].map(i => rev.biosimilars[i] * BL.margin.biosimilars[i] / 100 + BL.margin.corporate[i]);
  const ebG = [0, 1, 2].map(i => rev.generics[i] * BL.margin.generics[i] / 100);
  const caseEb = c => { if (c === 'base') return F.ebitda; const s = as.scenarios[c]; let sales = A.sales[b]; return [0, 1, 2].map(i => (sales *= 1 + (as.revenueGrowth[i] + s.revenueGrowthDelta) / 100) * (as.ebitdaMargin[i] + s.marginDelta) / 100); };
  const caseEps = c => (c === 'base' ? F.pat.map(p => p / SH) : SC[c].eps);
  const cum = a => a.map((_, i) => a.slice(0, i + 1).reduce((s, x) => s + x, 0));
  // biopharma net debt at Sep-28E: initiation base (Rs9,193 cr) plus the cumulative profit shortfall vs the initiation
  const ndBase = as.sotp.base.parts.nd * -1 - sep(cum(F.pat.map((p, i) => p - init.estimates.pat[i])));
  const SYN = { px: 402.7, date: '30-Oct-2026' }, BIC = { shares: 5523897, px: 8.5, fx: 95.81 };
  const synMv = as.syngene.stake / 100 * SYN.px * as.syngene.shares, bicCr = BIC.shares * BIC.px * BIC.fx / 1e7;
  const MBS = { base: 21, bull: 22, bear: 19.5 }, MGEN = { base: 9.5, bull: 11.5, bear: 8 };
  const out = {};
  for (const c of ['base', 'bull', 'bear']) {
    const scale = caseEb(c).map((e, i) => e / F.ebitda[i]);
    const bs = sep(ebB.map((x, i) => x * scale[i])), gen = sep(ebG.map((x, i) => x * scale[i]));
    const nd = ndBase - sep(cum(caseEps(c).map((e, i) => (e - caseEps('base')[i]) * SH)));
    const parts = { bs: MBS[c] * bs, gen: MGEN[c] * gen, nd: -nd, syn: synMv * 0.8, bic: bicCr * 0.8 };
    const total = Object.values(parts).reduce((s, x) => s + x, 0), eps = sep(caseEps(c));
    out[c] = { biosimilarsMultiple: MBS[c], genericsMultiple: MGEN[c], sep28Eps: r2(eps), bsEbitda: Math.round(bs), genEbitda: Math.round(gen),
      parts: Object.fromEntries(Object.entries(parts).map(([k, v]) => [k, Math.round(v)])), totalCr: Math.round(total), perShare: r2(total / SH), implied: r2(total / SH / eps) };
  }
  const prim = as.valuation.blend.methods.find(m => m.role === 'primary');
  prim.multiple = { base: out.base.implied, bull: out.bull.implied, bear: out.bear.implied };
  prim._q2Why = `5-Nov-2026: same method and segment multiples as the initiation (biosimilars 21x, generics 9.5x Sep-28E EBITDA; bull 22x / 11.5x, bear 19.5x / 8x). Parts recomputed on the revised build: biosimilars incl. corporate Rs${out.base.bsEbitda.toLocaleString('en-IN')} cr x 21 = Rs${out.base.parts.bs.toLocaleString('en-IN')} cr; generics Rs${out.base.genEbitda} cr x 9.5 = Rs${out.base.parts.gen.toLocaleString('en-IN')} cr; less biopharma net debt Rs${(-out.base.parts.nd).toLocaleString('en-IN')} cr (initiation Rs9,193 cr plus the cumulative FY27-29E profit cut); Syngene 52.4% at Rs${SYN.px} (${SYN.date} close, the last on file before the update; Screener) less 20% = Rs${out.base.parts.syn.toLocaleString('en-IN')} cr; Bicara 5.52 mn shares at ~US$${BIC.px} (after its 28-Oct-2026 fall; low US$7.93 on 2-Nov) x Rs${BIC.fx} less 20% = Rs${out.base.parts.bic} cr (was Rs788 cr). Sum Rs${Math.round(out.base.perShare)} a share = ${out.base.implied}x Sep-28E EPS (Rs${out.base.sep28Eps}). Bull Rs${Math.round(out.bull.perShare)} (${out.bull.implied}x), bear Rs${Math.round(out.bear.perShare)} (${out.bear.implied}x).`;
  as.sotp = { _why: 'Initiation parts written by BIOCON.sotp.js (30-Sep-2026); from 5-Nov-2026 recomputed by tools/authoring/BIOCON.update-Q2FY27.assump.js --sotp (same multiples and logic; stakes marked to market).', syngeneDiscountPct: 20,
    bicara: { shares: BIC.shares, usd: BIC.px, fx: BIC.fx }, syngenePrice: SYN.px, ...out };
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log('SOTP:', JSON.stringify(out));
}
