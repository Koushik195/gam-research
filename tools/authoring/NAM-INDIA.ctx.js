// Nippon Life India AMC (NAM-INDIA) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27).
//
// PEER TREATMENT (written 21-Dec-2026, second AMC report; UTIAMC, ABSLAMC and ICICIAMC agents: read this and match it)
// Set: the AMC set written at the top of HDFCAMC.ctx.js (HDFCAMC, NAM-INDIA, UTIAMC, ABSLAMC), each report excluding itself.
// For NAM-INDIA the base is HDFCAMC, UTIAMC and ABSLAMC: three usable names, so no widening (thin-peer rule). Move = trailing
// P/E at the 30-Sep-2026 close vs each name's median since 30-Sep-2021 (Screener P/E charts; sector-factor practice).
// HDFCAMC DATA DEFECT: Screener's HDFCAMC "Price to Earning" series is blank for 82 of the 261 weeks (1-Oct-2021 to
// 21-Apr-2023; the Nov-2025 bonus restatement left no EPS before Apr-2023). CAMS and KFINTECH dropped HDFCAMC for this reason;
// with only three AMCs we keep it and REBUILD the blank weeks as price / trailing EPS, where trailing EPS = the last reported
// fiscal year's bonus-adjusted EPS plus the next year's change pro rata to quarters reported (results assumed out by the 16th of
// Jan/Apr/Jul/Oct). The seam matches (rebuilt 27.0x on 13-Apr-2023 vs Screener 26.4x on 28-Apr-2023). Rebuilt five-year median
// 37.5x -> HDFCAMC move -11.3%; Screener's gappy median 40.9x -> -18.8% (sensitivity row). Either way the median of the three
// is UTIAMC's +6.0% (HDFCAMC is the lowest of the three), so the base factor does not depend on the rebuild.
// Distortion test (pharma rule): no loss points, no P/E above 100x (maxima HDFCAMC 48.1x, UTIAMC 29.2x, ABSLAMC 38.1x).
// ABSLAMC listed 11-Oct-2021 (history from 14-Oct-2021), kept as in HDFCAMC.ctx.js.
// Not usable: ICICIAMC (listed Dec-2025) and CRAMC (Oct-2025), too short; SBI Funds and Kotak AMC unlisted.
// Sensitivities: set without HDFCAMC (+18.4%), HDFCAMC on Screener's gappy series (+6.0%), the capital-market set at the top of
// 544467.ctx.js (CDSL, BSE, MCX, CAMS, KFINTECH; -17.8%; BSE and MCX fail the distortion test in parts of the window), all
// names together, NAM's own move (+29.8%) and no move.
// The open question for GAM Research (capital-market set vs AMC-widened sets) is answered here as HDFCAMC did: AMCs are the
// base because brokers cover NAM with the AMCs (MOSL, ICICI Direct sector notes); registrars and exchanges are sensitivities.
// Core vs reported EPS: as HDFCAMC, the target uses reported EPS (house forward median is on reported EPS); core P/E is the
// first sensitivity row. Treasury income: NAM-INDIA.patch.js moves it out of Screener's annual sales (HDFCAMC.patch.js method).
// De-rating test (as HDFCAMC): NAM's own trailing P/E is +29.8% vs its five-year median while the set moved +6.0%: a
// stock-specific RE-rating, the mirror image of HDFCAMC. Post-break windows (since Apr-2023 / Apr-2024 / last 12 months) are
// flagged sensitivity rows per the 1-Dec decision.
module.exports = require('./NAM-INDIA.ctx1');
