// Star Health and Allied Insurance (STARHEALTH) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27).
//
// ===================================== NON-LIFE INSURER SET (written by STARHEALTH, 21-Dec-2026) =====================================
// NIACL and GICRE read this note before fixing their sets and stay consistent (say where and why they differ).
// MEMBERS (listed Indian general / health insurers and reinsurer): ICICIGI, STARHEALTH, NIACL, GICRE, GODIGIT, NIVABUPA.
//   Each report excludes itself. Bajaj General, Tata AIG, HDFC Ergo, SBI General etc. are unlisted.
// USABLE TEST (pharma/power rule, PLAYBOOK 7c): a multiple history over the report's WHOLE window, no loss years and no P/E above 100x
//   inside it. Moves are each peer's trailing multiple on the 30-Sep-2026 close (asof-peers.js) vs its own median of Screener's
//   weekly series over the SAME window as the report's own median (HYUNDAI / BAJAJHFL / NUVAMA precedent).
// P/E (STARHEALTH's primary; street P/E):
//   ICICIGI: usable. GICRE: usable (FY20 loss is before every window used here; P/E 3.8-17.9x).
//   NIACL: EXCLUDED on P/E: trailing P/E 100-158x from 11-Nov-2022 to 10-Feb-2023 (FY22 trough EPS Rs1.18 vs Rs9.95 in FY21).
//     NIACL is usable on P/B (book does not collapse).
//   GODIGIT (listed 23-May-2024; P/E above 100x into 2025) and NIVABUPA (listed 14-Nov-2024): no history over a 2021/2022 window:
//     sensitivity rows only.
//   STARHEALTH as a peer (for NIACL/GICRE): listed 10-Dec-2021; Screener's P/E series only from Feb-2023 (TTM loss before): no
//     five-year history, sensitivity only.
//   THIN-PEER RULE: STARHEALTH's base has two usable non-life names (ICICIGI, GICRE), so the set is widened to the next group the
//     market and brokers' insurance coverage use, the listed life insurers, with the same test over the same window:
//     SBILIFE usable; HDFCLIFE excluded (P/E 102-105x Jun/Jul-2023), ICICILIFE excluded (P/E above 100x to Jan-2025), LICI excluded
//     (listed 17-May-2022; Screener's P/E series only from Feb-2023, short of the window). MFSL is a holdco (not a peer).
//   STARHEALTH base = ICICIGI, GICRE, SBILIFE. Window 1-Jul-2022 to 30-Sep-2026 (recently-listed rule: listed 10-Dec-2021, own window
//     from the first quarter-start six months after listing, KFINTECH/NUVAMA precedent). Moves: ICICIGI -11.3%, GICRE -8.3%,
//     SBILIFE -12.4%; median -11.3% (computed below, not typed). Sensitivity rows: non-life only (ICICIGI, GICRE) -9.8%; with LICI;
//     five-year window; last 12 months.
// P/B (NIACL / GICRE if their street uses P/B): compute on exact book (Screener's P/B chart is rounded to 0.1x; NTPC.mult.js method).
//   Five-year window: ICICIGI, GICRE, NIACL usable (each excluding itself); STARHEALTH, GODIGIT, NIVABUPA too recent (sensitivity).
//   If fewer than three remain, widen with the life insurers on P/B (HDFCLIFE, SBILIFE, ICICILIFE; LICI sensitivity) as above.
// Fair-value change account / unrealised gains on equity: follow each company's street (NIACL/GICRE brokers add them to book).
// =====================================================================================================================================
module.exports = require('./STARHEALTH.ctx1');
