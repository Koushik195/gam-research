// HDFCLIFE Q2FY27 results update (dated 16-Oct-2026, the trading day after the 15-Oct-2026 board meeting and earnings call).
// Writes data/raw/HDFCLIFE/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/HDFCLIFE.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js HDFCLIFE && node tools/authoring/HDFCLIFE.update-Q2FY27.js && node src/model.js HDFCLIFE
// Do NOT run tools/authoring/HDFCLIFE.js after this: it has no as-of guard and would rewrite the 30-Sep initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HDFCLIFE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HDFCLIFE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-16';
if (M.meta.asOf !== DATE) throw new Error(`HDFCLIFE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the 16-Oct-2026 close). The call was held on 15-Oct-2026; its transcript was filed on 23-Oct-2026,
// so quotes are cited to the call itself (as in the TCS pilot).
const SRC = {
  pr: { t: 'HDFC Life press release and investor presentation, H1FY27 (filed with NSE/BSE 15-Oct-2026, 15:51 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=a3a6a775-a498-4178-b473-41e02c94abd6.pdf' },
  call: { t: 'HDFC Life H1FY27 earnings call, 15-Oct-2026 (transcript later filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=fbb714aa-88f5-485f-97f1-b507b2635a2a.pdf' },
  q1: { t: 'HDFC Life Q1FY27 investor presentation, 15-Jul-2026 (Q1 APE, VNB, EV used to derive Q2 = H1 less Q1)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=64071e47-2586-407e-ad0e-492d09033610.pdf' },
  pl: { t: 'PL Capital, HDFC Life Q2FY27 result update, 16-Oct-2026 (BUY, TP ₹765 at 1.7x FY29E P/EV; Q2 VNB margin 24.5%)', url: 'https://www.plindia.com/pl-research/hdfc-life-insurance-company-hdfclife-in-q2fy27-result-update-margin-expansion-amid-a-measured-growth-outlook-buy/' },
  scr: { t: 'Screener.in quarterly results (consolidated) and closing prices', url: 'https://www.screener.in/company/HDFCLIFE/consolidated/' },
};

// Q2 = H1FY27 (press release) less Q1FY27 (Q1 deck); Q2FY26 = H1FY26 less Q1FY26, with Q1FY26 backed out of the Q1FY27 growth
// rates (total APE ₹3,515 cr / 1.09, individual ₹2,969 cr / 1.07, VNB ₹879 cr / 1.09), so YoY is approximate. The company states
// Q2 APE +13% and Q2 VNB +14.8%; our derived figures give +12.9% and +14.4%. Revenue, operating profit and PAT: Screener (consolidated).
const act = { ape: 8245 - 3515, ind: 7080 - 2969, vnb: 2037 - 879, rev: 24437, op: 332, pat: 522, ev: 66461, solv: 180 };
const q1 = { ape: 3515, ind: 2969, vnb: 879, rev: 33759, op: 506, pat: 611, ev: 65860, solv: 185 };
const y = { ape: 7413 - 3515 / 1.09, ind: 6471 - 2969 / 1.07, vnb: 1818 - 879 / 1.09, rev: 20651, op: 315, pat: 448, ev: 59540, solv: 175 };
// GAM Q2 estimate = the path stated at initiation (assumptions _why notes, HDFCLIFE.ctx.js): APE +12% YoY (the revenue growth we
// used, near PL's 12-14% APE view) at Q1's 25.0% VNB margin (guidance: margins range-bound); revenue +12% YoY at a 1.75% operating
// margin; PAT = FY27E PAT (₹2,094 cr) x Q2FY26's share of FY26 PAT (448 / 1,911); EV = Jun-26 EV grown 14% a year for a quarter.
const est = { ape: y.ape * 1.12, rev: y.rev * 1.12, pat: init.estimates.pat[0] * 448 / 1911, ev: 65860 * Math.pow(1.14, 0.25) };
est.vnb = est.ape * 0.25; est.op = est.rev * 0.0175;
const mg = o => o.vnb / o.ape * 100, om = o => o.op / o.rev * 100, eps = o => o.pat / sh;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'APE, total (₹ cr)', a: act.ape, e: est.ape, c: null, y: y.ape, q: q1.ape, f: 'n0' },
    { k: '  Individual APE (₹ cr)', a: act.ind, e: null, c: null, y: y.ind, q: q1.ind, f: 'n0' },
    { k: 'VNB (₹ cr)', a: act.vnb, e: est.vnb, c: null, y: y.vnb, q: q1.vnb, f: 'n0' },
    { k: 'VNB margin (%)', a: mg(act), e: mg(est), c: null, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'Operating margin (%)', a: om(act), e: om(est), c: null, y: om(y), q: om(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: eps(act), e: eps(est), c: null, y: eps(y), q: eps(q1), f: 'n2' },
    { k: 'Embedded value (₹ cr)', a: act.ev, e: est.ev, c: null, y: y.ev, q: q1.ev, f: 'n0' },
    { k: 'Solvency ratio (%)', a: act.solv, e: null, c: null, y: y.solv, q: q1.solv, f: 'pct', bp: true },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: APE +12% YoY at Q1\'s 25.0% VNB margin; revenue +12% YoY at a 1.75% operating margin; PAT = FY27E PAT times Q2FY26\'s share of FY26 PAT; EV = Jun-26 EV plus a quarter of 14% a year. Q2 = H1 less Q1 (HDFC Life publishes APE, VNB and EV for the half); Q2FY26 the same way, so YoY is approximate (company: Q2 APE +13%, VNB +14.8%). Revenue, operating profit and PAT are consolidated (Screener); standalone H1 PAT ₹1,119 cr, +13%. Q2FY26 EV and solvency are Sep-25 figures. No pre-results consensus poll was found by the update date.',
  src: [SRC.pr, SRC.q1, SRC.scr, SRC.pl],
};

// Operating metrics. The page's two small tables are labelled for IT services ("vertical", "geography", "CC"); here they carry
// Q2 growth by line, QoQ and YoY (left), and H1FY27 YoY growth by channel and product (right, first column blank).
const ops = {
  verticals: [
    ['Total APE (Q2)', pc(act.ape, q1.ape), pc(act.ape, y.ape)],
    ['Individual APE (Q2)', pc(act.ind, q1.ind), pc(act.ind, y.ind)],
    ['VNB (Q2)', pc(act.vnb, q1.vnb), pc(act.vnb, y.vnb)],
    ['Revenue (Q2)', pc(act.rev, q1.rev), pc(act.rev, y.rev)],
    ['PAT (Q2)', pc(act.pat, q1.pat), pc(act.pat, y.pat)],
    ['Embedded value (Sep-26)', pc(act.ev, q1.ev), pc(act.ev, y.ev)],
  ],
  geos: [
    ['Agency APE (H1)', null, 13],
    ['Bancassurance APE (H1)', null, 7],
    ['Non-bank alliances APE (H1)', null, 13],
    ['Direct APE (H1)', null, 13],
    ['Group APE (H1)', null, 24],
    ['Retail protection APE (H1)', null, 33],
    ['Renewal premium (H1)', null, 14],
  ],
  kpis: [
    ['VNB margin, H1 (%)', '24.7', '25.0 (Q1)', 'Q2 alone ~24.5%; H1FY26 24.5%. GST hit (40 bp) now fully absorbed'],
    ['Embedded value (₹ cr)', n0(act.ev), n0(q1.ev) + ' (Jun-26)', '+0.9% QoQ, +11.6% YoY; negative investment variance (equities, yields, spreads)'],
    ['Rolling 12-month operating RoEV (%)', '14.9', '14.7', 'FY26 15.0%; FY23 19.7%'],
    ['Individual WRP market share (%)', '16.2 private / 11.5 overall', '16.1 private', 'Q2 individual WRP +11% vs private industry +10%'],
    ['HDFC Bank individual APE growth, Q2 (%)', '12', '~0 (Q1)', 'Counter share sustained; other banks +13%'],
    ['Product mix, individual APE (UL / non-par / annuity / protection / par, %)', '45 / 22 / 12 / 8 / 13', 'H1FY26: 42 / 18 / 4 / 7 / 29', 'Annuity 3x on variable annuities; par down'],
    ['13th / 61st-month persistency, H1 (%)', '83 / 66', '84 / 65 (Q1)', 'H1FY26 86 / 62; ULIP renewals and one non-par cohort weaker'],
    ['Solvency ratio (%)', '180', '185', '₹500 cr sub-debt approved for Q3 (~4 pts)'],
    ['Total expense ratio, H1 (%)', '22.3', 'H1FY26 21.6', 'Including commission'],
    ['AUM (₹ cr)', '4,09,673', '4,00,870', '+14% YoY; HDFC Pension AUM ₹1.8 lakh cr, +28%'],
  ],
  src: [SRC.pr, SRC.call, SRC.q1],
};

const quotes = [
  ['Vibha Padalkar, MD & CEO', 'In Q2, individual weighted received premium grew 11%, ahead of the private industry at 10% ... We expect to sustain this momentum and grow in line with the industry in FY27.', 'call'],
  ['Vineet Arora, ED & Chief Business Officer (on HDFC Bank)', 'Looking at where we are, we do believe that we should continue to see reasonable growth in the HDFC Bank channel.', 'call'],
  ['Niraj Shah, ED & CFO (on margins)', 'We have managed to expand margins even after absorbing the entire impact of GST ... most of it will be ploughed back into business.', 'call'],
  ['Niraj Shah, ED & CFO', 'We will continue with the objective of delivering VNB growth in line with APE or slightly ahead of it.', 'call'],
  ['Eshwari Murugan, Appointed Actuary (on the EV walk)', 'The equity performance has been lower than expected ... the yield curve has risen by around 25 basis points-30 basis points ... and the credit spreads have widened ... these three put together has given a negative investment variance on the EV.', 'call'],
  ['Vibha Padalkar, MD & CEO (on IRDAI\'s distribution paper)', 'Yes, like with any material change, there will be disruption, but I remain extremely optimistic once that disruption is digested by all market participants.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'Operating profit (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'Operating margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', [12, 13, 13], AS.segments[0].growth],
    ['Effective tax rate (%)', [6, 6, 6], AS.taxRate],
    ['Other income (₹ cr)', [500, 550, 600], AS.otherIncome],
  ],
};

const evJun27 = act.ev * Math.pow(1 + AS.evGrowth / 100, 0.75), evPs = act.ev / sh, pevNow = M.price.last / evPs;
const MULT = 2.05;
const out = {
  symbol: 'HDFCLIFE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-15', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Growth is back at HDFC Bank; markets dent EV. Target trimmed to ₹${n0(V.tp)}, BUY retained`,
  verdict: `In line on value, a miss on EV. Q2 APE and VNB were within 1-2% of our path and PAT beat by ${Math.round((act.pat / est.pat - 1) * 100)}%, but embedded value grew only 0.9% in the quarter on market moves. We rebase on the Sep-26 EV and trim the target ${Math.abs(r1((V.tp / prev.tp - 1) * 100))}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Growth returned where it mattered: Q2 APE ₹${n0(act.ape)} cr, +${pc(act.ape, y.ape)}% YoY (H1 +11%), against +9% in Q1; individual WRP +11% beat the private industry (+10%). HDFC Bank individual APE grew 12% after a flat Q1, and agency +13% in H1.`,
    `VNB ₹${n0(act.vnb)} cr (+${pc(act.vnb, y.vnb)}% YoY on our derivation; company +14.8%) at a ~${r1(mg(act))}% margin, ${Math.abs(Math.round((mg(act) - mg(est)) * 100))} bp below our Q1-level 25.0% but above Q2FY26: the GST hit is fully absorbed and annuity (now 12% of individual APE) and protection (+33%) offset par's fall.`,
    `Embedded value ₹${n0(act.ev)} cr at Sep-26: +0.9% QoQ, +11.6% YoY, ${r1((1 - act.ev / est.ev) * 100)}% below our path. Operating RoEV held at 14.9%; weak equities, higher short-end yields and wider spreads took the rest. Persistency (13th month 83%) and solvency (180%) both slipped.`,
    `What changed: the EV base, not the thesis. Rolling the reported Sep-26 EV at 14% a year gives Jun-27E EV ₹${n0(evJun27)} cr (was ₹75,080 cr). The 2.05x multiple is unchanged; FY27E revenue +1.8% and PAT +${r1((ne[0] / oe[0] - 1) * 100)}% on H1 run-rates.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that HDFC Life is a good insurer priced for permanent damage (1.72x EV against a 3.14x median since 2021), and that growth, not margins, was the problem to fix. Q2 is the first evidence of the fix: APE growth went from +9% to +13%, HDFC Bank went from flat to +12%, and market share rose. Management now expects to grow "in line with the industry" in FY27, a step down from the "in line with or faster" of July, which we read as realistic rather than negative.',
    `What changed: (1) the EV base. We now start from the Sep-26 EV of ₹${n0(act.ev)} cr (₹${n0(evPs)} a share) and roll it at 14% a year for nine months to Jun-27E: ₹${n0(evJun27)} cr, 2.3% below the initiation's ₹75,080 cr, because non-operating items took about ₹1,780 cr off EV in Q2: operating EV profit was ₹2,380 cr (H1 ₹4,510 cr less Q1 ₹2,130 cr), ahead of the ₹2,190 cr gain in our path, but EV rose only ₹601 cr after the investment variance and the dividend paid. (2) FY27E revenue growth rises to 14% (H1 consolidated revenue +16%), other income by ₹100 cr a year (H1 ₹418 cr) and the tax rate to 9% (10% in both quarters); FY27E PAT rises ${r1((ne[0] / oe[0] - 1) * 100)}%. Profit does not drive the target; EV does.`,
    'What did not change: the method (P/EV on the EV the market will know at the 12-month horizon), the 14% EV growth (rolling operating RoEV 14.9% less ~0.7% of dividends), and the 2.05x multiple, derived at initiation from HDFC Life\'s own P/EV history and SBI Life and ICICI Pru Life\'s de-rating. Sixteen days on, nothing in the quarter moves that evidence. IRDAI\'s distribution paper is the swing factor: management sees banca and brokers hit harder than agency, and expense ratios falling mechanically toward 15% if commissions halve.',
  ],
  valuation: {
    rows: [
      ['Sep-26 embedded value', `₹${n0(act.ev)} cr; ₹${n0(evPs)} a share`, Math.round(evPs)],
      ['Jun-27E embedded value', `+${AS.evGrowth}% a year for 0.75 year: ₹${n0(evJun27)} cr`, Math.round(evJun27 / sh)],
      ['Target (P/EV, primary)', `${MULT}x Jun-27E EV; ${r1(sh)} cr shares`, V.tp],
    ],
    text: `Method and multiple unchanged (2.05x P/EV on Jun-27E embedded value); only the EV base moves. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 16-Oct-2026 close of ₹${n0(M.price.last)}, where the stock trades at ${pevNow.toFixed(2)}x Sep-26 EV. The stock closed at ₹556.65 on 9-Oct before the results (Screener). The only post-results broker note found by the update date, PL Capital (16-Oct), is BUY ₹765 at 1.7x FY29E P/EV.`,
    scen: [['Bear', SC.bear.tp, '1.70x (the initiation-date P/EV holds); EV +11% a year as distribution-pay rules, persistency or a higher tax rate cut VNB'], ['Base', V.tp, `${MULT}x Jun-27E EV (+${AS.evGrowth}% a year from Sep-26)`], ['Bull', SC.bull.tp, '2.60x (half the sector de-rating reverses); EV +16% a year as HDFC Bank volumes return']],
  },
  risks: [
    'IRDAI distribution and expense-of-management reforms: lower commissions could slow bank and broker selling (58% and 15% of individual APE) during the transition.',
    'Markets: equity and yield moves swing EV (Q2 investment variance negative); ULIP renewals and persistency weaken in volatile markets.',
    'HDFC Bank: the recovery is two quarters old; a new bank CEO and the RBI\'s third-party distribution rules (from 1-Jan-2027) could change counter share.',
    'Capital: solvency fell to 180% from 185%; the ₹500 cr sub-debt buys about a year before risk-based capital arrives.',
    'Tax: a 25% rate on life insurers would take 4.7% off EV (company sensitivity).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Oct-2026: the H1FY27 results, press release and investor presentation (15-Oct-2026), the 15-Oct-2026 earnings call, the PL Capital note of 16-Oct-2026, the Q1FY27 presentation, and the 16-Oct closing price (Screener.in). No pre-results consensus was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`HDFCLIFE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est APE ${Math.round(est.ape)} vs ${act.ape}, VNB ${Math.round(est.vnb)} vs ${act.vnb}, PAT ${Math.round(est.pat)} vs ${act.pat}, EV ${Math.round(est.ev)} vs ${act.ev}, rev ${Math.round(est.rev)} vs ${act.rev}`);
