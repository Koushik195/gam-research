// 360 ONE WAM initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27).
//
// PEER SET: the broking and wealth set written by ANGELONE (top of tools/authoring/ANGELONE.ctx.js, 21-Dec-2026): NUVAMA, 360ONE,
// ANANDRATHI, IIFLCAPS, each report excluding itself. 360 ONE's base is therefore NUVAMA, ANANDRATHI and IIFLCAPS (three usable
// names: the thin-peer minimum). Measure as everywhere: trailing P/E on the 30-Sep-2026 close (asof-peers.js) vs each name's median
// of Screener's P/E series from 30-Sep-2021, or from its first point if listed later (NUVAMA Sep-2023, ANANDRATHI Dec-2021).
// Excluded, as in ANGELONE.ctx.js: CHOICEIN (P/E above 100x), GROWW (listed Nov-2025), 5PAISA (trough-distorted), MOTILALOFS
// (reported EPS swings with mark-to-market gains). ANGELONE itself is not in the base set ANGELONE wrote; it appears in a
// sensitivity row, as do: wealth managers only (NUVAMA, ANANDRATHI), with MOTILALOFS, the capital-market set (CDSL, CAMS, KFINTECH;
// the MCX / IEX version without BSE) and the AMC set (top of HDFCAMC.ctx.js).
// Why not the capital-market or AMC set as the base (the open question in GUIDES 21-Dec): 360 ONE is a wealth manager first (wealth
// ~75% of revenue) and brokers file it with Nuvama, Anand Rathi and the AMCs; the set written for this group is the broking and
// wealth set, so we use it and show both other sets as sensitivity rows. Result: see 360ONE.ctx2.js (printed by node 360ONE.ctx2.js).
module.exports = require('./360ONE.ctx1');
