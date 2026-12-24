// CAMS (Computer Age Management Services) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27).
//
// PEER SET (written first, 21-Dec-2026; KFINTECH reads this and should match it, excluding itself)
// Starting point: the capital-market set at the top of 544467.ctx.js (CDSL, BSE, MCX, CAMS, KFINTECH), as the lead's guide asks.
// CAMS is valued on P/E against five-year medians (own window from 1-Apr-2021, listed Oct-2020), so each peer needs five years
// of trailing P/E history (from 30-Sep-2021) and must pass the settled distortion test (PLAYBOOK 7c pharma rule, also applied in
// HDFCAMC.ctx2.js: no loss points and no P/E above 100x inside the window). Screener.json at the 30-Sep-2026 close:
//   CDSL      max 76.2x, no bad points, five-year median 55.9x, move +0.4%   -> usable
//   BSE       P/E above 100x in four weeks (104.5x 26-Apr-2024 ... 106.2x 8-Nov-2024)  -> distorted on the rule (move -25.4%)
//   MCX       P/E above 100x in 14 weeks (102.1x 3-Nov-2023 ... 191.9x 18-Oct-2024; the FY24 trough after the software-vendor
//             change)  -> distorted on the rule (move +0.7%)
//   KFINTECH  listed 29-Dec-2022: no five-year median (recent-listing rule)  -> not a base peer (move since listing -17.8%)
// One usable name is a thin set, so the thin-peer rule applies: widen to the next-closest group the market and brokers use. For a
// mutual-fund registrar that is its clients, the listed AMCs (the set at the top of HDFCAMC.ctx.js: NAM-INDIA, UTIAMC, ABSLAMC;
// brokers cover CAMS inside the same capital-markets / AMC teams, and CAMS's asset-based fee is a slice of the same AUM). HDFCAMC
// itself is left out of the base: its Screener P/E series is blank from Oct-2021 to Apr-2023, so it has no five-year median
// (NESTLEIND precedent); it is shown as a sensitivity. BASE = CDSL, NAM-INDIA, UTIAMC, ABSLAMC (full widened set, no hand-picking).
// REDINGTON test (does the borrowed set's move reflect another industry's news?): partly. The AMCs re-rated on AUM growth and
// flows, which reach CAMS through its asset-based fee; they did not suffer CAMS's own FY25-26 price resets with large AMCs or
// the 2026 KRA price cut. So the base is shown with the stock-specific de-rating flag (HAVELLS / HDFCAMC pattern).
// SENSITIVITIES: the lead's capital-market set as written (CDSL, BSE, MCX, KFINTECH, no distortion test); CDSL + KFINTECH
// (the two clean capital-market names); registrar alone (KFINTECH since listing); AMCs alone; AMCs + HDFCAMC; no sector move;
// CAMS's own move; post-break windows (since Apr-2023, last 12 months) with the same-window move.
module.exports = require('./CAMS.ctx1');
