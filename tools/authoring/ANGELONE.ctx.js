// ANGELONE (Angel One) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27).
//
// ===== BROKING AND WEALTH PEER SET (set by ANGELONE, 21-Dec-2026; 360ONE, MOTILALOFS, NUVAMA, ANANDRATHI, CHOICEIN, GROWW read this) =====
// Candidates (GUIDES 21-Dec second batch): ANGELONE, MOTILALOFS, NUVAMA, 360ONE, ANANDRATHI, CHOICEIN, GROWW, IIFLCAPS, 5PAISA.
// Measure: trailing P/E on the 30-Sep-2026 close (asof-peers.js) vs each name's own median of Screener's P/E series from
// 30-Sep-2021 (or from listing if later: the KFINTECH-in-MCX precedent). Distortion test = the house (pharma) rule: a loss point or
// a P/E above 100x inside the window, plus the trough / one-off tests used before (TVSSRICHAK, TECHM, BIOCON).
// BASE SET (four names): NUVAMA, 360ONE, ANANDRATHI, IIFLCAPS. Each report excludes itself.
//   - NUVAMA: listed 26-Sep-2023 (demerged from Edelweiss); median from its first Screener point (29-Sep-2023). In.
//   - 360ONE: in.   - ANANDRATHI: listed 14-Dec-2021; median from its first point (17-Dec-2021). In.
//   - IIFLCAPS (IIFL Capital Services, ex-IIFL Securities): a retail + institutional broker with an MTF book, the closest listed
//     business to Angel One after 5paisa; Screener data on disk (fetched 21-Dec-2026); no loss point, P/E max 22x. In.
// EXCLUDED (say so in each report; each can be a sensitivity row):
//   - CHOICEIN: distorted, P/E above 100x (Screener's series reached 104.5x inside the window; 142x trailing at 30-Sep-2026).
//   - GROWW: listed 12-Nov-2025, no five-year history (recently-listed rule; its own report uses the same-window move).
//   - 5PAISA: trough-distorted. FY26 EPS Rs9.42 is under half of FY25's Rs21.87, so its 30-Sep trailing P/E (32x) is inflated by
//     depressed earnings (the move, +22%, says nothing about how the market prices brokers). Tiny (~Rs950 cr market value).
//   - MOTILALOFS: distorted reported EPS. Its own-capital treasury book (~Rs9,400 cr, marked to market through P&L) swings reported
//     profit (EPS Rs21.97 FY22, 15.74 FY23, 40.96 FY24, 41.74 FY25, 31.06 FY26); Screener's P/E is on reported EPS, so its median and
//     move (+142%) mix market moves with MTM gains. The street values MOFSL on core / SOTP. 'With MOTILALOFS' = sensitivity row.
// RESULT at the 30-Sep-2026 close (five-year, base four): NUVAMA +1.8%, 360ONE -3.5%, ANANDRATHI +33.3%, IIFLCAPS +79.4%;
//   median +17.6% (a RE-rating; it works in both directions, as for pharma). Recomputed live in ANGELONE.ctx2.js.
//   Same-window moves for short own windows (same four): since 1-Apr-2023 +8.3%; since 1-Apr-2024 +7.5%; last 12 months (from
//   1-Oct-2025) +5.3%. Sub-sets for sensitivity rows: wealth only (NUVAMA, 360ONE, ANANDRATHI) +1.8%; with MOTILALOFS (five) +33.3%;
//   brokers only (IIFLCAPS, 5PAISA) +50.6%. ANGELONE itself: +16.8% (24.3x vs 20.8x).
// Why this set and not the capital-market set (CDSL, CAMS, KFINTECH, about -18%) or the AMC-widened set (+7% to +18%): brokers and
//   wealth managers are what Angel One's brokers compare it with (MOSL, Kotak and Citi sector notes cover Angel One with Groww,
//   360 ONE, Nuvama and the AMCs); exchanges/depositories/registrars are its suppliers, not its peers. The capital-market set and the
//   AMC-widened set are sensitivity rows in the ANGELONE report.
// =====================================================================================================================================
module.exports = require('./ANGELONE.ctx1');
