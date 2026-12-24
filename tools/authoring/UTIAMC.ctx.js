// UTI Asset Management (UTIAMC) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27).
//
// PEER TREATMENT (written 21-Dec-2026, third AMC report; matches NAM-INDIA.ctx.js, which matched HDFCAMC.ctx.js)
// Set: the AMC set at the top of HDFCAMC.ctx.js (HDFCAMC, NAM-INDIA, UTIAMC, ABSLAMC), each report excluding itself. For UTIAMC the
// base is HDFCAMC, NAM-INDIA and ABSLAMC: three usable names, so no widening (thin-peer rule). Move = trailing P/E at the 30-Sep-2026
// close vs each name's median since 30-Sep-2021 (Screener P/E charts; sector-factor practice).
// HDFCAMC DATA DEFECT: Screener's HDFCAMC P/E series is blank for 82 of 261 weeks (Oct-2021 to Apr-2023). We rebuild the blank weeks
// exactly as NAM-INDIA.ctx2.js does (price / trailing EPS, bonus-adjusted annual EPS from data/models/HDFCAMC.json, interpolated by
// quarters reported). HDFCAMC is the lowest of the three either way, so the median (Nippon's move) does not depend on the rebuild.
// Distortion test (pharma rule): no loss points, no P/E above 100x (checked in UTIAMC.ctx2.js; throws if violated).
// Not usable: ICICIAMC (listed Dec-2025) and CRAMC (Oct-2025), too short; SBI Funds and Kotak AMC unlisted.
// Sensitivities: set without HDFCAMC, HDFCAMC on Screener's gappy series, the capital-market set at the top of 544467.ctx.js (CDSL,
// BSE, MCX, CAMS, KFINTECH), all names together, UTI's own move and no move; post-Apr-2023 / Apr-2024 / last-12-month windows.
// The open question for GAM Research (capital-market set vs AMC-widened sets) is answered as HDFCAMC and NAM-INDIA did: AMCs are
// the base because brokers cover UTI with the AMCs; registrars and exchanges are a sensitivity row.
// Core vs reported EPS: as HDFCAMC and NAM-INDIA, the target uses reported EPS (the house forward median runs on it). For UTI the
// treasury income is far larger (~35-45% of profit in a normal year; the brokers value core EPS plus the investment book), so core
// P/E plus investments per share (Prabhudas Lilladher's form) is the first sensitivity row and is discussed on the cover.
// One-offs: FY26 carries Rs108.9 cr of exceptional items (VRS). The median on EPS before them is the same (checked in ctx1).
// De-rating test (as HDFCAMC): UTI's own trailing P/E moved +6% vs its five-year median while the set moved ~+30%: a stock-specific
// de-rating relative to its peers (share loss). Per the 1-Dec decision the report publishes on the rule and states plainly which
// value we would underwrite (own move / core-plus-cash), as HDFCAMC did.
module.exports = require('./UTIAMC.ctx1');
