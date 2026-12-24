// Shree Cement Q2FY27 results update (dated 26-Oct-2026, the trading day after the 23-Oct-2026 results and call).
// Writes data/raw/SHREECEM/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/SHREECEM.json; old estimates are the initiation's (history.json).
// Usage: node tools/authoring/SHREECEM.update-Q2FY27.assump.js && node src/model.js SHREECEM
//        && node tools/authoring/SHREECEM.update-Q2FY27.js && node src/model.js SHREECEM
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SHREECEM', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SHREECEM.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`SHREECEM model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const chg = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the close on 26-Oct-2026).
const SRC = {
  call: { t: 'Shree Cement Q2FY27 earnings call, 23-Oct-2026 (hosted by ICICI Securities; transcript filed with BSE/NSE on 29-Oct-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=65ec122e-79bb-4512-b4be-6d63212bebcf.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily closes (23-Oct ₹22,735; 26-Oct ₹23,540)', url: 'https://www.screener.in/company/SHREECEM/consolidated/' },
  mosl: { t: 'Motilal Oswal, Shree Cement 2QFY27 results update, 24-Oct-2026 (Neutral, TP ₹25,060 at 16x FY28E EV/EBITDA; standalone estimates)', url: 'https://investmentguruindia.com/editorial/uploads/news-pdf/70b5a2ed_SRCM-20261024-MOFSL-RU-PG010.pdf' },
  pl: { t: 'PL Capital (Prabhudas Lilladher), Shree Cement Q2FY27 result update, 23-Oct-2026 (BUY, TP ₹28,379 from ₹27,969; 17x Sep-28E EV/EBITDA)', url: 'https://www.plindia.com/pl-research/shree-cement-srcm-in-q2fy27-result-update-strong-volumes-but-higher-fuel-costs-impacted-q2-buy/' },
};

// GAM's implied Q2 estimate = the initiation's FY27E path applied to last year's quarters. After Q1FY27 (11.45 MT,
// revenue ₹6,233 cr, EBITDA ₹1,272 cr), FY27E (45.8 MT, revenue ₹22,884 cr, EBITDA ₹4,855 cr) needed Q2-Q4 volume of
// 34.35 MT (+5.95% on Q2-Q4FY26's 32.42 MT), revenue ₹16,651 cr (+6.3% on ₹15,662 cr) and EBITDA ₹3,583 cr (+8.4% on
// ₹3,305 cr). Q2 est = Q2FY26 x those growth rates. PAT = EBITDA + a third of the rest of FY27E other income (₹643 cr less
// Q1's ₹212 cr), less a third of the rest of depreciation (₹2,674 cr less ₹686 cr) and finance cost (₹230 cr less ₹57 cr),
// taxed at the initiation's 29%.
const ly = { vol: 9.23, rev: 4761, ebitda: 974, pat: 310, eps: 85.51, oi: 179 };
const q1 = { vol: 11.45, rev: 6233, ebitda: 1272, pat: 531, eps: 146.67, oi: 212 };
const act = { vol: 10.52, rev: 5897, ebitda: 1016, pat: 263, eps: 72.57, oi: 112 };
const est = { vol: ly.vol * 34.35 / 32.42, rev: ly.rev * 16651 / 15662, ebitda: ly.ebitda * 3583 / 3305 };
est.pat = (est.ebitda + (643 - 212) / 3 - (2674 - 686) / 3 - (230 - 57) / 3) * 0.71; est.eps = est.pat / sh;
const ept = o => o.ebitda / o.vol * 10, mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'MOFSL est.', 'Var. vs MOFSL', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Sales volume, consolidated (MT)', a: act.vol, e: est.vol, c: null, y: ly.vol, q: q1.vol, f: 'n2' },
    { k: 'India volume (MT)', a: 9.31, e: null, c: 8.6, y: 7.91, q: 10.49, f: 'n2', note: 'MOFSL est. (standalone)' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA per tonne, consolidated (₹)', a: ept(act), e: est.ebitda / est.vol * 10, c: null, y: ept(ly), q: ept(q1), f: 'n0', note: 'Management: ₹966 / 1,055 / 1,111' },
    { k: 'EBITDA per tonne, standalone (₹)', a: 912, e: null, c: 837, y: null, q: null, f: 'n0', note: 'MOFSL basis; PL Capital est. ₹896' },
    { k: 'Other income (₹ cr)', a: act.oi, e: (643 - 212) / 3, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E path after Q1, applied to Q2FY26: Q2-Q4 volume +5.95%, revenue +6.3%, EBITDA +8.4% YoY; PAT adds a third of the rest of FY27E other income and deducts a third of the rest of depreciation and finance cost, taxed at 29%. No consensus poll found; MOFSL's pre-results estimates are on a standalone basis (volume 8.6 MT, EBITDA/t ₹837, EBITDA ₹720 cr vs ₹850 cr actual, standalone PAT ₹180 cr vs ₹210 cr).`,
  src: [SRC.scr, SRC.call, SRC.mosl, SRC.pl],
};

// Ops: the page's two small tables are labelled for IT services; here they carry volume/price/cost lines
// (QoQ %, YoY %) and mix/logistics lines.
const ops = {
  verticals: [
    ['Consolidated volume', chg(10.52, 11.45), chg(10.52, 9.23)],
    ['India volume', chg(9.31, 10.49), chg(9.31, 7.91)],
    ['India realisation (₹/t)', chg(4870, 4919), chg(4870, 4840)],
    ['Blended cost of production (₹/t)', chg(4636, 4329), chg(4636, 4245)],
    ['Fuel cost (₹ per 000 kcal)', chg(2.09, 1.95), chg(2.09, 1.66)],
    ['RMC volume (2.73 lakh m³)', null, 153],
    ['RMC revenue (₹129 cr)', null, 182],
  ],
  geos: [['Rail share of dispatches (%)', -0.5, -2.5], ['Lead distance (km)', chg(427, 445), chg(427, 441)], ['Blended cement share (%)', null, -10], ['Premium share of trade (%)', 6, 8]],
  kpis: [
    ['EBITDA per tonne, consolidated (₹)', '966', '1,111', 'Q2FY26: ₹1,055; lower on fuel'],
    ['Fuel cost (₹ per 000 kcal)', '2.09', '1.95', 'Q3 guided ₹2.15-2.20; petcoke 11% of mix (66% a year ago), imported coal 75%, AFR 12%'],
    ['India capacity utilisation (%)', '56', '–', 'Q2FY26: 52%'],
    ['Trade share (%)', '61', '–', 'Non-trade growing faster (infrastructure, railways, data centres)'],
    ['Premium share (%)', '29', '23', 'Q2FY26: 21%; target 40%'],
    ['Blended cement share (%)', '58', '–', 'Q2FY26: 68%'],
    ['Green power share (%)', '65.2', '–', '667 MW green of 1,170 MW; +80 MW under way'],
    ['UAE cement capacity (MTPA)', '7.0', '4.0', '3 MTPA mill commissioned Sep-26; UAE volume ~2.1 MT in H1'],
    ['Capex (₹ cr)', '895 (H1)', '456', 'H2 guided ₹700-800 cr'],
    ['Consolidated net cash (₹ cr)', '8,168', '–', 'Management, Q2 call'],
  ],
  src: [SRC.call, SRC.scr],
};

const quotes = [
  ['Neeraj Akhoury, MD', 'Consol EBITDA rose by about 4% from INR974 crores to INR1,016 crores. However, consolidated EBITDA per ton declined to INR966 from INR1,055 a year ago, primarily due to a higher fuel cost.', 'call'],
  ['Subhash Jajoo, CFO', 'For the current quarter, the landed cost was INR2.09 as against INR1.66 last year and INR1.95 for the June quarter. And for the coming quarter, we believe this will be around INR2.20.', 'call'],
  ['Neeraj Akhoury, MD', 'My sense is that quarter 3 cost should not be very different than what we have seen in quarter 2.', 'call'],
  ['Neeraj Akhoury, MD', 'So far, we have seen better prices. October is better than September ... I feel we should be able to deliver a better price than what we saw in Q2.', 'call'],
  ['K K Jain, Joint President, Finance & Accounts', 'As we said, we should be between 40 million to 41 million tons.', 'call'],
  ['Subhash Jajoo, CFO', 'In UAE for the first 6 months, we have already done around 2.1 million. So we expect similar rate for the second half of the year ... total will be around UAE will be around 4 million to 5 million tons.', 'call'],
  ['Neeraj Akhoury, MD', 'What as an internal target we have kept is in a few years, we should be crossing 40% premium share.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.eps, ne = F.pat.map(p => p / sh);
const OLDB = { vol: [45.8, 50.3, 53.9], nsr: [4800, 4900, 5000], ept: [1060, 1150, 1175] }, cb = A.cementBuild;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Sales volume, consolidated (MT)', OLDB.vol, cb.volume],
    ['Cement revenue per tonne (₹)', OLDB.nsr, cb.nsr],
    ['EBITDA per tonne (₹)', OLDB.ept, cb.ebitdaPerTonne],
    ['Tax rate (%)', [29, 28, 28], A.taxRate],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const parts = V.sotp.parts, op = parts[0], nc = parts[1];
const up = r1(V.upside), rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const ebC = [0, 1, 2].map(i => chg(F.ebitda[i], old.ebitda[i])), epsC = [0, 1, 2].map(i => chg(ne[i], oe[i]));
const out = {
  symbol: 'SHREECEM', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-23', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Volume +18% in India, but fuel takes EBITDA/t to ₹966. Estimates trimmed, TP ₹${n0(V.tp)}, BUY retained`,
  verdict: `Volume and revenue beat our path; EBITDA (${chg(act.ebitda, est.ebitda)}%) and PAT (${chg(act.pat, est.pat)}%) missed it on fuel and lower other income. We cut FY27-29E EBITDA by ${Math.abs(ebC[2])}-${Math.abs(ebC[1])}% and EPS by ${Math.abs(epsC[2])}-${Math.abs(epsC[0])}%, and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the upside is ${up}%: BUY.`,
  takeaways: [
    `Volume is the story: India 9.31 MT (+18% YoY), consolidated 10.52 MT (+14%) against our ${r1(est.vol)} MT; India utilisation 56% (52%). Revenue ₹${n0(act.rev)} cr (+24% YoY) was ${chg(act.rev, est.rev)}% above our path, helped by RMC (+182%) and other operating revenue; India realisation ₹4,870/t (+1% YoY, -1% QoQ).`,
    `EBITDA ₹${n0(act.ebitda)} cr (+4% YoY) and ₹966/t against our ₹${n0(est.ebitda / est.vol * 10)}/t: fuel ₹2.09 per 000 kcal (₹1.66 a year ago) lifted blended cost to ₹4,636/t. On the street's standalone basis it was a beat (EBITDA/t ₹912 vs MOFSL ₹837, PL ₹896). PAT ₹${n0(act.pat)} cr (-15% YoY) vs our ₹${n0(est.pat)} cr, with other income only ₹112 cr and tax at 32%.`,
    'Guidance: India 40-41 MT for FY27 (H1 19.8 MT, so H2 needs ~+4-7% YoY), fuel ₹2.15-2.20 in Q3 with Q3 cost "not very different" from Q2, October prices above September. UAE: new 3 MTPA mill (7 MTPA total), ~4-5 MT annualised.',
    `What changed: fuel stays higher for longer and the tax rate is ~31-32%. We cut EBITDA/t to ₹${cb.ebitdaPerTonne.map(n0).join(' / ')} (FY27-29E; was 1,060 / 1,150 / 1,175) and raise revenue per tonne to reflect H1; the 15x Sep-28E EV/EBITDA multiple is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that Shree would win back volume after a year of choosing price over share, and that FY27 margins would dip before recovering as fuel normalised. Q2 delivered more volume than we expected (India +18% for a second quarter, premium share 29%) at a price only 1% lower QoQ, so the volume half of the thesis is ahead of plan. The margin half is behind: fuel is still rising (₹2.09 to ₹2.15-2.20 per 000 kcal in Q3) and Shree has moved from petcoke (11% of the mix, from 66%) to imported coal.',
    `Volumes: we keep India at 41.0 MT (top of the 40-41 MT guidance) and trim UAE to 4.5 MT (management: 4-5 MT), giving FY27E ${cb.volume[0]} MT (was 45.8); FY28-29E ${cb.volume[1]} / ${cb.volume[2]} MT (India +8% / +7%, Meghalaya from Q4FY28). Revenue per tonne is running far above our path (H1 ₹5,521/t all-in, partly RMC and other operating revenue), so FY27E revenue rises ${chg(F.sales[0], old.sales[0])}% to ₹${n0(F.sales[0])} cr even with lower volume.`,
    `Margins: H1 EBITDA/t was ₹1,041; we model H2 at ~₹1,040 (H2FY26 ₹1,005) as better October prices offset fuel, so FY27E ₹${n0(cb.ebitdaPerTonne[0])}. We take FY28E to ₹${n0(cb.ebitdaPerTonne[1])} (was 1,150) and FY29E ₹${n0(cb.ebitdaPerTonne[2])} (was 1,175). With tax at 31.5% / 30% / 30% (was 29 / 28 / 28; Shree stays in the old regime) EPS falls ${Math.abs(epsC[0])}% / ${Math.abs(epsC[1])}% / ${Math.abs(epsC[2])}% (FY27-29E). FY27E capex falls to ₹1,650 cr (H1 ₹895 cr, H2 ₹700-800 cr guided).`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${op.mult}x Sep-28E EBITDA ₹${n0(op.metric)} cr + net cash at Sep-27E ₹${n0(nc.value)} cr, less minorities at book`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (15x EV/EBITDA on Sep-28E EBITDA, from Shree's own forward median of 20x times the cement sector's ~25% de-rating, plus net cash): four weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}, ${chg(V.tp, prev.tp)}%), ${up}% above the 26-Oct-2026 close of ₹${n0(M.price.last)}, so BUY stands by the house rule; above ₹${n0(V.tp / 1.15)} the rating would move to HOLD. The stock rose 3.5% on 26-Oct (₹22,735 on 23-Oct). Post-results street targets: MOFSL ₹25,060 (Neutral, 16x FY28E EV/EBITDA), PL Capital ₹28,379 (BUY, 17x Sep-28E); ours sits inside that range. The DCF (₹${n0(dcf.value)}) stays well below: it prices the 21% long-run margin fade, which a 15x multiple does not.`,
    scen: [['Bear', SC.bear.tp, '13x: capacity outruns demand, fuel stays high, EBITDA/t back to ~₹950-1,000'], ['Base', V.tp, '15x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '20x (own median): fuel normalises, premium and trade mix lift EBITDA/t to ~₹1,200+']],
  },
  risks: [
    'Fuel: Q3 guided at ₹2.15-2.20 per 000 kcal (Q2 ₹2.09); imported coal is 75% of the mix and West Asia keeps freight and packaging volatile.',
    'Price discipline: industry capacity additions over FY27-28 against 7-10% demand growth; a weak monsoon may hold back rural demand.',
    'Mix: trade share at 61% and blended cement at 58% (68% a year ago) as non-trade and infrastructure grow faster.',
    'UAE: West Asia conflict; the new 3 MTPA mill ramps at ~15-30% utilisation in its first year.',
    'Execution: Meghalaya (local protests; commissioning guided for Q4FY28) and the path to 80 MTPA; WDV depreciation keeps reported EPS below cash earnings.',
    'Upside risk: October price gains hold, premium share towards 40%, fuel eases in H2.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 23-Oct-2026 results and earnings call (transcript filed on 29-Oct-2026; quotes are from the call as held), broker notes dated 23-24 Oct-2026, and the 26-Oct close (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SHREECEM Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est vol ${r1(est.vol)} vs ${act.vol}; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}; est PAT ${Math.round(est.pat)} vs act ${act.pat}`);
