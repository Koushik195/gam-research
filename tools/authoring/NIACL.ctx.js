// The New India Assurance Company (NIACL) initiation: shared context for the report parts. As of 30-Sep-2026 (Q1FY27 basis).
// ================================================ METHOD NOTE (NIACL, 21-Dec-2026) ================================================
// Basis: standalone, Indian GAAP (the company reports, guides and is quoted on standalone). NIACL.patch.js swaps in Screener's
//   standalone tables and restates reserves to exclude the shareholders' fair value change account (FVCA), so book value = the
//   company's net worth. Screener's default (consolidated) screener.json is left as fetched for anyone reading it as a peer.
// Street: thin. LSEG counted three brokers on 8-Sep-2026 (two hold, median target Rs165.5); J.P. Morgan cut to neutral, Rs175, on
//   13-May-2026. No dated note disclosing a method was found. Market convention (exchange/LSEG data) is P/B on reported book; P/E is
//   unusable as a primary (FY22 EPS Rs1, Q1FY27 a loss; trailing P/E 100-158x in 2022-23). PRIMARY = P/B on Sep-28E book
//   (roll FY28E/FY29E 0.5), reported book (excluding FVCA). With unrealised gains (adjusted book) = sensitivity row.
// House multiple (NIACL.mult.js): own one-year-forward P/B median since 1-Apr-2021 on exact book, 1.137x (57 house points; no
//   trough test for book) x the P/B move of the insurance set over the same window, -25.8% = 0.844 -> 0.85x. Bull/bear = own
//   75th/25th percentile x the same move: 1.00x / 0.70x.
// Peer set: STARHEALTH's non-life note (top of STARHEALTH.ctx.js). Usable on P/B over the window: ICICIGI, GICRE (STARHEALTH,
//   GODIGIT, NIVABUPA too recent). Thin-peer rule -> widened to the listed life insurers on P/B (HDFCLIFE, SBILIFE, ICICILIFE), as
//   that note prescribes. Difference from the note: it says NIACL/GICRE brokers add unrealised gains to book; we found no dated
//   source for that, so it is our sensitivity row, not the base (it gives Rs125 against Rs130: the choice does not change the rating).
// Trough rule: applies to the P/E cross-check (FY27E points excluded; own median 22.9x x non-life P/E move -20.0% = 18.5x).
// Government OFS: 85.44% government; MPS overhang discussed; no OFS announced by 30-Sep-2026. NSE stake (1.42%, part in the NSE IPO
//   OFS): carried at cost, not in book; shown as a sensitivity (not in the base: IPO not priced by the as-of date).
// Cross-checks (not weighted): residual income (sustainable ROE 7% vs Ke 11.9%); P/E on Sep-28E EPS. No DCF (insurer).
// ====================================================================================================================================
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { peersAsOf } = require('./asof-peers');
const MU = require('./NIACL.mult');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'NIACL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AS = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NIACL.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, A = M.annual, Q = M.quarterly;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−'), n1 = v => (Math.round(v * 10) / 10).toFixed(1).replace('-', '−'), n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${n1(v)}%`, chg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const price = M.price.last, sh = C.shares.crore, mcap = price * sh;
const K = C.annualKpis, K6 = K.at(-1), K5 = K[1], Q1 = C.q1fy27, BH = C.bookHistory.rows;
const nwJun26 = BH.at(-1).netWorth, fvJun26 = BH.at(-1).fvcaTotal, bvJun26 = nwJun26 / sh;
const adjJun26 = (nwJun26 + fvJun26 * (1 - MU.TAX)) / sh;
const B = V.blend, PB = B.methods.find(m => m.key === 'pb'), RI = B.methods.find(m => m.key === 'ri'), PEX = B.methods.find(m => m.key === 'pe');
const bookT = PB.metric, mult = PB.mult;
const up = v => (v / price - 1) * 100;
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const S5 = MU.SENS;
// NSE stake (press figures, 9-Sep-2026): 1.05 cr shares = 29.83% of the holding; holding = 1.42% of NSE; valuation Rs5.2-5.3 lakh cr.
const NS = C.nseStake, nseHoldingCr = NS.sharesOffered / 1e7 / (NS.pctOfHolding / 100);
const nseVal = NS.nseValuationLakhCr.map(v => v * 1e5 * NS.pctOfNse / 100), nsePs = nseVal.map(v => v / sh);
const nseAfterTax = nsePs.map(v => v * (1 - 0.125));
// Peers on 30-Sep-2026: price, market value, trailing P/E (asof-peers), trailing P/B on exact book (NIACL.mult.js), ROE.
const PR = Object.fromEntries(peersAsOf(D.peers.tableSet, ASOF).map(p => [p.symbol, p]));
const pbNow = Object.fromEntries([...MU.PB.rows, ...MU.PBLICI.rows].map(r => [r.s, r]));
const pbExtra = s => { if (pbNow[s]) return pbNow[s]; const X = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')); const bv = (X.charts.pb['Book value'] || []).filter(([d, v]) => v > 0 && d <= ASOF); return { cur: PR[s].price / bv.at(-1)[1] }; };
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], mlab = d => `${MON[+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;
const ST = D.street, stMed = ST.median;
const NM = { ICICIGI: 'ICICI Lombard', GICRE: 'GIC Re', STARHEALTH: 'Star Health', GODIGIT: 'Go Digit', NIVABUPA: 'Niva Bupa', HDFCLIFE: 'HDFC Life', SBILIFE: 'SBI Life', ICICILIFE: 'ICICI Pru Life', LICI: 'LIC' };
const SRC = { q1: 'New India Q1FY27 investor presentation (24-Jul-2026)', fy26: 'New India FY26 investor presentation (11-May-2026)', call: 'Q4FY26 earnings call, 14-May-2026 (transcript filed 19-May-2026)', ar: 'Annual report 2025-26 (AGM 27-Jul-2026)' };
module.exports = { fs, path, RD, C, D, SG, AS, M, F, V, SC, A, Q, ASOF, ASOF_TXT, n0, n1, n2, pc, chg, price, sh, mcap, K, K6, K5, Q1, BH, nwJun26, fvJun26, bvJun26, adjJun26,
  B, PB, RI, PEX, bookT, mult, up, rating, buyBelow, sellAbove, ruleText, ratingFor, S5, MU, NS, nseHoldingCr, nseVal, nsePs, nseAfterTax, PR, pbNow, pbExtra, mlab, ST, stMed, NM, SRC };
if (require.main === module) {
  console.log('tp', V.tp, n1(V.upside), rating, 'bookT', n1(bookT), 'mult', mult, 'bull', SC.bull.tp, 'bear', SC.bear.tp, 'buyBelow', buyBelow, 'sellAbove', sellAbove);
  console.log('bvJun26', n1(bvJun26), 'adjJun26', n1(adjJun26), 'P/B', n2(price / bvJun26), 'P/adj', n2(price / adjJun26), 'nse', nseHoldingCr.toFixed(2), nseVal.map(n0), nsePs.map(n1), 'RI', n0(RI.value), 'PE', n0(PEX.value));
  console.log(D.peers.tableSet.map(s => `${s} pe ${PR[s].pe} pb ${n2(pbExtra(s).cur)} roe ${PR[s].roe} mcap ${PR[s].mcapCr}`).join(' | '));
}
