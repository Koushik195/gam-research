// POWERGRID Q2FY27 results update (dated 4-Nov-2026: results approved Sunday 1-Nov-2026, earnings call Tuesday 3-Nov-2026;
// the note is dated the trading day after the call so that the call can be used).
// Writes data/raw/POWERGRID/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/POWERGRID.json; the old estimates are the initiation's (history.json). Modelled on TCS.update-Q2FY27.js.
// Usage: node src/model.js POWERGRID && node tools/authoring/POWERGRID.update-Q2FY27.js && node src/model.js POWERGRID
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'POWERGRID', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'POWERGRID.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`POWERGRID model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;

// Sources (all public by the close on 4-Nov-2026).
const SRC = {
  pr: { t: 'POWERGRID Q2FY27 results press release, 1-Nov-2026, as reported by Devdiscourse (2-Nov-2026, 14:50 IST)', url: 'https://www.devdiscourse.com/article/business/4000605-powergrid-q2-consolidated-net-profit-rises-8-yoy-to-rs-3866-crore-total-income-crosses-rs-12000-crore-mark' },
  sa: { t: 'PSU Connect, 2-Nov-2026 (standalone results, interim dividend, record date)', url: 'https://www.psuconnect.in/financial/powergrid-declares-3-interim-dividend-reports-strong-q2-h1-fy27-results' },
  ppt: { t: 'POWERGRID Q2FY27 investor presentation, summarised by Multibagg (4-Nov-2026)', url: 'https://www.multibagg.ai/market-pulse/articles/powergrid-q2-profit-income-offsets-ppt-cmw1t2nki001n2go5y59218q9' },
  call: { t: 'POWERGRID Q2FY27 earnings call, 3-Nov-2026 (as summarised by Prabhudas Lilladher, 3-Nov-2026, and Sovrenn, 4-Nov-2026; transcript later filed with NSE/BSE)', url: 'https://www.sovrenn.com/knowledge/power-grid-corporation-of-india-q2-fy27-concall-rs-40-000-cr-capex-guidance-outlook' },
  pl: { t: 'Prabhudas Lilladher, Q2FY27 result update "Capex guidance raised, capitalisation trimmed", 3-Nov-2026 (BUY, TP ₹321)', url: 'https://www.plindia.com/ResReport/PWGR-3-11-26-PL.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income)', url: 'https://www.screener.in/company/POWERGRID/consolidated/' },
  px: { t: 'Screener.in daily closing prices (4-Nov-2026 close ₹262.05)', url: 'https://www.screener.in/company/POWERGRID/consolidated/' },
};

// GAM's Q2 estimate: the initiation gave annual forecasts with growth tied to capitalisation (mostly H2) and no quarterly
// path, so the implied quarter applies the FY27E assumptions to Q2FY26: revenue Q2FY26 x (1 + 4.0%) = 11,476 x 1.04;
// EBITDA margin 81.0%; other income, finance cost and depreciation one quarter of FY27E (₹840 / 8,600 / 12,325 cr);
// tax 20%; EPS on 929.83 crore shares.
const est = { rev: 11476 * 1.04 };
est.ebitda = est.rev * init.estimates.ebitda[0] / init.estimates.sales[0];
est.oi = 840 / 4; est.int = 8600 / 4; est.dep = 12325 / 4;
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * 0.8; est.eps = est.pat / sh;
const act = { rev: 11816, ebitda: 9716, oi: 333, int: 2191, dep: 3196, pbt: 4663, pat: 3866, eps: 4.16 };
const q1 = { rev: 11497, ebitda: 9430, oi: 202, int: 2023, dep: 3128, pbt: 4481, pat: 3598, eps: 3.87 };
const yo = { rev: 11476, ebitda: 9055, oi: 712, int: 2148, dep: 3223, pbt: 4395, pat: 3566, eps: 3.83 };
const mg = o => o.ebitda / o.rev * 100;
// Street: PL states revenue was 3% below and adjusted PAT 8% above Street estimates, EBITDA in line.
const cons = { rev: 11816 / 0.97, pat: 3861 / 1.08 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: yo.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yo.ebitda, q: q1.ebitda, f: 'n0', note: 'PL: in line with Street' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yo), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income incl. JV share (₹ cr)', a: act.oi, e: est.oi, c: null, y: yo.oi, q: q1.oi, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: null, c: null, y: yo.int, q: q1.int, f: 'n0' },
    { k: 'Depreciation (₹ cr)', a: act.dep, e: null, c: null, y: yo.dep, q: q1.dep, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: yo.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yo.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = FY27E assumptions applied to Q2FY26 (revenue +4.0%, EBITDA margin 81.0%, a quarter of FY27E other income, finance cost and depreciation, tax 20%). Consensus is implied from PL's stated variances (revenue 3% below, adjusted PAT ₹3,861 cr 8% above Street; EBITDA in line); no poll found. Cost lines carry no beat/miss tag (our quarterly path: finance cost ₹2,150 cr, depreciation ₹3,081 cr). Screener lines: Q2 tax rate 17.1% (Q2FY26 19%). Q2FY26 other income included a larger JV/other gain.`,
  src: [SRC.scr, SRC.pr, SRC.pl],
};

const ops = {
  // Rendered under the page's fixed headers (first column, then "QoQ", then "YoY"): growth rates for the quarter.
  verticals: [
    ['Transmission charges (₹11,191 cr)', null, pct(11191, 10736)],
    ['Revenue from operations (₹11,816 cr)', pct(11816, 11497), pct(11816, 11476)],
    ['EBITDA (₹9,716 cr)', pct(9716, 9430), pct(9716, 9055)],
    ['PAT (₹3,866 cr)', pct(3866, 3598), pct(3866, 3566)],
    ['Standalone PAT (₹3,819 cr)', null, 7],
  ],
  geos: [
    ['Debt, Sep-26 (₹1,51,207 cr)', pct(151207, 145586), pct(151207, 135923)],
    ['Net worth, Sep-26 (₹1,06,748 cr)', null, pct(106748, 98932)],
    ['CWIP incl. advances (₹55,419 cr)', null, pct(55419, 47782)],
    ['Works in hand (₹2.20 lakh cr)', pct(2.20, 1.76), null],
    ['H1 operating expenses (₹3,974 cr)', null, pct(3974, 3591)],
  ],
  kpis: [
    ['Capex (₹ cr)', '9,099', '7,765', 'H1 ₹16,864 cr; FY27 guidance raised to ₹37,000-40,000 cr (from ₹37,000 cr)'],
    ['Capitalisation (₹ cr)', '~4,000', '~5,300', 'H1 ₹9,300 cr; FY27 guidance cut to ₹25,000-30,000 cr (from ₹30,000 cr)'],
    ['Works in hand (₹ lakh cr)', '2.20', '1.76', '89% TBCB; 11 TBCB wins in FY27 to 31-Oct (~₹8,100 cr annual tariff) incl. Barmer HVDC'],
    ['TBCB bidding pipeline (₹ lakh cr)', '0.67', '1.19', 'Refill expected from ~22 planned HVDCs and ~₹1.36 lakh cr of GEC-III intra-state work'],
    ['Transmission availability, H1 (%)', '99.81', '', '1,87,576 ckm; 293 substations; 6,49,116 MVA'],
    ['Receivable days', '10.5', '15.2 (Q2FY26)', 'H1 collection 102.1% of billing; dues >45 days ₹1,285 cr'],
    ['Regulatory and one-off drag (₹ cr)', '547', '', 'Q2 bridge: +₹887 cr from new assets, -₹354 cr regulatory (aged assets), -₹193 cr non-recurring'],
    ['Debt : equity', '59:41', '58:42 (Sep-25)', 'Debt up ₹5,621 cr QoQ to fund capex'],
    ['First interim dividend (₹/share)', '3.00', '4.50 (FY26 1st)', 'Record date 6-Nov-2026, paid 30-Nov-2026'],
  ],
  src: [SRC.pr, SRC.ppt, SRC.sa, SRC.call],
};

// No verbatim transcript was available by 4-Nov-2026 (it is filed days later): these are management's statements as
// reported in the press release and in call summaries, marked as such.
const quotes = [
  ['POWERGRID press release (1-Nov-2026)', 'On Consolidated basis, Profit After Tax and Total Income stood at 3,866 crore and 12,055 crore respectively.', SRC.pr.t],
  ['POWERGRID press release (1-Nov-2026)', 'POWERGRID maintained average transmission system availability of 99.81% till Q2FY27.', SRC.pr.t],
  ['Management on the call (paraphrase, per Sovrenn)', 'No projects are on hold or delayed; equipment supply is not a constraint after bulk procurement of transformers.', SRC.call.t],
  ['Management on the call (paraphrase, per PL)', 'FY27 capex of ₹37,000-40,000 cr and about ₹40,000 cr a year in FY28-29 with potential upside; capitalisation guidance now ₹25,000-30,000 cr, with a few weeks of delay shifting capitalisation into the next quarter.', SRC.pl.t],
  ['Management on the call (paraphrase, per PL)', 'Right-of-way remains an industry-wide issue: market-rate compensation guidelines must be adopted by each state and will raise project costs.', SRC.pl.t],
  ['Management on the call (paraphrase, per PL)', 'One or two HVDC awards are possible by FY28; new entrants such as road EPC companies do not set Power Grid\'s bid returns.', SRC.pl.t],
].map(([who, text, src]) => ({ who, text, src }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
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
    ['Revenue growth (%)', [4, 7.5, 9], [3, 7.5, 9]],
    ['Capex (₹ \'000 cr)', [37, 45, 45], [40, 40, 42]],
    ['Finance cost (₹ \'000 cr)', [8.6, 9.4, 10.4], [8.7, 9.4, 10.3]],
    ['Tax rate (%)', [20, 20, 20], [19, 20, 20]],
  ],
};

const pb = V.blend.methods.find(m => m.key === 'pb'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = r1(V.upside);
const out = {
  symbol: 'POWERGRID', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-01', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margin and a low tax rate lift PAT 4% above our path; capitalisation guidance trimmed. HOLD, target unchanged',
  verdict: `A quality-light beat: revenue in line with us, below the Street; PAT ${r1(pct(act.pat, est.pat))}% above our path on margin and tax. Capex up, capitalisation down: FY27E EPS ${r1(pct(ne[0], oe[0]))}%, FY28-29E ${r1(pct(ne[1], oe[1]))}% / ${r1(pct(ne[2], oe[2]))}%. Target ₹${n0(V.tp)} unchanged; at ₹${n0(M.price.last)} the stock is fairly valued: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${r1(pct(act.rev, yo.rev))}% YoY, +${r1(pct(act.rev, q1.rev))}% QoQ), ${r1(Math.abs(pct(act.rev, est.rev)))}% below our path and ~3% below the Street. Transmission charges rose 4.2%, but ₹354 cr of regulatory step-downs on assets past 12 years and ₹193 cr of lost one-offs absorbed most of the ₹887 cr from new assets.`,
    `EBITDA margin ${r1(mg(act))}% (Q2FY26 ${r1(mg(yo))}%; our ${r1(mg(est))}%) on lower other expenses; PAT ₹${n0(act.pat)} cr (+${r1(pct(act.pat, yo.pat))}% YoY) beat our ₹${n0(est.pat)} cr and the Street (~₹${n0(cons.pat)} cr) helped by a 17% tax rate. Receivable days 10.5; availability 99.81%.`,
    'Order book jumped: works in hand ₹2.20 lakh cr (₹1.76 lakh cr in Q1), led by the Barmer HVDC; 11 TBCB wins so far in FY27 carry ~₹8,100 cr of annual tariff. Capex guidance rose to ₹37,000-40,000 cr.',
    'What changed: capitalisation guidance cut to ₹25,000-30,000 cr (H1 only ₹9,300 cr), so FY27 revenue growth falls to 3% from 4%; higher margin and lower tax offset it. FY28-29E EPS dip 1-2% on higher depreciation and finance cost from the bigger capex. P/B 2.05x Sep-28E book unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation\'s central tension: Power Grid is winning more work than ever (works in hand up 25% QoQ to ₹2.2 lakh cr), but turning it into tariff is slow. H1 capitalisation of ₹9,300 cr against a cut ₹25,000-30,000 cr guide leaves ₹16,000-21,000 cr for H2, which is the same back-ending we flagged at initiation. Each quarter of slippage pushes about ₹130-150 cr of annual tariff (13-15% of cost) into the next year.',
    'The beat was in costs and tax, not in the top line. Other expenses fell to 12% of revenue from 15% and the tax rate was 17.1%; neither is a run-rate we capitalise. We raise FY27E EBITDA margin by 80 bp to 81.8% (H1 82.0%) and cut FY27E tax to 19%, while lowering FY27E revenue growth to 3.0%. FY27E PAT ends almost unchanged (+0.5%).',
    'For FY28-29E we keep revenue growth (7.5% / 9%) because slipped capitalisation lands in FY28 and the order book is larger, but we align capex to the new guidance (₹40,000 cr in FY27-28E, ₹42,000 cr in FY29E). Depreciation and interest on the higher FY27 spend cut FY28E PAT by ~1.6%. The interim dividend of ₹3.00 (₹4.50 a year ago) is a watch-point: we still model FY27E DPS ~₹9.',
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E book ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (2.05x P/B on Sep-28E book: Power Grid's own forward P/B median since Apr-2021 adjusted for the power sector's de-rating) and roll nothing forward. Book moves little, so the target stays ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${up}% vs the 4-Nov-2026 close of ₹${n0(M.price.last)}: HOLD. The stock fell 3% on 3-Nov (₹259.55, from ₹267.70 on 2-Nov) and closed ₹262.05 on 4-Nov. Brokers after the results sit higher (PL ₹321 at 2.5x book).`,
    scen: [['Bear', SC.bear.tp, '1.65x book: capitalisation below ₹25,000 cr a year, thinner TBCB returns, CERC trims 2029-34 returns'], ['Base', V.tp, '2.05x Sep-28E book'], ['Bull', SC.bull.tp, '2.4x book: capitalisation catches up in H2, HVDC awards, 15-15.5% regulated returns kept']],
  },
  risks: [
    'Capitalisation keeps slipping (right-of-way, state adoption of compensation guidelines), delaying tariff on ₹55,000 cr of CWIP.',
    'TBCB returns: management does not disclose IRRs on new wins; aggressive bids would dilute ROE as TBCB becomes 89% of works in hand.',
    'Regulatory step-downs on assets past 12 years (₹354 cr in Q2) and the CERC 2029-34 tariff regulations.',
    'Upside risk: faster H2 capitalisation, HVDC awards and the new storage and data-centre lines could lift growth above our 7.5-9%.',
    'Payout: a lower interim dividend (₹3.00 vs ₹4.50) may signal a lower payout as capex rises toward ₹40,000 cr a year.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 1-Nov-2026 results and press release, the investor presentation, the 3-Nov-2026 earnings call (via published summaries; the transcript was filed later), results-day broker notes, and the 4-Nov closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`POWERGRID Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.pat}; EPS chg ${ne.map((v, i) => r1(pct(v, oe[i]))).join('/')}`);
