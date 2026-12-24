// GRANULES Q2FY27 results update (dated 3-Nov-2026, the trading day after the 2-Nov-2026 results and call).
// Writes data/raw/GRANULES/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/GRANULES.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js GRANULES && node tools/authoring/GRANULES.update-Q2FY27.js && node src/model.js GRANULES
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GRANULES', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GRANULES.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-03';
if (M.meta.asOf !== DATE) throw new Error(`GRANULES model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pcs = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;

// Sources (all public by the 3-Nov-2026 close). The call was held on 2-Nov-2026 (transcript filed with NSE/BSE on 6-Nov).
const SRC = {
  ppt: { t: 'Granules India Q2FY27 earnings presentation, filed with NSE/BSE 2-Nov-2026 (17:02 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f3146542-224c-417f-a822-1fd957b0d38e.pdf' },
  call: { t: 'Granules India Q2/H1FY27 earnings call, 2-Nov-2026 (transcript filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=756e8903-6e19-4c5c-b17c-20e24145773c.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA before other income) and daily price series', url: 'https://www.screener.in/company/GRANULES/consolidated/' },
  brk: { t: 'Broker updates of 3-Nov-2026 (Emkay, ICICI Direct, Choice), as listed by Trendlyne', url: 'https://trendlyne.com/research-reports/stock/488/GRANULES/granules-india-ltd' },
};

// GAM's Q2 estimate = the path stated in the initiation (Quarterly trend chapter): FY27E revenue of ₹6,118 cr less
// Q1 actual ₹1,477 cr leaves ₹4,641 cr for Q2-Q4, ~₹1,547 cr a quarter; EBITDA margin 23.0% (FY27E EBITDA
// ₹1,407 cr less Q1 ₹339 cr over the same ₹4,641 cr); PAT = (FY27E ₹777 cr less Q1 ₹180 cr) / 3; EPS on 27.28 cr shares.
const est = { rev: (6118 - 1477) / 3 };
est.ebitda = est.rev * (1407 - 339) / (6118 - 1477); est.pat = (777 - 180) / 3; est.eps = est.pat / 27.28;
const act = { rev: 1560, gm: 64.4, ebitda: 338, oi: 11, pat: 182, eps: 6.67 };
const q1 = { rev: 1477, gm: 65.6, ebitda: 339, oi: 2, pat: 180, eps: 7.26 };
const q2fy26 = { rev: 1297, gm: 65.7, ebitda: 278, oi: -1, pat: 131, eps: 5.38 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Gross margin (%)', a: act.gm, e: null, c: null, y: q2fy26.gm, q: q1.gm, f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: null, c: null, y: null, q: null, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: Q2-Q4 revenue of ₹4,641 cr (FY27E less Q1) split evenly, at the 23.0% FY27E EBITDA margin; PAT = (FY27E ₹777 cr less Q1 ₹180 cr) / 3. No pre-results consensus was collected (no poll found by the update date). Other income Q2FY26 ₹(1) cr, Q1FY27 ₹2 cr. Screener basis; the company reports EBITDA ₹337.6 cr (21.6%) and PAT ₹181.8 cr. Q2FY27 EPS is on the enlarged share count after the September warrant conversion.',
  src: [SRC.ppt, SRC.scr],
};

const ops = {
  verticals: [['Finished dosages, ₹1,142 cr', 4.5, 18.2], ['API, ₹209 cr', 7.6, 22.6], ['PFI, ₹160 cr', 23.7, 20.5], ['Peptide CDMO, ₹49 cr', -18.7, 76.8]],
  geos: [['North America, ₹1,126 cr', 6.6, 13.9], ['Europe, ₹252 cr', 3.3, 64.7], ['Rest of world, ₹183 cr', 3.2, 17.1], ['Total, ₹1,560 cr', 5.6, 20.3]],
  kpis: [
    ['Growth tables above', 'QoQ / YoY in reported ₹', '', 'Divisions (left) and regions (right); the column heads read "CC" by page default, but Granules reports in rupees'],
    ['Gross margin (%)', '64.4', '65.6', 'West Asia input costs, partly offset by lower-cost US safety inventory'],
    ['EBITDA margin, company (%)', '21.6', '22.9', 'Freight up; remediation costs similar in Q3, "moderate significantly" from Q4'],
    ['R&D (₹ cr, % of sales)', '88.5 (5.7%)', '88.0 (6.0%)', '+26% YoY'],
    ['Complex generics, % of FD', '47', '50', 'Complex Gx revenue +38% YoY; H1 share 49%'],
    ['Peptide CDMO EBITDA (₹ cr)', '(15.2)', '(12.4)', 'H1 revenue ₹109 cr vs FY27 target of ≥₹240 cr; Q4 the heaviest quarter'],
    ['Net cash / (net debt) (₹ cr)', '828', '(101)', 'Balance warrant money received in September'],
    ['Cash from operations (₹ cr)', '65', '387', 'NWC 30% of sales (29%): US safety stock'],
    ['Capex (₹ cr)', '130', '89', 'H1 ₹219 cr; FY27 ~₹600 cr'],
    ['ROCE (%)', '17.6', '18.0', 'Ex Genome Valley and Senn ~25% (company)'],
    ['Pending ANDAs', '26', '', '3 potential sole first-to-file filed; 9 tied to Gagillapur (2 moved to the US site)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['K. P. Chigurupati, CMD', 'The inspection concluded with a Form 483 containing eleven observations. Based on our assessment, none of the observations relate to data integrity, cross-contamination or facility upkeep.', 'call'],
  ['K. P. Chigurupati, CMD', 'Typically, it takes about -- it should be about 90 to 100 days for response, but it all depends how things go.', 'call'],
  ['Priyanka Chigurupati, Executive Director', 'After you receive an EIR with a VAI or an NAI, the FDA takes a few weeks, a few months to provide approval. It\'s usually between 30 and 90 days after receiving the EIR.', 'call'],
  ['Mukesh Surana, CFO', 'Currently, the cost pressures are continuing and we are continuously working with customers to pass on the prices. But even if I pass on 100 out of 100, the percentage arithmetically will come down.', 'call'],
  ['Mukesh Surana, CFO', 'With respect to remediation expenses, Q4 onwards, it will moderate significantly. Q3 also will be similar to Q2.', 'call'],
  ['Priyanka Chigurupati, Executive Director', 'In total, we have about 5 launches within the next 2 quarters ... 2 products are controlled.', 'call'],
  ['Sanjay Kumar, CEO, Senn Tides', 'We are hopeful to close near our stated ambition and all the key to that lies in our smooth Q4 executions, where the offtakes are the maximum from the customer.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const cd = (b, g) => g.reduce((a, x) => (a.push((a.length ? a[a.length - 1] : b) * (1 + x / 100)), a), []).map(r1);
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
    ['Revenue growth (%)', [14.02, 11.8, 11.21], A.revenueGrowth],
    ['FD growth (%)', [14, 13, 12], A.businessLines.growth.fd],
    ['API growth (%)', [12, 6, 6], A.businessLines.growth.api],
    ['Peptide CDMO revenue (₹ cr)', cd(159.3, [57, 25, 25]), cd(159.3, A.businessLines.growth.cdmo)],
  ],
};
const epsChg = ne.map((v, i) => (v / oe[i] - 1) * 100);

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const px = M.price.last, up = V.upside;
const out = {
  symbol: 'GRANULES', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-02', price: px, priceDate: M.price.lastDate,
  rating: up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Revenue a touch ahead, margin squeezed by West Asia costs; the FDA re-inspection is a step, not the finish. SELL retained',
  verdict: `In line on revenue, a miss on margin and profit. We raise FY27E revenue 1% but cut EBITDA margin 50-70 bp; EPS moves ${pcs(epsChg[0])} / ${pcs(epsChg[1])} / ${pcs(epsChg[2])} for FY27-29E and the target stays ₹${n0(V.tp)}. At ₹${n0(px)} the stock is ${Math.abs(Math.round(up))}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+20% YoY, +6% QoQ), 1% above our ₹${n0(est.rev)} cr path and a first ₹1,500 cr quarter. Every division grew YoY (FD +18%, API +23%, PFI +20%), North America +14% and Europe +65%; peptide CDMO fell 19% QoQ to ₹49 cr.`,
    `EBITDA ₹${n0(act.ebitda)} cr (${mg(act).toFixed(1)}%, flat QoQ) was 5% below our ₹${n0(est.ebitda)} cr (${mg(est).toFixed(1)}%): gross margin fell 126 bp QoQ to 64.4% on West Asia input and freight costs, remediation spend continued and Senn lost ₹15 cr. PAT ₹${n0(act.pat)} cr (+39% YoY) was 9% below our ₹${n0(est.pat)} cr.`,
    `Gagillapur: the FDA's first re-inspection since the Feb-2025 warning letter (19-30 Oct) ended with 11 Form 483 observations, none on data integrity. Management expects resolution in ~90-100 days and approvals 30-90 days after an EIR, so the 9 blocked ANDAs (2 now moved to the US site) remain an FY28 story, as in our base case.`,
    `What changed: margins. Cost pressure "will persist" with pass-through "with a time lag"; we cut EBITDA margin to 22.3% / 23.0% / 23.5% (from 23.0 / 23.5 / 24.0%) and lift revenue on stronger API/PFI. The 19.5x Sep-28E P/E is unchanged, the target stays ₹${n0(V.tp)}; the stock fell 2.8% on 3-Nov to ₹${n0(px)}.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the two halves of our initiation case. Growth is real: revenue has risen for eight quarters in a row, complex generics grew 38% YoY, and five US launches (two controlled substances) are due in H2. But the margin is not expanding: H1 EBITDA margin is 22.3%, below the 22.9% of H2FY26, because input and freight inflation is passed on late and only in rupees, not in percentage points (CFO), remediation costs last until Q4, and Senn still loses money.',
    'Gagillapur is better than feared but not yet resolved. No repeat of the warning-letter findings and no data-integrity observations is a good outcome for a first re-inspection; the CMD called the audit "stringent". The sequence (response within 15 business days, FDA review of ~90-100 days, EIR, then 30-90 days to approvals) puts the first Gagillapur approvals in late FY27 at best and mostly in FY28, which is what our base case already assumed. A clean EIR is the bull case trigger, not a new fact.',
    `Estimates: FY27E revenue ₹${n0(F.sales[0])} cr (+${A.revenueGrowth[0].toFixed(1)}%; FD +15%, API +18%, PFI +10%, peptide CDMO ~₹220 cr, below the ₹240 cr target); EBITDA margin 22.3% with H2 at the H1 rate. FY28-29E revenue +${A.revenueGrowth[1].toFixed(1)}% / +${A.revenueGrowth[2].toFixed(1)}%, margin 23.0% / 23.5% as GLS (25% utilised, >50% by Q4) and launches add leverage. Higher net cash (₹828 cr) supports other income but is already in our numbers.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (19.5x P/E on Sep-28E EPS: Granules' own forward-P/E median since 2021 scaled by the pharma sector's re-rating); the quarter changes earnings, not that evidence. Target ₹${n0(V.tp)} (unchanged; P/E value ₹${n0(pe.value)}), ${Math.abs(Math.round(up))}% below the 3-Nov-2026 close of ₹${n0(px)}. The three brokers that updated on 3-Nov kept BUY ratings with targets of ₹950-1,010 (Emkay ₹950, ICICI Direct ₹975, Choice ₹1,010): our target is below all of them, as at initiation, because we do not pay for the Gagillapur approvals, first-to-file launches and the peptide CDMO before they show in earnings.`,
    scen: [['Bear', SC.bear.tp, '17x: re-inspection classified OAI, approvals blocked into FY29, cost inflation sticks'], ['Base', V.tp, '19.5x Sep-28E'], ['Bull', SC.bull.tp, '22.5x: clean EIR and approvals in FY27-28, a sole FTF win, peptide CDMO at USD50 mn early']],
  },
  risks: [
    'Upside risk to our SELL: a VAI/NAI classification for Gagillapur within months would release up to 9 ANDAs (~USD11 bn market) and lift FY28-29 growth above our 11-12%.',
    'Upside: faster pass-through of input and freight costs, or an end to the West Asia disruption, restores the 23-24% margin sooner.',
    'Upside: one of the three potential sole first-to-file ANDAs (Amphetamine ER ODT, Sodium Oxybate ER, Ruxolitinib ER) settles early.',
    'Downside: an OAI outcome or a further warning letter; Senn misses its FY27 targets again; working capital keeps rising (cash from operations ₹65 cr in Q2).',
    'Capital allocation: ₹828 cr of net cash and a ~₹2,000 cr capex plan; the CMD is looking at acquisitions.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 3-Nov-2026: the 2-Nov-2026 results, presentation and earnings call, the broker updates of 3-Nov, and the 3-Nov closing price (Screener.in daily series, NSE ₹797.60).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GRANULES Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg.map(r1).join('/')}`);
