// SAIL Q2FY27 results update (dated 28-Oct-2026, the trading day after the 27-Oct-2026 results).
// Writes data/raw/SAIL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/SAIL.json; old estimates are the initiation's (history.json). The 28-Oct close (Rs162.00) is added to the
// weekly price series by tools/authoring/SAIL.patch.js. Usage: node src/model.js SAIL && node tools/authoring/SAIL.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SAIL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SAIL.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'SAIL.json'), 'utf8')); // the 30-Sep initiation build
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`SAIL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 28-Oct-2026). Results were filed after market on 27-Oct-2026; the call was held on
// 28-Oct-2026 (transcript filed with NSE on 31-Oct-2026; quotes below are from results-day/call-day coverage).
const SRC = {
  bt: { t: 'Business Today, 28-Oct-2026 09:16 IST (Q2FY27 results: revenue, EBITDA, PAT, volume, production, debt)', url: 'https://www.businesstoday.in/markets/stocks/story/sail-shares-in-focus-on-rise-in-q2-net-profit-debt-falls-564137-2026-10-28' },
  so: { t: 'SteelOrbis, 28-Oct-2026 (regulatory filing: Q2 and H1 profit, sales 5.16 MT, crude steel 4.85 MT)', url: 'https://www.steelorbis.com/steel-news/latest-news/sails-net-profit-rise-315-in-q2-of-fy-2026-27-1486647.htm' },
  cai: { t: 'CompoundingAI, Q2FY27 results analysis (27-Oct-2026) and earnings-call notes (NSR, coking coal, EBITDA/t, inventory, capex)', url: 'https://compoundingai.in/market-news/sail-q2-fy27-earnings-call' },
  sov: { t: 'Sovrenn concall summary, 28-Oct-2026 19:41 IST (SAIL Q2FY27 earnings call, 28-Oct-2026)', url: 'https://www.sovrenn.com/concall-summary/steel-authority-of-india' },
  call: { t: 'SAIL Q2FY27 earnings call, 28-Oct-2026 (transcript filed with NSE 31-Oct-2026)', url: 'https://nsearchives.nseindia.com/corporate/SAIL_31102026171054_Transcript_seint.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily closes', url: 'https://www.screener.in/company/SAIL/consolidated/' },
};

// GAM's implied Q2 estimate = the initiation's FY27E path spread over Q2-Q4: volume (20.6 - Q1 4.16 MT) / 3 = 5.48 MT;
// revenue per tonne (FY27E Rs1,24,630 cr - Q1 Rs26,246 cr) / 16.44 MT = Rs59,844; EBITDA ~Rs7,800/t for Q2-Q4 (initiation
// _marginWhy); other income, finance cost and depreciation = (FY27E - Q1) / 3; tax 25.5%.
const oA = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8'));
const fzF = FZ.forecast.F;
const est = { vol: (20.6 - 4.16) / 3 };
est.rev = est.vol * (124630 - 26246) / 16.44; est.ebitda = est.vol * 7800 / 10;
est.pbt = est.ebitda + (1150 - 87) / 3 - (2050 - 493) / 3 - (fzF.dep[0] - 1560) / 3;
est.pat = est.pbt * (1 - 0.255); est.eps = est.pat / sh;
const act = { vol: 5.16, rev: 31998, ebitda: 4216, oi: 240, pbt: 2324, pat: 1750, eps: 4.24 };
const q1 = { vol: 4.16, rev: 26246, ebitda: 4153, pbt: 2187, pat: 1644, eps: 3.98 };
const q2fy26 = { vol: 4.91, rev: 26704, ebitda: 2528, pbt: 556, pat: 419, eps: 1.01 };
const pt = o => o.ebitda / o.vol * 10, rt = o => o.rev / o.vol * 10, mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Sales volume (MT)', a: act.vol, e: est.vol, c: null, y: q2fy26.vol, q: q1.vol, f: 'n2' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue per tonne (₹)', a: rt(act), e: rt(est), c: null, y: rt(q2fy26), q: rt(q1), f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA per tonne (₹)', a: pt(act), e: pt(est), c: 8600, y: pt(q2fy26), q: pt(q1), f: 'n0', note: 'Consensus = Rs8,500-8,700/t cited on the call' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'Consolidated; EBITDA on Screener basis (operating profit before other income; the company reports standalone EBITDA of ₹4,561 cr including other income). GAM est. = the initiation path for Q2-Q4: 5.48 MT a quarter, ₹59,844/t of revenue, ~₹7,800/t EBITDA. Consensus EBITDA/t = ₹8,500-8,700 cited on the call. Standalone PAT ₹1,774 cr.',
  src: [SRC.bt, SRC.so, SRC.scr, SRC.cai],
};
module.exports = { SRC, est, act, q1, q2fy26, pt, rt, mg, results, M, F, V, SC, sh, init, prev, r1, n0, A, DATE, RD, oA };
if (require.main === module) require('./SAIL.update-Q2FY27.part2.js');
