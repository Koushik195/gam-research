// Aditya Birla Sun Life AMC (ABSLAMC) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27).
//
// PEER TREATMENT (written 21-Dec-2026; matches NAM-INDIA.ctx.js, the second AMC report)
// Set: the AMC set written at the top of HDFCAMC.ctx.js (HDFCAMC, NAM-INDIA, UTIAMC, ABSLAMC), each report excluding itself. For
// ABSLAMC the base is HDFCAMC, NAM-INDIA and UTIAMC: three usable names, so no widening (thin-peer rule).
// WINDOW (the difference from HDFCAMC / NAM-INDIA): ABSLAMC listed on 11-Oct-2021, after the house window opens (1-Apr-2021), so its own
// history starts at listing. Recently-listed rule (PLAYBOOK 7c; IGIL "six months after listing", MANKIND, EMCURE): skip the IPO months
// and start the own forward median on 11-Apr-2022, and pair it with the AMC peers' move over the SAME window (trailing P/E on
// 30-Sep-2026 vs each name's median since 11-Apr-2022). Result: own forward median 18.9x x AMC move +6.5% (median of HDFCAMC -11.2%
// rebuilt, NAM-INDIA +27.8%, UTIAMC +6.5%) = 20.1x -> 20x. The five-year move (+6.0%, as the other AMC reports use) gives the same 20x;
// the since-listing median with the five-year move gives 21x (both sensitivity rows). The rating does not depend on the window choice.
// HDFCAMC DATA DEFECT (as NAM-INDIA.ctx2.js): Screener's HDFCAMC P/E series is blank Oct-2021 to Apr-2023; the blank weeks are rebuilt
// as price / trailing EPS (bonus-adjusted annual EPS interpolated by quarters reported). The raw-series move is a sensitivity row; the
// median of the three is UTIAMC's either way.
// Distortion test (pharma rule): no loss points, no P/E above 100x in the window (maxima HDFCAMC 48.1x, NAM-INDIA 50.9x, UTIAMC 29.2x).
// Not usable: ICICIAMC (listed Dec-2025) and CRAMC (Oct-2025), too short; SBI Funds and Kotak AMC unlisted.
// Sensitivities: set without HDFCAMC (+17.2%), HDFCAMC raw, the capital-market set at the top of 544467.ctx.js (CDSL, BSE, MCX, CAMS,
// KFINTECH; -17.8%; BSE and MCX fail the distortion test in parts of the window), all eight names, ABSL's own move (+33.8%), no move.
// Open question for GAM Research (capital-market vs AMC-widened sets): answered as HDFCAMC and NAM-INDIA did: AMCs are the base because
// brokers cover ABSL with the AMCs; registrars and exchanges are a sensitivity.
// Core vs reported EPS: as HDFCAMC / NAM-INDIA, the target uses reported EPS; core P/E is a sensitivity row. Treasury income:
// ABSLAMC.patch.js moves it out of Screener's annual sales (HDFCAMC.patch.js method).
// De-rating test (as HDFCAMC / NAM-INDIA): ABSL's own trailing P/E is +33.8% vs its median since Apr-2022 (+30.7% five-year) while the
// set moved +6.5%: a stock-specific RE-rating, like NAM-INDIA. Post-break windows (since Apr-2023 / Apr-2024 / last 12 months) are
// flagged sensitivity rows per the 1-Dec decision; all give SELL.
module.exports = require('./ABSLAMC.ctx1');
