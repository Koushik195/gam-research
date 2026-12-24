// Aarti Industries Q2FY27 results update, dated 2-Nov-2026: results approved at the board meeting of Friday 30-Oct-2026
// (14:00-17:30 IST, after the market closed), so Monday 2-Nov is the first trading day after them. March year-end
// (the filing's comparative is the "Year Ended 31st Mar 2026"), so Jul-Sep 2026 is Q2FY27.
// Writes data/raw/AARTIIND/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/AARTIIND.json; old estimates are the initiation's (history.json), old drivers from public/frozen/AARTIIND.json.
// Usage: node src/model.js AARTIIND && node tools/authoring/AARTIIND.update-Q2FY27.js && node src/model.js AARTIIND
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AARTIIND', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AARTIIND.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'AARTIIND.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`AARTIIND model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
// The engine's price series has no 2-Nov point (weekly series ends 30-Oct at ₹435.75); the 2-Nov close is Screener's daily point.
const PX = 428.8, PXDATE = '2026-11-02';
const upside = (V.tp / PX - 1) * 100;

// Sources (all public by the end of 2-Nov-2026).
const SRC = {
  res: { t: 'Aarti Industries unaudited standalone and consolidated results, quarter and half year ended 30-Sep-2026 (board meeting 30-Oct-2026, 14:00-17:30 IST; filed with BSE/NSE the same day)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/22600a61-c7c8-44c2-b973-18948ae9a662.pdf' },
  ppt: { t: 'Aarti Industries Q2 & H1 FY27 performance update (results presentation), filed 1-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=779fec81-cb4f-47e5-bc21-3f9683367f92.pdf' },
  call: { t: 'Aarti Industries Q2FY27 earnings call, 2-Nov-2026 (afternoon; audio recording filed with the exchanges the same day, transcript filed later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=92360e6c-7237-42da-aa31-8b8ebd512a14.pdf' },
  pl: { t: 'Prabhudas Lilladher, Aarti Industries Q2FY27 result update "Zone IV expansion to drive growth", 2-Nov-2026 (its pre-results estimates and the consensus it quotes)', url: 'https://plindia.com/ResReport/ARTO-2-11-26-PL.pdf' },
  scr: { t: 'Screener.in consolidated quarterly results and daily price series (2-Nov-2026 close)', url: 'https://www.screener.in/company/AARTIIND/consolidated/' },
};

// GAM's implied Q2FY27 estimate: the path in the initiation (30-Sep-2026). What FY27E left after Q1 (revenue ₹9,777 - 2,387 cr,
// EBITDA ₹1,398 - 382 cr, i.e. "~14% for Q2-Q4") split on last year's Q2 share of Q2-Q4 revenue (₹2,100 of 6,623 cr);
// depreciation, finance cost and other income: FY27E less Q1, split evenly; tax 14% (FY27E).
const w = 2100 / (2100 + 2318 + 2205);
const est = { rev: (init.estimates.sales[0] - 2387) * w, ebitda: (init.estimates.ebitda[0] - 382) * w, dep: (OF.dep[0] - 124) / 3, int: (330 - 83) / 3, oi: (15 - 3) / 3, tax: 14 };
est.pbt = est.ebitda - est.dep - est.int + est.oi; est.pat = est.pbt * (1 - est.tax / 100); est.eps = est.pat / sh;
// Consolidated, ₹ cr (filing). EBITDA = revenue (net of GST) less materials, traded goods, inventory change, employee,
// trade-forex and other expenses (Screener's operating profit); the company's ₹418 cr adds other income. PBT before
// exceptional items; PAT and EPS attributable to owners.
const act = { rev: 3668, ebitda: 410, oi: 7, dep: 125, int: 88, pbt: 204, tax: 34, pat: 168, eps: 4.65 };
const q1 = { rev: 2387, ebitda: 382, oi: 3, dep: 124, int: 83, pbt: 178, tax: 25, pat: 155, eps: 4.27 };
const ly = { rev: 2100, ebitda: 291, oi: 0, dep: 120, int: 100, pbt: 72, tax: -12, pat: 106, eps: 2.91 };
const cons = { rev: 2449, ebitda: 350 }; // consensus quoted by PL (₹24.49 bn / ₹3.5 bn); PL's own: ₹2,362 / 356 / PAT 139 cr
const mg = o => o.ebitda / o.rev * 100, dc = o => o.dep + o.int;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue, net of GST (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(cons), y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Depreciation + finance cost (₹ cr)', a: dc(act), e: dc(est), c: null, y: dc(ly), q: dc(q1), f: 'n0' },
    { k: 'PBT before exceptional items (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated; revenue net of GST (the company's headline ₹3,887 cr includes ₹218 cr of GST); PAT and EPS attributable to owners. GAM est. = the quarterly path implied by the initiation: FY27E less Q1 actuals, split on last year's Q2 share of Q2-Q4 revenue (${r1(w * 100)}%): revenue ₹${n0(est.rev)} cr, EBITDA margin ${r1(mg(est))}%, depreciation ₹${n0(est.dep)} cr, finance cost ₹${n0(est.int)} cr, tax 14%. Consensus = the pre-results consensus quoted by Prabhudas Lilladher (no PAT given; PL's own PAT estimate ₹139 cr). Q2FY26 PBT excludes ₹22 cr of exceptional gains (in PAT); Q1FY27 PBT excludes ₹2 cr.`,
  src: [SRC.res, SRC.pl, SRC.scr],
};

// End-use revenue from the presentation's rounded shares of gross revenue (₹3,887 / 2,627 / 2,250 cr); volumes from the
// presentation; cost lines from the filing (raw materials = materials consumed + traded goods + inventory change).
const gr = { q2: 3887, q1: 2627, ly: 2250 }, g = (a, b) => r1((a / b - 1) * 100);
const eu = (name, s2, s1, sl) => [`${name} (${s2}%, ~₹${n0(gr.q2 * s2 / 100)} cr)`, g(gr.q2 * s2, gr.q1 * s1), g(gr.q2 * s2, gr.ly * sl)];
const ops = {
  verticalsHead: 'Revenue by end use, Q2FY27 (share of gross revenue)', geosHead: 'Volumes and cost lines, Q2FY27 (consolidated)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [eu('Energy', 50, 38, 43), eu('Pharma', 13, 14, 10), eu('Agrochemicals & fertilisers', 12, 18, 19), eu('Dyes, pigments & inks', 12, 15, 11), eu('Polymers & additives', 10, 11, 12)],
  geos: [['Energy volumes', 51, 57], ['Non-energy volumes', 7, 19], ['Raw materials incl. traded goods (₹2,631 cr)', g(2631, 1532), g(2631, 1375)], ['Other expenses (₹490 cr)', g(490, 399), g(490, 314)], ['Employee cost (₹124 cr)', g(124, 120), g(124, 105)], ['Finance cost (₹88 cr)', g(88, 83), g(88, 100)]],
  kpis: [
    ['Gross margin (%)', '28.3', '35.8', 'Q2FY26 34.5%; spreads priced in rupees, held on ~2/3 of the portfolio (CEO); sulphur up 5-6x squeezed the acid chain'],
    ['Energy share of revenue (%)', '50', '38', 'Energy revenue ~₹1,900 cr vs ~₹1,000 cr in Q1; management expects 30-40% in the medium term'],
    ['Fuel-additive (MMA) capacity (kTPA)', '360', '290', 'Expansion completed Jul-2026; Q2 ran "almost at full capacity"; cracks above $20/bbl'],
    ['Trading revenue, H1 (₹ cr)', '~500', '', 'Bought-in volumes to seed markets for new capacity; traded-goods purchases ₹328 cr in Q2 (₹190 cr in Q1)'],
    ['EBITDA, standalone / consolidated (₹ cr)', '459 / 418', '', '~₹40 cr of profit on goods in transit held back at consolidation until delivery'],
    ['Inventory / trade payables, consolidated (₹ cr)', '2,266 / 2,412', '1,732 / 1,840 (Mar-26)', '₹800-1,000 cr of inventory is at sea at any time (CEO)'],
    ['Net debt (₹ cr)', '~4,650', '~4,300 (Mar-26)', 'Borrowings ₹5,147 cr less ₹495 cr cash; net debt/equity 0.74x (0.72x); ~4,900 at Jun-26'],
    ['Capital work in progress (₹ cr)', '2,222', '2,030 (Mar-26)', '₹1,800-1,900 cr, mostly Zone IV, to be capitalised by Mar-27'],
    ['Effective tax rate (%)', '16.7', '13.9', 'CFO: 15-20% for FY27-28 (was 10-15%) as deferred tax builds on new assets'],
  ],
  src: [SRC.res, SRC.ppt, SRC.call],
};

const quotes = [
  ['Suyog Kotecha, MD & CEO', 'We have seen a huge pull-up from the energy portfolio in the second quarter specifically, which was linked to extremely strong refining margin and gasoline-naphtha cracks.', 'call'],
  ['Suyog Kotecha, MD & CEO', 'There might be certain issues around Zone IV commissioning and the fixed cost associated with that coming into the P&L around Q4 ...', 'call'],
  ['Suyog Kotecha, MD & CEO', 'So there is definitely an upside in the NCB chain that we are seeing compared to our assumption. At the same time, we are running a bit delayed on Zone IV.', 'call'],
  ['Suyog Kotecha, MD & CEO', 'Typically, our pass-throughs are on an absolute basis, not on a percentage basis ...', 'call'],
  ['Suyog Kotecha, MD & CEO, on inventory', 'But irrespective of everything that we do, the risk cannot be fully eliminated.', 'call'],
  ['Suyog Kotecha, MD & CEO, on Zone IV', 'In the first 18 months, our target is to achieve INR250 crore to INR350-odd crore of bottom line from Zone IV.', 'call'],
  ['Chetan Gandhi, CFO, on tax', 'We will be somewhere between 15% to 20%.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; drivers from the frozen 30-Sep model), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OA = FZ.research.assumptions, NA = M.research.assumptions;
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
    ['Revenue growth (%)', OA.revenueGrowth, NA.revenueGrowth],
    ['EBITDA margin (%)', OA.ebitdaMargin, NA.ebitdaMargin],
    ['Finance cost (₹ cr)', OF.interest, F.interest],
    ['Tax rate (%)', OA.taxRate, NA.taxRate],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const pev = FZ.forecast.dcf.blend.methods.find(m => m.key === 'ev');
const nd = (ev.metric * ev.mult - ev.value * sh), ndOld = (pev.metric * pev.mult - pev.value * sh);
const ch = i => Math.round((ne[i] / oe[i] - 1) * 100), ce = i => Math.round((F.ebitda[i] / old.ebitda[i] - 1) * 100), up = r1(upside);
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'AARTIIND', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: PX, priceDate: PXDATE,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Record EBITDA on a thinner margin: the ₹400 cr quarter arrives, and so does more debt. Target ₹${n0(V.tp)}; ${rating === prev.rating ? `${rating} retained` : `${prev.rating} to ${rating}`}`,
  verdict: `A large beat in rupees (EBITDA ₹${n0(act.ebitda)} cr vs our ₹${n0(est.ebitda)} cr), a miss in percent (11.2% margin) and a heavier balance sheet. We raise FY27E EPS by ${ch(0)}% and FY28-29E by ${ch(1)}% / ${ch(2)}%, and the target by ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; after a ${Math.round((1 - PX / prev.price) * 100)}% fall since initiation, ₹${PX.toFixed(2)} leaves ${up}% upside: ${rating}${rating === 'BUY' ? ', only just' : ''}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+75% YoY, +54% QoQ), ${Math.round((act.rev / est.rev - 1) * 100)}% above our path and ${Math.round((act.rev / cons.rev - 1) * 100)}% above consensus. Energy revenue roughly doubled to ~₹1,900 cr (50% of sales) on volumes +51% QoQ, a full 360 kT fuel-additive plant and gasoline-naphtha cracks above $20/bbl; non-energy volumes +19% YoY. Input prices passed on and ~₹500 cr of trading in H1 inflate the line.`,
    `EBITDA ₹${n0(act.ebitda)} cr (company ₹418 cr incl. other income), a record: +41% YoY, ${Math.round((act.ebitda / est.ebitda - 1) * 100)}% above our path and ${Math.round((act.ebitda / cons.ebitda - 1) * 100)}% above consensus, with no significant inventory gains (CFO) and after ~₹40 cr of profit on goods in transit was held back at consolidation. Margin 11.2% (our ${r1(mg(est))}%): gross margin 28.3% from 35.8% as pass-through swells revenue. PAT ₹${act.pat} cr (+58% YoY) is about twice our ₹${n0(est.pat)} cr, helped by depreciation still at ₹125 cr (Zone IV not yet capitalised).`,
    'The cost is on the balance sheet: inventory ₹2,266 cr (₹1,732 cr at Mar-26) and net debt ~₹4,650 cr (~₹4,300 cr). The board and the 31-Oct EGM approved raising up to ₹1,000 cr to deleverage. Zone IV phase I started on 7-Sep; the other four blocks are due this year, with their fixed costs from Q4; a new 10-year-plus contract (~₹1,500 cr, from FY29) was signed.',
    `What changed: FY27E revenue +45% (was +18%) and EBITDA ₹${n0(F.ebitda[0])} cr (+${ce(0)}%); FY28-29E EBITDA +${ce(1)}% / +${ce(2)}% for wider NCB spreads and a full MMA plant, but finance cost +₹20-30 cr and tax 16-20% (was 14-18%), so EPS rises only ${ch(1)}% / ${ch(2)}%. The 12x Sep-28E EV/EBITDA is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation said a decade of capex had not yet paid, that guidance had been unreliable and that Q1FY27\'s record was inflated by ₹50-60 cr of inventory and currency gains. Q2 answers one of our tests: we asked for an underlying EBITDA run-rate above ₹400 cr a quarter without inventory gains, and Q2 delivered ₹410 cr (₹450 cr before the transit reserve) with none. The quality is mixed, though: half the revenue now comes from a crack-linked fuel additive at a thin margin, part of the growth is price and trading, the acid and PDA chains are under pressure, and Zone IV is running "a bit delayed".',
    `Estimates: H1 revenue is ₹6,055 cr and EBITDA ₹792 cr. For H2 we assume ~₹2,980 cr of revenue and ~₹390 cr of EBITDA a quarter (winter softness in fuel additives, Zone IV fixed costs from Q4, no further help from prices), giving FY27E revenue ₹${n0(F.sales[0])} cr and EBITDA ₹${n0(F.ebitda[0])} cr (${r1(F.ebitdaMargin[0])}%). FY28E revenue falls ${Math.abs(NA.revenueGrowth[1])}% as input prices ease while volumes grow ~10%; EBITDA ₹${n0(F.ebitda[1])} cr and ₹${n0(F.ebitda[2])} cr in FY29E. We still reach management's ₹1,800 cr floor (reiterated) only in FY29, a year late. FY27E depreciation (₹${n0(F.dep[0])} cr, unchanged) may prove high because Zone IV is capitalised late in the year.`,
    `Balance sheet: we forecast net debt of ₹${n0(-F.treasury[0])} cr at Mar-27 and ₹${n0(-F.treasury[1])} cr at Mar-28, which needs capex to drop to ₹350 cr and working capital to release as prices ease. The ₹1,000 cr fund-raise is not in our numbers: an equity issue near today's price would cut net debt by ₹1,000 cr and add ~6% to the share count, about -₹4 a share at our target.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, less ₹${n0(nd)} cr net debt`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 12x Sep-28E EV/EBITDA, derived at initiation from the stock's ~16x one-year-forward median since Apr-2023 less the ~31% sector de-rating, plus ~1x for faster EBITDA growth; five weeks on, only the numbers change. Sep-28E EBITDA rises to ₹${n0(ev.metric)} cr (was ₹${n0(pev.metric)} cr) and the net debt we deduct to ₹${n0(nd)} cr (was ₹${n0(ndOld)} cr). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${up}% above the 2-Nov-2026 close of ₹${PX.toFixed(2)}; the stock fell 1.6% on the day from ₹435.75 and is ${Math.round((1 - PX / prev.price) * 100)}% below the initiation price. P/E (₹${Math.round(pe.value)}) agrees; the DCF (₹${Math.round(dcf.value)}) is lower. PL kept Accumulate, ₹476 (21x Sep-28E EPS). The BUY is marginal: a close above ~₹${Math.floor(V.tp / 1.15)} would put it back to HOLD.`,
    scen: [['Bear', SC.bear.tp, '9x: crude falls and inventory losses follow, cracks collapse, Zone IV slips; EBITDA stuck near ₹1,300-1,400 cr'], ['Base', V.tp, '12x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '14x: Zone IV ramps in FY28, NCB spreads hold, fuel additives stay full; FY28 EBITDA near ₹1,800 cr']],
  },
  risks: [
    'Price reversal: inventory of ₹2,266 cr, ₹800-1,000 cr of it at sea; if crude and benzene-chain prices fall, gains turn into losses (management: the risk "cannot be fully eliminated").',
    'Energy, now half of revenue: Q2 rode cracks above $20/bbl; winter demand, aniline supply and new MMA capacity at competitors can cut volumes and spreads.',
    'Zone IV: already delayed; four blocks still to commission, fixed costs from Q4 and no take-or-pay contracts.',
    'Balance sheet: net debt ~₹4,650 cr and a ₹1,000 cr raise approved; an equity issue dilutes; CRISIL and India Ratings outlooks are Negative.',
    'Upside risk: China extends its anti-involution and VAT-rebate policy to PDA and other chains, or more long-term contracts are signed.',
  ],
  estimates,
  keyFinNote: 'Revenue net of GST; net profit attributable to owners. FY26 profit includes a tax credit (effective tax -15%).',
  asOfNote: 'Written with information public by the end of 2-Nov-2026: the results filed on 30-Oct-2026, the presentation filed on 1-Nov-2026, the 2-Nov-2026 earnings call, Prabhudas Lilladher\'s 2-Nov results note and the 2-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`AARTIIND Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${n0(est.rev)} EBITDA ${n0(est.ebitda)} PBT ${n0(est.pbt)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev} / ${act.ebitda} / ${act.pbt} / ${act.pat}; EPS old ${oe.map(r1)} new ${ne.map(r1)}; ND ${n0(nd)} (was ${n0(ndOld)})`);
