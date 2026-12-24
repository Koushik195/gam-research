// Godfrey Phillips India Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 results).
// Writes data/raw/GODFRYPHLP/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/GODFRYPHLP.json; old estimates are the initiation's (history.json). Modelled on TCS.update-Q2FY27.js.
// Usage: node src/model.js GODFRYPHLP && node tools/authoring/GODFRYPHLP.update-Q2FY27.js && node src/model.js GODFRYPHLP
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GODFRYPHLP', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GODFRYPHLP.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`GODFRYPHLP model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, AS = M.forecast.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pcs = v => `${v >= 0 ? '+' : '−'}${Math.abs(r1(v)).toFixed(1)}%`;

// Sources (all public by the close on 6-Nov-2026). Godfrey held no earnings call (none announced or filed), so management
// commentary is the CEO's statement in the H1FY27 earnings presentation filed on 5-Nov-2026 (18:34 IST, after market hours).
const SRC = {
  deck: { t: 'Godfrey Phillips H1FY27 earnings presentation (consolidated), filed with BSE/NSE 5-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=99b691b4-2d8d-4cef-a741-724d8c60bed6.pdf' },
  scr: { t: 'Screener.in consolidated quarterly results and daily closes (5-Nov ₹1,794.0; 6-Nov ₹1,790.0)', url: 'https://www.screener.in/company/GODFRYPHLP/consolidated/' },
  div: { t: 'BSE announcement of 5-Nov-2026: interim dividend ₹10 a share, record date 12-Nov-2026 (via Screener.in announcements)', url: 'https://www.screener.in/company/GODFRYPHLP/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the quarterly path stated in the initiation (assumptions as of 30-Sep-2026):
//  domestic volume = Q2FY26 1,985 mn sticks a month x (1 − 4.5%) = 1,896; realisation ~₹1.64 a stick (_realisationWhy: 1.64 / 1.72 / 1.78 in Q2-Q4);
//  leaf and exports = (FY27E ₹1,674.6 cr − Q1 ₹284 cr) ÷ 3; others = (FY27E ₹178.7 cr − Q1 ₹39.75 cr) ÷ 3;
//  EBITDA margin ~17% (_marginWhy); other income = a quarter of FY27E ex-associates (₹175 cr) + associate ~₹45 cr;
//  depreciation ₹35 cr, interest ₹3 cr; tax 25.168% on PBT before the associate share.
const est = {};
est.vol = 1985 * (1 - 0.045);
est.dom = est.vol * 3 * 1.64 / 10; est.leaf = (2093.2 * 0.8 - 284) / 3; est.oth = (148.9 * 1.2 - 39.75) / 3;
est.rev = est.dom + est.leaf + est.oth; est.ebitda = est.rev * 0.17; est.oi = 175 / 4 + 45;
est.pbt = est.ebitda + est.oi - 35 - 3; est.pat = est.pbt - 0.25168 * (est.pbt - 45); est.eps = est.pat / sh;
const act = { rev: 1342, ebitda: 213, oi: 74, pbt: 245, pat: 190, eps: 12.18, vol: 1902, gm: 36.7 };
const q1 = { rev: 1206, ebitda: 182, oi: 107, pbt: 251, pat: 198, eps: 12.72, vol: 1866, gm: 36.8 };
const yA = { rev: 1289, ebitda: 314, oi: 101, pbt: 383, pat: 305, eps: 19.56, vol: 1985, gm: 46.5 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yA.rev, q: q1.rev, f: 'n0' },
    { k: 'Domestic volume (mn sticks/month)', a: act.vol, e: est.vol, c: null, y: yA.vol, q: q1.vol, f: 'n0' },
    { k: 'Gross margin (%)', a: act.gm, e: null, c: null, y: yA.gm, q: q1.gm, f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yA.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yA), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income incl. associate (₹ cr)', a: act.oi, e: est.oi, c: null, y: yA.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yA.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yA.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yA.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: domestic volume at FY27E's −4.5% on Q2FY26 (1,896 mn sticks a month) x ~₹1.64 a stick; leaf and exports and "others" at the rest of FY27E spread evenly after Q1; EBITDA margin 17%; other income a quarter of FY27E plus ~₹45 cr associate share; tax 25.17% on PBT before the associate. Revenue is net of excise and NCCD. No consensus: we found no published poll or broker preview (one-sided coverage), and our web search budget was exhausted on the day we wrote this.`,
  src: [SRC.deck, SRC.scr],
};

const dQ = act.rev - 363 - 40 - 20, dQ1 = 1205.5 - 264 - 39.75 - 20; // domestic cigarette net revenue, our derivation
const ops = {
  verticals: [
    ['Domestic cigarette volume', r1((1902 / 1866 - 1) * 100), r1((1902 / 1985 - 1) * 100)],
    ['Gross sales value (incl. taxes)', 10.2, 57.4],
    ['Net revenue', 11.3, 4.1],
    ['Gross profit', 11.0, -17.7],
    ['EBITDA', r1((213 / 182 - 1) * 100), -32.2],
    ['Net profit', r1((190 / 198 - 1) * 100), -37.7],
  ],
  geos: [
    ['Domestic cigarettes, net (our est.)', r1((dQ / dQ1 - 1) * 100), null],
    ['International (cigarettes + leaf)', r1((363 / 264 - 1) * 100), null],
    ['Unmanufactured tobacco exports', r1((343 / 248 - 1) * 100), null],
  ],
  kpis: [
    ['Domestic volume (mn sticks/month)', '1,902', '1,866', `−4.2% YoY vs 1,985; Q3FY26 base 2,190 (pre-tax-rise buying)`],
    ['Net realisation per stick (₹, our est.)', `~${(dQ / (1902 * 3) * 10).toFixed(2)}`, `~${(dQ1 / (1866 * 3) * 10).toFixed(2)}`, 'Net revenue less ~₹363 cr international, ~₹40 cr others, ~₹20 cr domestic leaf; our path had ₹1.64'],
    ['Gross margin (%)', '36.7', '36.8', 'Q2FY26 46.5%: the tax rise is not yet passed through'],
    ['EBITDA margin (%)', '15.9', '15.1', 'Q2FY26 24.4%; FY26 24.8%'],
    ['Employee cost (% of net revenue)', '5.9', '6.6', '₹79 cr vs ₹80 cr'],
    ['Other expenses (% of net revenue)', '15.0', '15.1', '₹201 cr vs ₹182 cr'],
    ['Leaf exports (₹ cr)', '~343', '248', 'H1FY27 ₹591 cr (7% of net sales); Q2 = H1 less Q1'],
    ['International net sales (₹ cr)', '~363', '264', 'H1FY27 ₹627 cr; Q2 = H1 less Q1'],
    ['Interim dividend (₹/share)', '10', '–', 'FY26 interim ₹17; record date 12-Nov-2026'],
  ],
  src: [SRC.deck, SRC.scr, SRC.div],
};

const quotes = [
  ['Sharad Aggarwal, CEO', 'Due to the steep tax increase implemented in Q4 of FY26, the profitability has declined by 41% compared to the corresponding period last year.', 'deck'],
  ['Sharad Aggarwal, CEO', 'The higher tax burden has not only impacted industry profitability but also contributed to the growth of illicit trade, which remains a significant concern for the legal cigarette industry.', 'deck'],
  ['Sharad Aggarwal, CEO', 'In response, we have adopted a calibrated pricing strategy in order to contain the impact on volumes, while we are continuing to invest in brands, product innovation, market execution and portfolio enhancement, and focusing on operational efficiencies.', 'deck'],
  ['Sharad Aggarwal, CEO', 'The unmanufactured tobacco exports have also been impacted by various geopolitical factors.', 'deck'],
  ['Company, strategic direction', 'Sustain calibrated growth across markets, leveraging pricing and mix optimization to protect margins amid demand moderation following recent tax increases.', 'deck'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const IA = { vol: [-4.5, 3, 4], real: [-2.7, 7, 5], leaf: [-20, 8, 8], m: [18.6, 22.5, 23.5] }, BL = AS.businessLines;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Domestic volume growth (%)', IA.vol, BL.volumeGrowth],
    ['Realisation per stick growth (%)', IA.real, BL.realisationGrowth],
    ['Leaf and exports growth (%)', IA.leaf, BL.growth.leaf],
    ['Associate share (₹ cr)', [185, 235, 265], AS.associates],
  ],
};
const epsChg = ne.map((v, i) => r1((v / oe[i] - 1) * 100));
const upside = r1(V.upside), tpChg = r1((V.tp / prev.tp - 1) * 100), px = M.price.last;

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const out = {
  symbol: 'GODFRYPHLP', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: px, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Volumes hold, prices do not: margin stuck near 16% as Godfrey absorbs the tax. EPS cut 10-14%, SELL retained',
  verdict: `A miss: revenue ${Math.abs(r1((act.rev / est.rev - 1) * 100))}%, EBITDA ${Math.abs(r1((act.ebitda / est.ebitda - 1) * 100))}% and PAT ${Math.abs(r1((act.pat / est.pat - 1) * 100))}% below our path. We cut FY27-29E EPS by ${Math.min(...epsChg.map(Math.abs))}-${Math.max(...epsChg.map(Math.abs))}% and the target by ${Math.abs(tpChg)}% to ₹${n0(V.tp)}; at ₹${n0(px)} the stock is ${Math.abs(Math.round(upside))}% above it: SELL.`,
  takeaways: [
    `Net revenue ₹${n0(act.rev)} cr (+4.1% YoY on a weak Q2FY26 base, +11.3% QoQ) vs our ₹${n0(est.rev)} cr. Domestic volume 1,902 mn sticks a month (−4.2% YoY, +1.9% QoQ) was in line; realisation (~₹${(dQ / (1902 * 3) * 10).toFixed(2)} a stick, our estimate) and international (~₹363 cr) were short.`,
    `EBITDA ₹${act.ebitda} cr, margin 15.9% (Q1 15.1%, Q2FY26 24.4%; our ~17%). Gross margin 36.7%, flat QoQ: the "calibrated pricing" management chose to protect volumes has not yet rebuilt per-stick profit.`,
    `PAT ₹${act.pat} cr (−37.7% YoY; H1 ₹388 cr, −41%), ${Math.abs(r1((act.pat / est.pat - 1) * 100))}% below us; other income incl. the Philip Morris India Trading share fell to ₹74 cr (₹101 cr a year ago). Interim dividend ₹10 (FY26: ₹17).`,
    `What changed: a slower margin recovery. EBITDA margin now 16.7% / 20.5% / 22.0% for FY27-29E (was 18.6% / 22.5% / 23.5%); leaf and exports −28% in FY27E (was −20%). The 7.5x Sep-28E P/E is unchanged; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}).`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation thesis rather than challenging it: after the Feb-2026 tax rise Godfrey is choosing volume over price. Volumes are holding up better than we feared (1,902 mn a month, −4% YoY, up QoQ), but realisation and gross margin are not recovering: gross margin was 36.7% in both Q1 and Q2 against 46.5% a year ago. Management\'s own priorities ("calibrated growth ... to protect margins amid demand moderation") suggest further price rounds will be cautious while illicit trade grows.',
    `Margins are the cut. We had assumed ~17% / 20% / 21% in Q2-Q4; Q2 came in at 15.9%. We now model ~17.8% in H2 (Q3 faces the 2,190 mn pre-tax-rise volume base, so the YoY optics will be poor) and 16.7% for FY27E. For FY28-29E we assume only about half of the lost per-stick profit returns (20.5% / 22.0%, was 22.5% / 23.5%), still well below the 24.8% of FY26. Realisation falls 5.3% in FY27E (was −2.7%).`,
    'Leaf exports recovered QoQ (~₹343 cr vs ₹248 cr in Q1) as the new crop shipped, but H1 is still well below last year and the CEO repeats the "geopolitical factors" caveat; we cut FY27E leaf and exports to −28%. The associate (Marlboro distribution, 24.8%) is not split out in our sources for Q2; total other income of ₹74 cr points to a weak quarter, so we trim its share by ₹25 cr a year.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-27E trailing EBITDA + net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and multiple set at initiation (7.5x Sep-28E P/E: Godfrey's own forward-P/E median since Apr-2021 on continuing EPS times the FMCG sector factor) and roll nothing forward: five weeks on, only the earnings change, and the quarter gives no new evidence on the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}, ${tpChg}%), ${Math.abs(Math.round(upside))}% below the 6-Nov-2026 close of ₹${n0(px)}. The results came after market hours on 5-Nov; the stock barely moved (₹1,794 on 5-Nov, ₹1,790 on 6-Nov) and is 5% below the ₹${n0(prev.price)} at initiation. The gap to our value is still mostly the market paying a much higher multiple (24x our FY28E EPS) than Godfrey's history supports; the DCF cross-check (₹${n0(dcf.value)}) is also well below the price.`,
    scen: [['Bear', SC.bear.tp, '5.5x: illicit trade takes volume, prices lag the tax, another tobacco tax rise'], ['Base', V.tp, '7.5x Sep-28E'], ['Bull', SC.bull.tp, '18x: per-stick profit restored fast, volume growth in FY28, leaf rebound']],
  },
  risks: [
    'Upside: faster or larger price rounds restoring per-stick profit sooner than we assume.',
    'Upside: the Modi family dispute is settled or the stake changes hands; a takeover premium is not in our numbers.',
    'Upside: the market keeps valuing Godfrey on its 2024-26 re-rating (post-break multiple ~18x) rather than its five-year history.',
    'Downside: another tobacco tax increase in Budget FY28, or illicit trade growing faster.',
    'Leaf exports: lumpy, concentrated in PMI-group buyers; geopolitical disruption.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results and H1FY27 earnings presentation (consolidated), the 5-Nov dividend announcement and the 6-Nov closing price (Screener.in daily series). Godfrey held no earnings call. The results PDF with the associate share and segment table was not in our sources; Q2 international and leaf figures are H1 less Q1.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GODFRYPHLP Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg}`);
