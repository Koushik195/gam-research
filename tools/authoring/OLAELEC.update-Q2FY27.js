// Ola Electric Q2FY27 (Jul-Sep 2026; March year-end) results update, dated 13-Nov-2026: the trading day after the
// 12-Nov-2026 results (filed after market hours; earnings call 12-Nov-2026, 17:00 IST). Writes
// data/raw/OLAELEC/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/OLAELEC.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js OLAELEC && node tools/authoring/OLAELEC.update-Q2FY27.js && node src/model.js OLAELEC
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'OLAELEC', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'OLAELEC.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-13';
if (M.meta.asOf !== DATE) throw new Error(`OLAELEC model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'OLAELEC.json'), 'utf8')); // the initiation as published
const shOld = FZ.forecast.F.shares; // 462.84 cr post-QIP shares (before the Nov-2026 rights issue)
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;
const rightsIn = F.shares > 490; // OLAELEC.patch.js item 5 active (asOf on or after the 2-Nov-2026 allotment)
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';

// Sources (all public by the 13-Nov-2026 close). The call was held on 12-Nov-2026 (audio filed the same day); quotes are
// from it, read in the transcript the company filed later.
const SRC = {
  letter: { t: 'Ola Electric Q2FY27 shareholders\' letter and investor presentation, filed with NSE/BSE on 12-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=558d7371-f441-453d-93f2-1ba62967fb7a.pdf' },
  kpi: { t: 'Ola Electric KPI data book for Q2FY27 (deliveries, segment financials), filed with NSE/BSE on 12-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=efa3ff09-1074-45c7-8ee2-a9987450afac.pdf' },
  call: { t: 'Ola Electric Q2FY27 earnings call, 12-Nov-2026 (audio filed the same day; transcript later filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=6b03c310-fab0-49ba-b6dc-42b28ca18593.pdf' },
  bt: { t: 'Business Today, 12-Nov-2026 17:35 IST (results after market hours; borrowings)', url: 'https://www.businesstoday.in/markets/stocks/story/ola-electrics-q2-net-loss-narrows-to-rs-362-crore-yoy-stock-climbs-4-567165-2026-11-12' },
  kotak: { t: 'Kotak Institutional Equities Q2FY27 preview, via multibagg.ai (12-Nov-2026, before the results)', url: 'https://www.multibagg.ai/market-pulse/articles/ola-electric-q2-sales-preview-cmwdeyced00322dqp144d5985' },
  rights: { t: 'Inc42, 7-Oct-2026, updated 3-Nov-2026 (rights issue: 37.03 cr partly paid shares at ₹27, ₹16.20 on application; allotment)', url: 'https://inc42.com/?p=575042' },
  ather: { t: 'Ather Energy Q2FY27 investor presentation and KPIs, filed with NSE/BSE on 26-Oct-2026 (peer volumes)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=e53cb3ae-2082-40f2-ba3b-8e4ff342075b.pdf' },
  scr: { t: 'Screener.in quarterly results and Sep-2026 balance sheet (consolidated); NSE bhavcopy for 13-Nov-2026 (close ₹34.65)', url: 'https://www.screener.in/company/OLAELEC/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the path stated in the initiation (assumptions of 30-Sep-2026: volume._why "Q2 ~42k";
// _marginWhy: FY27E gross profit ~Rs677 cr, opex excl. lease rent ~Rs320 cr in Q2). Revenue per delivery and gross margin
// for Q2-Q4 are FY27E less Q1 actuals; PAT adds a third of the initiation's FY27E below-EBITDA items left after Q1.
const q1 = { units: 39192, rev: 455, gp: 139, opex: 304, ebitda: -165, pat: -336, eps: -0.71 };
const est = { units: 42000, rpu: (init.estimates.sales[0] - q1.rev) * 1e7 / (180000 - q1.units), gm: (677 - q1.gp) / (init.estimates.sales[0] - q1.rev) * 100, opex: 320 };
est.rev = est.units * est.rpu / 1e7; est.ebitda = est.rev * est.gm / 100 - est.opex;
est.below = ((init.estimates.pat[0] - q1.pat) - (init.estimates.ebitda[0] - q1.ebitda)) / 3;
est.pat = est.ebitda + est.below; est.eps = est.pat / shOld;
const act = { units: 34667, rev: 421, gp: 126, gm: 29.93, ebitda: -218, pat: -362, eps: -0.77, oi: 27, int: 63, dep: 108 };
act.opex = act.gp - act.ebitda; act.rpu = act.rev * 1e7 / act.units;
const y = { units: 52666, rev: 690, gp: 213, gm: 30.9, ebitda: -203, pat: -418, eps: -0.93 }; y.opex = y.gp - y.ebitda; y.rpu = y.rev * 1e7 / y.units;
q1.rpu = q1.rev * 1e7 / q1.units; q1.gm = 30.5;
const cons = { rev: 507, ebitda: -140, pat: -315.3 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Deliveries (units)', a: act.units, e: est.units, c: null, y: y.units, q: q1.units, f: 'n0' },
    { k: 'Revenue per delivery (₹)', a: act.rpu, e: est.rpu, c: null, y: y.rpu, q: q1.rpu, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'Gross margin (%)', a: act.gm, e: est.gm, c: null, y: y.gm, q: q1.gm, f: 'pct', bp: true },
    { k: 'Opex excl. lease rent (₹ cr)', a: act.opex, e: est.opex, c: null, y: y.opex, q: q1.opex, f: 'n0', lowerBetter: true },
    { k: 'EBITDA before other income (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: y.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(cons), y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's path: ~42,000 deliveries; revenue per delivery for Q2-Q4 = (FY27E revenue ₹${n0(init.estimates.sales[0])} cr less Q1 ₹455 cr) ÷ (180,000 less 39,192) = ₹${n0(est.rpu)}; gross margin on the same basis (₹677 cr less ₹139 cr) ÷ ₹1,689 cr = ${r1(est.gm)}%; opex excl. lease rent ~₹320 cr; PAT adds a third of the FY27E below-EBITDA items left after Q1 (₹${n0(-est.below)} cr). Consensus = Kotak preview. EBITDA before other income and lease rent (company "operating EBITDA", Screener basis); including lease rent −₹246 cr (Q1 −₹195 cr). Q1 opex includes a one-off ₹57 cr credit. EPS as reported; GAM est. on ${r1(shOld)} cr post-QIP shares (the quarter predates the rights issue).`,
  src: [SRC.kpi, SRC.letter, SRC.scr, SRC.kotak],
};

const ops = {
  verticalsHead: 'Ola: volume, price and cost', geosHead: 'E-2W market and the main listed peer', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [[`Deliveries (${n0(act.units)})`, pct(act.units, q1.units), pct(act.units, y.units)], ['Revenue per delivery', pct(act.rpu, q1.rpu), pct(act.rpu, y.rpu)],
    ['Revenue from operations', pct(act.rev, q1.rev), pct(act.rev, y.rev)], ['Gross profit', pct(act.gp, q1.gp), pct(act.gp, y.gp)],
    ['Opex incl. leases (Q1 before the ₹57 cr credit)', pct(369, 390), pct(369, 472)], ['Automotive segment revenue', pct(420, 455), pct(420, 688)]],
  geos: [['Industry e-2W volume (5.99 lakh)', pct(599317, 526000), 82.7], ['Ather Energy wholesale (93,211)', 12.1, 42.1], ['Ola deliveries', pct(act.units, q1.units), pct(act.units, y.units)]],
  kpis: [
    ['Share of industry e-2W volume (%)', r1(act.units / 599317 * 100).toFixed(1), r1(q1.units / 526000 * 100).toFixed(1), `Deliveries ÷ industry volume (company); 16.8% in Q2FY26. Ather 15.6%. ~4,000-5,000 ready vehicles slipped into October for want of chargers`],
    ['ASP / gross margin per unit (₹)', '1,21,000 / 35,000', '1,14,000 / 35,000', 'Price increases offset part of higher commodity costs (company)'],
    ['Gross margin before PLI (%)', '26.5', '23.3', 'Reported 29.9% (30.5%): PLI worth ~₹20 cr vs ~₹43 cr in Q1 (GAM, from the two margins)'],
    ['Automotive: revenue / EBITDA / PAT (₹ cr)', '420 / (120) / (214)', '455 / (112) / (233)', 'Segment FCF (134); auto borrowings ₹337 cr'],
    ['Cell: revenue / EBITDA / PAT (₹ cr)', '3 / (32) / (84)', '5 / 28 / (28)', 'Q1 had a one-off credit; 6 GWh at COD 23-Sep; NMC yields 70-75%; ACC PLI extended to CY2031'],
    ['Cash from operations / FCF (₹ cr)', '(188) / (371)', '(215) / (351)', 'Capex ~₹183 cr, mostly the cell plant (SBI project loan)'],
    ['Borrowings / cash, 30-Sep-2026 (₹ cr)', '1,819 / 750', '2,476 / 1,542 (Mar-26)', 'Plus leases ₹220 cr; cell debt up from ₹714 cr to ₹1,482 cr; before the rights money'],
    ['Dealers / stores (8-Nov-2026)', '255 / 319', '– / –', 'First dealer 4-Sep; 450 stores by December, 700 by March 2027; D2C orders stopped 1-Nov'],
    ['Production / dealer wholesale (units)', 'Oct: 14,092 / 13,505', 'Sep: 12,284 / 3,955', 'Plan: Nov 20,000 / 16,000, Dec 25,000 / 20,000; 1-11 Nov production 5,526'],
  ],
  src: [SRC.kpi, SRC.letter, SRC.call, SRC.ather],
};

const quotes = [
  ['Deepak Rastogi, CFO', 'If there is one headline for Q2, or even going forward, it is this: demand is no longer our constraint. What sets our pace now is the ramp-up of our supply chain, and we are scaling that rapidly.', 'call'],
  ['Bhavish Aggarwal, Chairman & MD', 'Revenue was around ₹421 crores, and volumes were around 35,000–36,000. About 4,000–5,000 vehicles could not be booked as revenue because ... the vehicles were ready for delivery but the chargers could not come in.', 'call'],
  ['Bhavish Aggarwal, Chairman & MD', 'Gross margin will come down a bit in Q3 and Q4 because the business model transitions to the dealer model, and dealers take a certain commission. Our operating margin, however, will improve meaningfully from Q3 onwards.', 'call'],
  ['Bhavish Aggarwal, Chairman & MD', 'It is 60:40. 60% has come in, and 40% will come in when we make the next call. We have not announced a date yet.', 'call'],
  ['Bhavish Aggarwal, Chairman & MD', 'In the whole ₹1,000 crores, not all of it is liquid receivables. Some of it will have to be consumed in the future as we do more business, and some is part of the inverted duty structure.', 'call'],
  ['Bhavish Aggarwal, Chairman & MD', 'We want to first stabilise 6 GWh, but in our mid-to-long-term roadmap, going to 20 GWh is absolutely on the cards.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json) on its 462.84 cr shares; new = this build on the model share count
// (499.87 cr once the rights issue is in, OLAELEC.patch.js item 5), so the EPS change includes the dilution.
const old = init.estimates, oe = old.pat.map(p => p / shOld), ne = F.pat.map(p => p / sh);
const A0 = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: rightsIn ? 'EPS (₹; new on post-rights shares)' : 'EPS (₹)', old: oe, neu: ne, f: 'n2' },
  ],
  drivers: [
    ["Deliveries ('000)", [180, 220, 260], F.volume.map(v => v / 1e3)],
    ["Revenue per delivery (₹ '000)", [119.1, 128.6, 136.0], F.revPerUnit.map(v => r1(v / 1e3))],
    ["Vehicle revenue per unit (₹ '000)", [108, 110, 111], A0.build.vehicleRpu],
    ['Capex (₹ cr)', [350, 200, 220], F.capex],
  ],
};

const pick = a => a[1] * 0.5 + a[2] * 0.5; // Sep-28E = half FY28E, half FY29E
const evs = V.blend.methods.find(m => m.key === 'evs'), ath = V.blend.methods.find(m => m.key === 'ath'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const nd28 = -pick(F.treasury), nd28old = -pick(FZ.forecast.F.treasury), eq = evs.value * sh;
const RIGHTS = { shares: 37.0272665, cash: 999.74 }, radj = rightsIn ? evs.value : (eq + RIGHTS.cash) / (sh + RIGHTS.shares);
const preRights = rightsIn ? (eq - RIGHTS.cash) / (sh - RIGHTS.shares) : evs.value; // memo: the same forecasts without the rights issue
const radjTp = Math.round(radj), radjUp = (radjTp / M.price.last - 1) * 100;
const sg = v => (v < 0 ? '−' : '') + Math.abs(v); // signed with a true minus
const up = r1(V.upside), chgTp = r1((V.tp / prev.tp - 1) * 100), dPx = r1((M.price.last / prev.price - 1) * 100);
const revChg = F.sales.map((s, i) => Math.round(pct(s, old.sales[i]))), lossW = F.pat.map((p, i) => Math.round(old.pat[i] - p));
const rightsLine = rightsIn ? `The target includes the rights issue allotted on 2-Nov-2026: all 37.03 cr new shares (${r1(sh)} cr in total) and the full ₹1,000 cr (₹600 cr received on application; the ₹400 cr call, compulsory but not yet dated, as cash to come). At ₹27 the new shares were issued below our value, so they cost existing holders ~₹${r1(preRights - evs.value)} a share: without them the same forecasts give ₹${r1(preRights)}.` : `The engine excludes the October rights issue on both sides (37.03 cr new shares; ₹1,000 cr, of which ₹600 cr received and a ₹400 cr call not yet dated): adding both gives ₹${r1(radj)} a share, which rounds to ₹${radjTp} (${sg(r1(radjUp))}%, ${radjUp < -5 ? 'SELL' : radjUp < 15 ? 'HOLD' : 'BUY'}).`;

const ratingWhy = rating === 'HOLD'
  ? `Why HOLD: not because anything improved. Our target falls ${Math.abs(chgTp)}% to ₹${V.tp}, but the price has fallen ${Math.abs(dPx)}% since initiation (₹${prev.price} to ₹${M.price.last}), so the gap is ${sg(up)}%, just inside the HOLD band (SELL below −5%). ${rightsLine} We read the stock as fully valued at best: the target rests on the multiple the market has paid for Ola's own shrinking sales, and every cross-check (₹${r1(ath.value)} at Ather's multiple, a negative DCF) is far lower.`
  : `Why ${rating}: the target falls ${Math.abs(chgTp)}% to ₹${V.tp} and sits ${Math.abs(up)}% ${up < 0 ? 'below' : 'above'} the ₹${M.price.last} close (the price is down ${Math.abs(dPx)}% since initiation). ${rightsLine}${rightsIn ? ` That rounds to ₹${Math.round(preRights)} (${sg(r1((Math.round(preRights) / M.price.last - 1) * 100))}%, ${(Math.round(preRights) / M.price.last - 1) * 100 < -5 ? 'SELL' : 'HOLD'}): the rating turns on the dilution and on rounding, so we read the stock as fully valued rather than deeply overvalued.` : ''} The cross-checks are far lower (₹${r1(ath.value)} at Ather's multiple; the DCF is negative).`;
const out = {
  symbol: 'OLAELEC', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-12', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Deliveries fall 12% before the dealer ramp; losses wider for longer. Target cut to ₹${V.tp}; ${rating === prev.rating ? `${rating} retained` : `${rating} on the rule, only because the price fell`}`,
  verdict: `A miss on every line: revenue ₹${act.rev} cr was ${Math.abs(Math.round(pct(act.rev, est.rev)))}% below our path and ${Math.abs(Math.round(pct(act.rev, cons.rev)))}% below Kotak's, and the EBITDA loss (₹${-act.ebitda} cr) was ₹${Math.round(est.ebitda - act.ebitda)} cr wider than ours. We cut revenue ${Math.abs(revChg[0])}% / ${Math.abs(revChg[1])}% / ${Math.abs(revChg[2])}% for FY27-29E and widen the losses; target ₹${V.tp} (was ₹${prev.tp}). At ₹${M.price.last} that is ${sg(up)}%: ${rating}${rating === 'HOLD' ? `, ${r1(up + 5)} pt inside the band (rights-adjusted ₹${radjTp}, ${radjUp < -5 ? 'SELL' : 'HOLD'})` : ''}.`,
  takeaways: [
    `Deliveries ${n0(act.units)} (−${Math.abs(r1(pct(act.units, q1.units)))}% QoQ, −${Math.abs(Math.round(pct(act.units, y.units)))}% YoY) vs our ~42,000, while e-2W industry volume rose 83% YoY to 5.99 lakh: Ola's share fell to ~5.8% (Q1 7.5%; Ather ~15.6%). Revenue ₹${act.rev} cr (−7.5% QoQ, −39% YoY), 16% below our ₹${n0(est.rev)} cr; revenue per delivery ₹${n0(act.rpu)} (+4.6% QoQ) on mix and price.`,
    `Gross margin 29.9% (our ${r1(est.gm)}%; 26.5% before PLI) and opex excl. leases ₹${act.opex} cr (our ~₹320 cr): EBITDA before other income −₹${-act.ebitda} cr (−51.8%) vs our −₹${n0(-est.ebitda)} cr and Kotak's −₹140 cr. PAT −₹${-act.pat} cr (our −₹${n0(-est.pat)} cr, Kotak −₹315 cr). Cash from operations −₹188 cr, free cash flow −₹371 cr.`,
    'New: the switch to dealers. 255 dealers and 319 stores in two months (450 by December, 700 by March 2027); company-store orders stopped on 1-Nov. October production 14,092 and dealer wholesale 13,505; management plans 25,000 a month by December and says demand now exceeds supply. Dealer commission will lower gross margin in H2; opex falls ~₹50 cr a quarter. Rights issue: ₹600 cr received, ₹400 cr call undated.',
    `What changed: FY27E deliveries 172,000 (from 180,000); revenue per delivery 3-5% lower on dealer commission; EBITDA margin ${F.ebitdaMargin.map(v => sg(r1(v))).join('% / ')}% for FY27-29E (from −25.0 / −11.7 / −4.4%); losses ₹${Math.min(...lossW)}-${Math.max(...lossW)} cr a year wider. Method and multiple unchanged (6x Sep-28E EV/Sales)${rightsIn ? `; the rights issue adds ₹1,000 cr and 8% more shares (${r1(sh)} cr)` : ''}.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation said the reset was real but the volume had not come back. Q2 says the same, more starkly: in a market that grew 83% YoY and ~14% QoQ, Ola delivered 12% fewer vehicles than in Q1, its share of industry volume fell to ~5.8%, and Ather alone sold 2.7 times as many. Unit economics held (gross profit ~₹35,000 a vehicle) and opex before Q1's one-off fell 5%, but on lower revenue the EBITDA loss widened to ₹218 cr. Part of the miss is the switch itself: company stores stopped taking orders as dealers opened from 4-Sep, and ~4,000-5,000 ready vehicles waited for chargers.`,
    `The dealer network is the new evidence: 319 stores in two months and 13,505 vehicles wholesaled in October. Management says demand now exceeds supply and plans 25,000 vehicles in December. Its record on its own targets is poor (breakeven volume, market share, cell timelines), and November production was 5,526 in the first 11 days, so we forecast from the run-rate: Q3 ~46,000 (part of it channel stocking for new stores) and Q4 ~52,000, FY27E 172,000. FY28-29E volumes stay at 220,000 / 260,000. Dealers cost margin: their commission comes out of revenue and gross profit, so revenue per delivery and gross margin fall in H2 even as opex drops. EBITDA losses: ₹${n0(-F.ebitda[0])} / ${n0(-F.ebitda[1])} / ${n0(-F.ebitda[2])} cr (were ₹536 / 331 / 156 cr); breakeven moves beyond FY30.`,
    `Funding: borrowings fell to ₹1,819 cr (auto only ₹337 cr), but cell debt rose to ₹1,482 cr; with ₹750 cr of cash and ₹220 cr of leases, net debt was ~₹1,290 cr at 30-Sep before the rights money. On our numbers free cash flow is −₹${n0(-F.fcf[0])} cr in FY27E and −₹${n0(-F.fcf[1])} cr in FY28E, so the ₹1,000 cr rights issue covers less than a year of burn; more equity (the ₹1,500 cr enabling resolution, outside money in the cell company) is likely. Faster GST refunds from 1-Nov and the dealer working-capital cycle are an upside to cash we do not model.`,
    ratingWhy,
  ],
  valuation: {
    rows: [
      ['EV/Sales (primary)', `6x Sep-28E revenue ₹${n0(evs.metric)} cr, less net debt ₹${n0(nd28)} cr; ${r1(sh)} cr shares`, r1(evs.value)],
      ['EV/Sales at Ather\'s multiple (cross-check)', `3.5x Sep-28E revenue, less net debt`, r1(ath.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, r1(dcf.value)],
      rightsIn ? ['EV/Sales before the rights issue (memo)', `${r1(shOld)} cr shares, without the ₹1,000 cr`, r1(preRights)] : ['EV/Sales with the rights issue (memo)', '+37.03 cr shares, +₹1,000 cr cash', r1(radj)],
    ],
    text: `We keep the method and the multiple (6x Sep-28E EV/Sales, derived at initiation from Ola's own one-year-forward EV/Sales median over the 12 months to Sep-2026 less the auto sector's same-window move): six weeks on, only the forecasts change. Sep-28E revenue falls ${Math.abs(Math.round(pct(evs.metric, 3183)))}% to ₹${n0(evs.metric)} cr; net debt at Sep-28E ${nd28 < nd28old ? 'falls' : 'rises'} to ₹${n0(nd28)} cr (was ₹${n0(nd28old)} cr)${rightsIn ? `, as the rights money more than offsets the wider losses, but over ${r1(sh)} cr shares (was ${r1(shOld)} cr)` : ''}; so the target falls to ₹${V.tp} (was ₹${prev.tp}), ${sg(up)}% vs the 13-Nov-2026 close of ₹${M.price.last}. ${rightsIn ? '' : `With the rights issue added on both sides (memo row) the value is ₹${r1(radj)}, ₹${radjTp} rounded. `}The stock fell 3.0% on 13-Nov from ₹35.74 (NSE) on 12-Nov.`,
    scen: [['Bear', SC.bear.tp, '5.5x: share stays ~6%, dealer economics worse, more equity'], ['Base', V.tp, '6x Sep-28E'], ['Bull', SC.bull.tp, '7x: dealers lift share to 12-15%, storage arrives, margin ~6 pt higher']],
  },
  risks: [
    `Upside risk: the dealer ramp beats our run-rate (management plans 25,000 vehicles a month by December); each ₹100 cr of Sep-28E revenue is worth ~₹${r1(600 / sh)} a share at 6x.`,
    'Upside to cash: faster GST refunds from 1-Nov-2026 (30-40% of ~₹1,000 cr of receivables is refundable, CMD) and negative working capital under dealers; we hold working capital at 31.6% of revenue.',
    'Downside: dealer commission stays high for longer, commodity costs rise again, or the supply chain does not ramp (management has missed its own volume and share targets before).',
    'Funding and dilution: the ₹400 cr rights call (in our numbers as cash to come), the ₹1,500 cr enabling resolution and outside equity in the cell company for 6 → 20 GWh.',
    'Cell plant: NMC yields 70-75% now (target ~90% in Q4FY27), LFP from Q4; ACC PLI milestones; SEBI show-cause and consumer-regulator cases.',
  ],
  estimates,
  keyFinNote: rightsIn ? `FY26 EPS pro forma on the ${r1(sh)} cr shares after the Jun-2026 QIP and the Nov-2026 rights issue (reported −₹4.16); estimates on the same count, partly paid shares in full.` : 'FY26 EPS on the post-QIP share count (reported −₹4.16); estimates on 462.84 cr shares, before the Oct-2026 rights issue.',
  asOfNote: 'Written with information public by the close on 13-Nov-2026: the 12-Nov-2026 results (filed after market hours), shareholders\' letter, investor presentation and KPI data book, the 12-Nov earnings call, results-day news, Kotak\'s pre-results preview, the rights-issue terms and allotment (Oct-Nov 2026), and the 13-Nov closing price (NSE bhavcopy; Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`OLAELEC Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; rights-adjusted ₹${r1(radj)}; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);
