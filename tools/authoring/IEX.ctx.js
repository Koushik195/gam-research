// Indian Energy Exchange (IEX) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27).
//
// PEER SET (21-Dec-2026). Base sector set: the settled power set (PLAYBOOK 7c, set 14-Dec-2026): NTPC, POWERGRID, TATAPOWER,
// JSWENERGY, NHPC, TORNTPOWER, NLCINDIA, SJVN, CESC, NAVA. IEX is outside it, so all ten count; the computed five-year P/E move
// (-5.89%) reproduces the settled "names outside the set" factor (-5.90%). Why power and not the capital-market set: the brokers
// who cover IEX place it with power and utilities (JM Financial files it under Utilities, 6-Jan-2026; Nuvama's IEX call sits in
// its power-sector Q1 preview with NTPC, Tata Power and CESC, Business Today 8-Jul-2026), and its revenue is a toll on electricity
// volumes. Sensitivity rows: the capital-market set at the top of 544467.ctx.js (CDSL, BSE, MCX, CAMS, KFINTECH; NSE classifies
// IEX as a capital-market business; KFINTECH measured from its Dec-2022 listing), and its clean sub-set CDSL, CAMS, KFINTECH
// (BSE, P/E up to 106x, and MCX, up to 192x, fail the pharma distortion test inside five years). MCX (built in parallel) uses the
// capital-market set: the two exchanges differ because their brokers place them differently, and this report shows both.
// No listed direct peer (PXIL and HPX are unlisted).
module.exports = require('./IEX.ctx1');
