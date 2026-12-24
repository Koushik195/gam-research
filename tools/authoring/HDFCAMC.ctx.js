// HDFC AMC (HDFC Asset Management Company) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27).
//
// PEER SET (written first, 21-Dec-2026; CAMS and KFINTECH agents may read it)
// Base (P/E, five-year move from 30-Sep-2021, sector-factor.js): the listed asset managers NAM-INDIA (Nippon Life India AMC),
// UTIAMC (UTI AMC) and ABSLAMC (Aditya Birla Sun Life AMC). Three usable names, so no widening is needed (thin-peer rule:
// at least three). None is distorted on the pharma test over the window (no loss points, no P/E above 100x: maxima 50.9x,
// 29.2x, 38.1x). ABSLAMC listed on 11-Oct-2021, so its history starts 14-Oct-2021, two weeks into the window; kept (skipping
// its IPO months, from 1-Jan-2022, gives +31.9% instead of +30.7% and the same median). HDFCAMC itself is excluded.
// Not usable: ICICI Prudential AMC (listed Dec-2025, no five-year history); SBI Funds Management and Kotak AMC unlisted.
// Sensitivity (not the base): the capital-market set at the top of 544467.ctx.js (CDSL, BSE, MCX, CAMS, KFINTECH), alone and
// together with the three AMCs. CAMS and KFINTECH are registrars whose revenue is AMC fees (they sit next to AMCs, not among
// them); exchanges and depositories trade on volumes. Brokers cover HDFC AMC with the AMCs (MOSL, ICICI Direct sector notes).
// Result at the 30-Sep-2026 close: AMC set +29.8% (NAM-INDIA +29.8%, UTIAMC +6.0%, ABSLAMC +30.7%); capital-market set
// median -17.8%; all eight names +0.55%.
module.exports = require('./HDFCAMC.ctx1');
