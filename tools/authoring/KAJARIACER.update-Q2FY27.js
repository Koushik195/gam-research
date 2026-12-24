// KAJARIACER Q2FY27 results update (dated 26-Oct-2026, the trading day after the Saturday 24-Oct-2026 results).
// Writes data/raw/KAJARIACER/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/KAJARIACER.json; old estimates are the initiation's (history.json); the old drivers and the implied
// Q2 path come from the frozen initiation (versions/2026-09-30-initiation.json, public/frozen/KAJARIACER.json).
// revenueGrowth and the FY27E payout were re-synced with KAJARIACER.val.js syncGrowth/syncPayout (multiples not re-derived).
// Started by Team B (22-Dec-2026: frozen copy and sources), finished by Team A (23-Dec-2026).
// Usage: node src/model.js KAJARIACER && node tools/authoring/KAJARIACER.update-Q2FY27.js && node src/model.js KAJARIACER
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'KAJARIACER', 'research');
const rd = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const M = rd(path.join(ROOT, 'data', 'models', 'KAJARIACER.json'));
const H = rd(path.join(RD, 'history.json'));
const FZ = rd(path.join(ROOT, 'public', 'frozen', 'KAJARIACER.json'));
const A0 = rd(path.join(RD, 'versions', '2026-09-30-initiation.json')).assumptions;
const A = rd(path.join(RD, 'assumptions.json'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`KAJARIACER model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.forecast.dcf.tp !== 1640 || A0.asOf !== '2026-09-30') throw new Error('frozen initiation copy is not the 30-Sep-2026 report');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const f1 = v => v.toFixed(1);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n2 = v => v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pct = (a, b) => (a / b - 1) * 100;
// Close on 26-Oct-2026 (Screener daily series, NSE): ₹1,118.40; 23-Oct ₹1,136.60. The engine has no 26-Oct close yet.
const PX0 = 1136.6, PX = M.price.lastDate === DATE ? M.price.last : 1118.4;
const up = pct(V.tp, PX);

// Sources (all public by the close on 26-Oct-2026). The call was held on the morning of 26-Oct (audio posted that day;
// the transcript was filed later), so it is cited by its date.
const SRC = {
  ppt: { t: 'Kajaria Ceramics, Investor Update Q2FY27, 24-Oct-2026 (filed with BSE/NSE at 19:13 IST): consolidated income statement, tile volumes and revenue by source', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=0a875554-93ce-436e-b5c5-f795c71c055b.pdf' },
  call: { t: 'Kajaria Ceramics Q2FY27 investor conference call, 26-Oct-2026 (morning; hosted by Asian Market Securities; audio posted the same day, transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=65e31650-b6b7-4010-9aef-daef81b9b48f.pdf' },
  q1: { t: 'Kajaria Ceramics, Investor Update Q1FY27, 31-Jul-2026 (quarter-on-quarter comparisons)', url: 'https://www.kajariaceramics.com/storage/pdf/investor-update-q1-fy-27.pdf' },
  hsie: { t: 'HDFC Securities (HSIE), Building Materials Q2FY27 Results Preview, 1-Oct-2026: Kajaria ADD, ₹1,390; Q2 estimates (consensus proxy)', url: 'https://www.hdfcsec.com/hsl.docs//Building Materials - Q2FY27 Results Preview - HSIE-202610011705463126489.pdf' },
  pl: { t: 'PL Capital, Kajaria Ceramics Q2FY27 result update, 26-Oct-2026: BUY, ₹1,325 (was ₹1,458), 30x Sep-28E EPS', url: 'https://www.plindia.com/pl-research/kajaria-ceramics-kjc-in-q2fy27-result-update-demand-recovery-and-capacity-expansion-drive-growth-buy/' },
  tb: { t: 'Trade Brains, 26-Oct-2026 11:06 IST: results, ₹12 interim dividend (record date 29-Oct-2026), expansion plans', url: 'https://tradebrains.in/indian-markets/kajaria-ceramics-q2-net-profit-jumps-43-to-190-cr-announces-554-crore-expansion-plans-12752013' },
  scr: { t: 'Screener.in consolidated quarterly results (continuing operations) and daily price series (23-Oct ₹1,136.60; 26-Oct ₹1,118.40)', url: 'https://www.screener.in/company/KAJARIACER/consolidated/' },
};

// Reported (investor update p.4-5 and p.16; ₹ cr, MSM). Q1FY27 = H1 less Q2 (matches the Q1 update). Q2FY26 revenue is
// continuing operations (₹1,186.56 cr in the deck includes ₹0.55 cr of plywood). PAT to owners, after exceptional items.
const q = (vol, own, subs, out, vOwn, vSubs, vOut, bath, adh, rev, ebitda, pat, eps) => ({ vol, own, subs, out, vOwn, vSubs, vOut, tiles: own + subs + out, bath, adh, rev, ebitda, pat, eps });
const act = q(31.81, 694.20, 268.05, 328.50, 17.01, 7.03, 7.77, 123.59, 53.92, 1468.26, 286.50, 189.52, 12.06);
const q1 = q(60.62 - 31.81, 1325.23 - 694.20, 509.16 - 268.05, 617.88 - 328.50, 32.61 - 17.01, 13.11 - 7.03, 14.90 - 7.77, 245.09 - 123.59, 98.98 - 53.92, 1328.08, 546.83 - 286.50, 358.98 - 189.52, 10.64);
const ly = q(28.87, 579.73, 221.52, 250.20, 15.66, 6.30, 6.91, 102.39, 32.17, 1186.01, 212.90, 132.96, 8.35);
for (const o of [act, q1, ly]) { o.real = o.tiles / o.vol * 10; o.rOwn = o.own / o.vOwn * 10; o.rSubs = o.subs / o.vSubs * 10; o.rOut = o.out / o.vOut * 10; }

// GAM's implied Q2 estimate = the path stated at initiation (A0.build, _realisationWhy, _marginWhy): FY27E tile volume +8%
// after Q1's +6% (so +8.6% for Q2-Q4, applied to Q2FY26); FY27E realisation +6% "an H2 average ~7% below Q1" (Q1 ₹403.3), so
// Q2 is what is left of FY27E tile revenue after Q1 and H2; bathware +30%, adhesives +50% on Q2FY26; EBITDA margin = FY27E
// less Q1 over the rest of the year (18.2%); below EBITDA a quarter of FY27E depreciation, interest and other income; tax 26%.
const B0 = A0.build.base, vol27 = B0.tileVolume * (1 + A0.build.tileVolumeGrowth[0] / 100), g = (vol27 - q1.vol) / (B0.tileVolume - (56.05 - 28.87));
const tiles27 = vol27 * B0.tileRealisation * (1 + A0.build.tileRealisationGrowth[0] / 100) / 10, h2vol = (B0.tileVolume - 56.05) * g;
const est = { vol: ly.vol * g, bath: ly.bath * (1 + A0.build.bathGrowth[0] / 100), adh: ly.adh * (1 + A0.build.adhesivesGrowth[0] / 100) };
est.tiles = tiles27 - q1.tiles - h2vol * 403.3 * 0.93 / 10; est.real = est.tiles / est.vol * 10; est.rev = est.tiles + est.bath + est.adh;
const m0 = (F0.ebitda[0] - q1.ebitda) / (F0.sales[0] - q1.rev);
est.ebitda = est.rev * m0; est.pat = (est.ebitda - F0.dep[0] / 4 - F0.interest[0] / 4 + F0.otherIncome[0] / 4) * (1 - A0.taxRate[0] / 100); est.eps = est.pat / sh;
// Consensus proxy: HSIE preview (1-Oct-2026): revenue ₹1,497.5 cr, EBITDA ₹314.0 cr (21.0%), adj. PAT ₹206.1 cr, tile volume +11%.
const cons = { rev: 1497.5, ebitda: 314.0, mg: 21.0, pat: 206.1, vol: ly.vol * 1.11 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Tile sales volume (MSM)', a: act.vol, e: est.vol, c: cons.vol, y: ly.vol, q: q1.vol, f: 'n2' },
    { k: 'Tile realisation (₹/sq m)', a: act.real, e: est.real, c: null, y: ly.real, q: q1.real, f: 'n0' },
    { k: 'Bathware revenue (₹ cr)', a: act.bath, e: est.bath, c: null, y: ly.bath, q: q1.bath, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: cons.mg, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the path stated at initiation: tile volume +${f1((g - 1) * 100)}% YoY (FY27E +8% after Q1's +6%), realisation ₹${n0(est.real)}/sq m (FY27E +6% with H2 ~7% below Q1), bathware +30%, adhesives +50%, EBITDA margin ${f1(m0 * 100)}% (FY27E less Q1), a quarter of FY27E depreciation, interest and other income, tax 26%. Consensus = HDFC Securities preview of 1-Oct-2026 (volume +11%; its adj. PAT is before ~₹1 cr of minorities); no poll found. Q2 PAT is after a ₹1.55 cr exceptional loss. Q2FY26 and Q1FY27 EPS on the pre-buyback share count.`,
  src: [SRC.ppt, SRC.q1, SRC.hsie, SRC.scr],
};

// Operating metrics: revenue by business and tile volume / realisation by source (investor updates; growth in ₹ terms).
const g2 = (a, b) => r1(pct(a, b));
const ops = {
  verticalsHead: 'Revenue by business, Q2FY27', geosHead: 'Tile volume and realisation by source', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`Tiles (₹${n0(act.tiles)} cr)`, g2(act.tiles, q1.tiles), g2(act.tiles, ly.tiles)],
    [`Tiles: own plants (₹${n0(act.own)} cr)`, g2(act.own, q1.own), g2(act.own, ly.own)],
    [`Tiles: subsidiaries (₹${n0(act.subs)} cr)`, g2(act.subs, q1.subs), g2(act.subs, ly.subs)],
    [`Tiles: outsourced (₹${n0(act.out)} cr)`, g2(act.out, q1.out), g2(act.out, ly.out)],
    [`Bathware (₹${n0(act.bath)} cr)`, g2(act.bath, q1.bath), g2(act.bath, ly.bath)],
    [`Adhesives (₹${n0(act.adh)} cr)`, g2(act.adh, q1.adh), g2(act.adh, ly.adh)],
    [`Consolidated (₹${n0(act.rev)} cr)`, g2(act.rev, q1.rev), g2(act.rev, ly.rev)],
  ],
  geos: [
    [`Tile volume (${act.vol} MSM)`, g2(act.vol, q1.vol), g2(act.vol, ly.vol)],
    [`Volume: own plants (${act.vOwn} MSM)`, g2(act.vOwn, q1.vOwn), g2(act.vOwn, ly.vOwn)],
    [`Volume: subsidiaries (${act.vSubs} MSM)`, g2(act.vSubs, q1.vSubs), g2(act.vSubs, ly.vSubs)],
    [`Volume: outsourced (${act.vOut} MSM)`, g2(act.vOut, q1.vOut), g2(act.vOut, ly.vOut)],
    [`Realisation (₹${n0(act.real)}/sq m)`, g2(act.real, q1.real), g2(act.real, ly.real)],
    [`Realisation: own plants (₹${n0(act.rOwn)})`, g2(act.rOwn, q1.rOwn), g2(act.rOwn, ly.rOwn)],
    [`Realisation: subsidiaries (₹${n0(act.rSubs)})`, g2(act.rSubs, q1.rSubs), g2(act.rSubs, ly.rSubs)],
    [`Realisation: outsourced (₹${n0(act.rOut)})`, g2(act.rOut, q1.rOut), g2(act.rOut, ly.rOut)],
  ],
  kpis: [
    ['EBITDA margin (%)', f1(mg(act)), f1(mg(q1)), `Q2FY26 ${f1(mg(ly))}%; management: "stable" around this level, extra gains to go into price to win volume`],
    ['Gas cost, average (₹/scm)', '~70', '~71', 'North ~70.6, South 63, West 75 (Q1: 64 / 73 / 85); West to rise in Q3 on propane; Morbi gas ₹50 in Feb, ₹91 now'],
    ['Price rises since Feb-2026 (%)', '12-13', '10-11', 'North and South plants; Kajaria\'s Morbi plants 18-19%; Morbi makers 35-40%; gap to Morbi tiles 20-25% (was ~40%)'],
    ['Tile production, own + subsidiaries (MSM)', '22.94', `${f1(43.82 - 22.94)}`, 'Above the ~20.7 MSM a quarter of nameplate capacity (82.7 MSM a year)'],
    ['Bathware plant utilisation (%)', '54 / 42', '39 (Kerovit Global)', 'Kajaria Sanitaryware / Kerovit Global (Morbi); faucets at full use; bathware growth ~half price, half volume'],
    ['Net cash (₹ cr)', '635', '985 (Jun-26)', 'After the ₹297 cr buyback (July) and the ₹50 cr bathware buyout (Q2); ₹155 cr lent to NBFCs in H1 (call)'],
    ['Working-capital days', '48', '46', 'Up 2 days on higher sales'],
    ['ROCE / ROE (%, company basis)', '29.9 / 23.7', '28.1 / 21.4', 'Quarterly profit annualised on average capital (excluding cash) and equity'],
    ['Interim dividend (₹/share)', '12', '-', 'Declared 24-Oct-2026; record date 29-Oct-2026 (₹189 cr)'],
  ],
  src: [SRC.ppt, SRC.call, SRC.q1, SRC.tb],
};

// The transcript labels answers "Management"; the opening remarks are the chairman's.
const quotes = [
  ['Ashok Kajaria, Chairman', 'Our consolidated revenue grew by 24% year-to-year to INR1,468 crores supported by healthy volume and the market\'s positive response to price hikes.', 'call'],
  ['Management', 'Going forward also, we are very positively looking at a double-digit volume growth in the coming 6 months in the future also.', 'call'],
  ['Management', 'I would say we expect margins to remain stable going forward also, around the same numbers what we have given in the quarter. And any extra benefit we might get, we would like to pass on to the market to gain more volume share.', 'call'],
  ['Management', 'Looking at the trend, the gas prices are not going to come down, like we just got the news that the propane prices have increased in Morbi yesterday.', 'call'],
  ['Management', 'No, we have not taken any price hike last quarter, Q2, and we don\'t need intend to take any price hike in this quarter as well as of now.', 'call'],
  ['Management', 'There will be no incremental value growth as far as tile is concerned because the volume growth will be equal to almost equal to the value growth.', 'call'],
  ['Management', 'We are not greedy for margins. Rather, we will be focusing more on selling volumes.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; drivers from the initiation's assumptions), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const mgo = i => old.ebitda[i] / old.sales[i] * 100, mgn = i => F.ebitda[i] / F.sales[i] * 100;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => mgo(i)), neu: F.ebitda.map((v, i) => mgn(i)), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Tile volume growth (%)', A0.build.tileVolumeGrowth, A.build.tileVolumeGrowth],
    ['Tile realisation growth (%)', A0.build.tileRealisationGrowth, A.build.tileRealisationGrowth],
    ['Bathware growth (%)', A0.build.bathGrowth, A.build.bathGrowth],
    ['Adhesives growth (%)', A0.build.adhesivesGrowth, A.build.adhesivesGrowth],
    ['Treasury yield on net cash (%)', A0.treasuryYield, A.treasuryYield],
    ['Tax rate (%)', A0.taxRate, A.taxRate],
  ],
};
const ech = i => r1(pct(ne[i], oe[i]));

// Valuation: same method and multiple (35x Sep-28E EPS); the target moves only with Sep-28E EPS.
const meth = (D, k) => D.blend.methods.find(m => m.key === k);
const pe = meth(V, 'pe'), ev = meth(V, 'ev'), dcf = meth(V, 'dcf'), pe0 = meth(FZ.forecast.dcf, 'pe');
const at = x => Math.round(x * pe.metric / 5) * 5; // value at another multiple, rounded as the target is
const rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const real27 = B0.tileRealisation * (1 + A.build.tileRealisationGrowth[0] / 100), vol27n = B0.tileVolume * (1 + A.build.tileVolumeGrowth[0] / 100);
const h2real = (vol27n * real27 / 10 - act.tiles - q1.tiles) / (vol27n - act.vol - q1.vol) * 10;
const h2mg = (F.ebitda[0] - act.ebitda - q1.ebitda) / (F.sales[0] - act.rev - q1.rev) * 100;
const out = {
  symbol: 'KAJARIACER', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-24', price: PX, priceDate: DATE,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Volume +10% and prices held: ahead of our path, short of the street's 21% margin. EPS up ${Math.round(ech(2))}-${Math.round(ech(0))}%, BUY`,
  verdict: `A beat on our numbers, a miss on the street's: PAT ₹${n0(act.pat)} cr against our ₹${n0(est.pat)} cr and HDFC Securities' ₹${n0(cons.pat)} cr. Prices held where we had them slipping, so we raise FY27-29E EPS by ${ech(0)}% / ${ech(1)}% / ${ech(2)}% and the target by ${r1(pct(V.tp, prev.tp))}% to ₹${n0(V.tp)} on the same 35x. At ₹${n2(PX)} the stock offers ${Math.round(up)}% upside: BUY, with the multiple the main risk.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr, +${f1(pct(act.rev, ly.rev))}% YoY and +${f1(pct(act.rev, q1.rev))}% QoQ, ${f1(pct(act.rev, est.rev))}% above our path: tile volume ${act.vol} MSM (+${f1(pct(act.vol, ly.vol))}%, the double digits management promised; H1 +${f1(pct(60.62, 56.05))}%) at ₹${n0(act.real)}/sq m, flat on Q1 and +${f1(pct(act.real, ly.real))}% YoY, where our path had a ~${Math.round(-pct(est.real, q1.real))}% slip from Q1. Adhesives +${Math.round(pct(act.adh, ly.adh))}%; bathware only +${Math.round(pct(act.bath, ly.bath))}% against 35-40% guided.`,
    `EBITDA ₹${f1(act.ebitda)} cr, ${Math.round(pct(act.ebitda, est.ebitda))}% above our path; margin ${f1(mg(act))}% (Q1 ${f1(mg(q1))}%, Q2FY26 ${f1(mg(ly))}%) against our ${f1(mg(est))}%, but ${Math.round((cons.mg - mg(act)) * 100)} bp short of the 21.0% HDFC Securities expected. PAT to owners ₹${n0(act.pat)} cr (+${Math.round(pct(act.pat, ly.pat))}% YoY), ${Math.round(pct(act.pat, est.pat))}% above our path and ${Math.round(-pct(act.pat, cons.pat))}% below the street's. Interim dividend ₹12 a share.`,
    'Management sees double-digit volume growth in H2 (~130 MSM for FY27, ~145 MSM in FY28), no price rise planned, margins "stable" near 19% and gas not easing (propane up again in Morbi). The expansion budget is now ₹554 cr: Srikalahasti 12.5 MSM (was 10) by Jun-2027, Gailpur 11 MSM by Apr-2027, and a third adhesives plant.',
    `What changed: FY27E realisation +10% (was +6%), volume +9% (was +8%) and FY28E volume +10%; EBITDA margin ${A.ebitdaMargin.map(f1).join(' / ')}% (was ${A0.ebitdaMargin.map(f1).join(' / ')}%); bathware cut to +22%. Same 35x Sep-28E P/E. The stock fell ${f1(-pct(PX, PX0))}% on 26-Oct and is ${f1(-pct(PX, prev.price))}% below our initiation price.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation set Q2 one test: does volume reach double digits, and does realisation hold as Morbi restocks? Both held. Volume grew ${f1(pct(act.vol, ly.vol))}%, with every region and both retail and projects up, against an industry growing 5-6% (management), and realisation was flat on Q1 with no new price rise. The reason is the one we called borrowed: Morbi's gas went from ₹50/scm in February to ₹91 by late October, 40-50% of Morbi's 400-500 plants are idle and exports are down, so the gap between Kajaria and Morbi tiles is 20-25% instead of ~40%. It is still borrowed (HDFC Securities expects pre-war dynamics to return when gas normalises); what changed is how long it lasts, since there was no sign of easing by 26-Oct.`,
    `So we hold more of the price for longer. FY27E revenue ₹${n0(F.sales[0])} cr (+${f1(F.salesGrowth[0])}%): tile volume +9% (H2 +${f1(pct(vol27n - 60.62, B0.tileVolume - 56.05))}%), realisation +10% with H2 at ~₹${n0(h2real)}/sq m, ${f1(-pct(h2real, act.real))}% below Q2 for Morbi restocking in the winter, bathware +22%, adhesives +60%. EBITDA margin ${f1(mgn(0))}% (H2 ~${f1(h2mg)}%: West-region gas rises in Q3 and advertising goes up). For FY28E we take realisation −3% (management expects it about flat, with tile value growing only with volume; we keep a partial unwind of the gas premium) and an EBITDA margin of ${f1(mgn(1))}%, 50 bp above the initiation: the 23.5 MSM of new lines are cheaper to run and bathware and adhesives are moving to tile margins; still below the ~19% management calls comfortable. Capex rises to ₹${A.capex[0]} / ${A.capex[1]} cr for the bigger plants.`,
    `Our FY28-29E PAT (₹${n0(F.pat[1])} / ${n0(F.pat[2])} cr) is now ${Math.round(pct(F.pat[1], 697))}-${Math.round(pct(F.pat[2], 779))}% above HDFC Securities' pre-results numbers (₹697 / 779 cr), because we keep more of the price and the margin. What would change our mind: Morbi prices falling this winter as gas eases (the gap re-widening toward 40% would cut realisation faster than our −3%), bathware staying near +20% with its Morbi plants at 42-54% utilisation, and the use of cash: net cash fell to ₹635 cr after the July buyback, and ₹155 cr is lent to NBFCs the company will not name.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)} (was ₹${pe0.metric.toFixed(2)})`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${f1(V.ke)}%, terminal growth ${V.terminalGrowth}%, margin fading to 17%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 35x Sep-28E EPS (Kajaria's own one-year-forward P/E median since Apr-2021, 41.3x, moved by the building-materials peers' −14.8%), set at initiation; one quarter does not change that evidence. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), all from Sep-28E EPS, and ${Math.round(up)}% above the 26-Oct close of ₹${n2(PX)} (₹${n2(PX0)} on 23-Oct). The street is lower on the multiple, not the earnings: PL Capital BUY ₹1,325 (was ₹1,458) and HDFC Securities ADD ₹1,390 (1-Oct), both on 30x Sep-28E; 30x on our EPS gives ₹${n0(at(30))} (BUY). On the post-de-rating window flagged at initiation (23.5x) the value is ₹${n0(at(23.5))}, a HOLD.`,
    scen: [['Bear', SC.bear.tp, '24.5x: gas eases, Morbi cuts prices and the gap re-widens to ~40%; volume 3-5%, margin back to ~16%'], ['Base', V.tp, '35x Sep-28E'], ['Bull', SC.bull.tp, '41.5x: Morbi\'s gas handicap persists, double-digit volume, bathware at scale, margin ~19%']],
  },
  risks: [
    'Gas normalises and Morbi restocks: the price gap re-widens and realisation falls faster than our −3% for FY28E.',
    'Volume over margin: management will put cost gains into price to win share; margins could settle below our 18.5%.',
    'Expansion: the budget is already up 48% to ₹554 cr and Srikalahasti slipped to Jun-2027; 23.5 MSM of new GVT has to be sold.',
    'Adjacencies: bathware below guidance with Morbi plants at 42-54% utilisation; past losses in plywood, the UK venture and Kerovit.',
    `Valuation: 35x rests on Kajaria's pre-2025 history; the street uses 30x (₹${n0(at(30))}), and the post-de-rating window (23.5x) gives ₹${n0(at(23.5))}.`,
  ],
  estimates,
  keyFinNote: `Profit and EPS to owners; FY26 EPS pro forma on the 15.71 crore post-buyback shares (reported ₹30.48). FY27E DPS includes the July ₹296.7 cr buyback and ₹50 cr bathware buyout (₹${(346.7 / sh).toFixed(1)} a share); the ordinary dividend is ~₹${(F.dps[0] - 346.7 / sh).toFixed(1)}, of which ₹12 interim.`,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 24-Oct-2026 results and investor update, the 26-Oct earnings call, results-day news and broker notes, the HDFC Securities preview of 1-Oct, and the 26-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`KAJARIACER Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate} (model ${M.price.last} on ${M.price.lastDate}), upside ${out.upside}%; est rev ${Math.round(est.rev)} / vol ${est.vol.toFixed(2)} / real ${Math.round(est.real)} / EBITDA ${Math.round(est.ebitda)} (${f1(mg(est))}%) / PAT ${Math.round(est.pat)} / EPS ${est.eps.toFixed(2)} vs act ${act.rev} / ${act.vol} / ${Math.round(act.real)} / ${act.ebitda} / ${act.pat}; EPS ${oe.map(v => v.toFixed(2)).join('/')} -> ${ne.map(v => v.toFixed(2)).join('/')} (${[0, 1, 2].map(ech).join('/')}%); H2 real ${Math.round(h2real)} H2 mg ${f1(h2mg)}; 30x ${at(30)} 23.5x ${at(23.5)}`);
