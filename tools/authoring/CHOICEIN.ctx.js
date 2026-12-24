// CHOICEIN (Choice International) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27).
//
// PEER SET: the broking and wealth set written by ANGELONE (top of tools/authoring/ANGELONE.ctx.js, 21-Dec-2026), with ANGELONE
// added as NUVAMA and later reports do: ANGELONE, NUVAMA, 360ONE, ANANDRATHI, IIFLCAPS (five usable names; Choice excludes itself).
// Excluded as in ANGELONE.ctx.js: MOTILALOFS (reported EPS swings with MTM treasury gains; sensitivity row), 5PAISA (trough-
// distorted), GROWW (listed Nov-2025). Measure: trailing P/E on the 30-Sep-2026 close (asof-peers.js) vs each name's median of
// Screener's P/E series from 30-Sep-2021 (from listing for NUVAMA, ANANDRATHI). Choice's brokers: none (no institutional coverage),
// so the set follows the closest settled set. The capital-market set (CDSL, CAMS, KFINTECH; about -18%) is a sensitivity row: its
// members are market infrastructure, Choice's suppliers, not its competitors.
//
// OWN HISTORY: WHICH RULE APPLIES (the lead asked; ANGELONE excluded CHOICEIN as a PEER for a P/E above 100x)
//  - Distortion test (a loss point or a P/E above 100x): a PEER-exclusion test. Screener's trailing P/E for Choice was above 100x
//    for four weeks (26-Dec-2025 to 16-Jan-2026, peak 104.5x), so Choice stays out of other reports' sets. It does not decide
//    Choice's own window. (The 142x the peer tool shows at 30-Sep-2026 is a share-basis mismatch: price on the old count, EPS on a
//    later one; ~71-73x on a consistent basis.)
//  - Trough rule (forward EPS a loss or below half the best of the previous three years): no year qualifies; EPS rose every year
//    FY21-FY26 (Rs1.22 to Rs9.76 on the 30-Sep share count).
//  - Turnaround rule (24-Nov; loss or near-zero EPS before a structural break): not met. FY21 profit was Rs17 cr, positive and
//    normal for the company's size then (HBLENGINE / KIRLOSBROS precedent: low-but-normal EPS is not a turnaround).
//  - Regime break (1-Dec rule: re-ratings): MET. The one-year-forward P/E rose from a median of ~10x in FY22 to ~69x in FY26, a
//    continuous re-rating as the company grew and was discovered (NSE listing in 2022, FII entry, 25,000 shareholders from ~2,000).
//    We publish on the rule as written (median since 1-Apr-2021 x the set's five-year move) and show post-break windows (since
//    1-Apr-2024, since 1-Apr-2025, last 12 months), each with the set's same-window move, as flagged sensitivity rows.
// SHARE BASIS: every per-share figure is on the ~22.3 cr shares in issue on 30-Sep-2026 (CHOICEIN.patch.js); the own forward
// series is therefore built here from patchRaw() output, not from valuation-blend.js forwardMedian (which reads the raw file).
module.exports = require('./CHOICEIN.ctx1');
