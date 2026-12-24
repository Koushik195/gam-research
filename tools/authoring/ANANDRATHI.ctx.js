// Anand Rathi Wealth initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27).
//
// PEER SET: the broking and wealth set written by ANGELONE (top of tools/authoring/ANGELONE.ctx.js, 21-Dec-2026): ANGELONE, NUVAMA,
// 360ONE, ANANDRATHI, IIFLCAPS, each report excluding itself. Anand Rathi's base is therefore ANGELONE, NUVAMA, 360ONE and IIFLCAPS.
// ANGELONE is IN (the lead's 21-Dec note: 360ONE left it out; NUVAMA and later agents include it). The 360ONE version of the set
// (without ANGELONE) is a sensitivity row.
// Excluded, as in ANGELONE.ctx.js: CHOICEIN (P/E above 100x), GROWW (listed Nov-2025), 5PAISA (trough-distorted), MOTILALOFS
// (reported EPS swings with mark-to-market gains). Sensitivity rows: wealth managers only (NUVAMA, 360ONE), with MOTILALOFS, the
// capital-market set (CDSL, CAMS, KFINTECH: the MCX / IEX version without BSE) and the AMC set (top of HDFCAMC.ctx.js; HDFCAMC left
// out because Screener's P/E series is blank Oct-2021 to Apr-2023, as 360ONE did).
// WINDOW (recently-listed rule, PLAYBOOK §7c; IGIL / ABSLAMC precedent): Anand Rathi listed on 14-Dec-2021, so the own window starts
// six months later, 14-Jun-2022, skipping the post-IPO months; the set's move is measured over the SAME window: each peer's trailing
// P/E on the 30-Sep-2026 close (asof-peers.js) vs its median of Screener's P/E series since 14-Jun-2022 (NUVAMA from its first point,
// Sep-2023). The five-year move used by ANGELONE / 360ONE (from 30-Sep-2021) is a sensitivity row.
// Why the broking and wealth set rather than the capital-market or AMC set (the open question in GUIDES 21-Dec): Anand Rathi is a
// pure wealth manager / distributor for HNI families and is filed with 360 ONE, Nuvama and the brokers in sector notes (Bernstein's
// wealth-manager coverage: 360 ONE, Nuvama, Anand Rathi); exchanges, depositories, registrars and AMCs are its suppliers. Both other
// sets are sensitivity rows. Result: printed by node tools/authoring/ANANDRATHI.ctx2.js.
module.exports = require('./ANANDRATHI.ctx1');
