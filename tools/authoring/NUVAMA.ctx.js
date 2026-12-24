// Nuvama Wealth Management initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27).
//
// PEER SET: the broking and wealth set written by ANGELONE (top of tools/authoring/ANGELONE.ctx.js, 21-Dec-2026): ANGELONE, NUVAMA,
// 360ONE, ANANDRATHI, IIFLCAPS, each report excluding itself, with ANGELONE added. Nuvama's base is therefore ANGELONE, 360ONE,
// ANANDRATHI and IIFLCAPS (four usable names). Excluded, as in ANGELONE.ctx.js: CHOICEIN (P/E above 100x), GROWW (listed Nov-2025),
// 5PAISA (trough-distorted), MOTILALOFS (reported EPS swings with mark-to-market gains; shown as a sensitivity row).
// WINDOW (recently-listed rule): Nuvama listed on 26-Sep-2023 after the demerger from Edelweiss, so it has no five-year history. Its
// own one-year-forward P/E window starts on 1-Apr-2024, six months after listing (KFINTECH / IGIL precedent, so the listing-weeks
// price discovery is left out), and is paired with the set's move over the SAME window: trailing P/E on the 30-Sep-2026 close
// (asof-peers.js) vs each peer's median of Screener's P/E series since 1-Apr-2024. Since-listing, five-year-set and last-12-month
// versions are sensitivity rows.
// Why not the capital-market set (CDSL, CAMS, KFINTECH) or the AMC set (NAM-INDIA, UTIAMC, ABSLAMC) as the base (the open question
// in GUIDES 21-Dec): Nuvama earns ~55% of its operating revenue from wealth (Nuvama Wealth + Nuvama Private) and the rest from
// clearing/custody (asset services) and capital markets (institutional broking, investment banking); brokers file it with 360 ONE,
// Anand Rathi and the brokers, not with registrars or AMCs. Both other sets are shown as sensitivity rows.
// STREET: third-party brokers only (MOSL, UBS, Investec); Nuvama's own research desk does not cover its parent and is not counted.
module.exports = require('./NUVAMA.ctx1');
