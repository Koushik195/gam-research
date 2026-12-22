// CRISIL (Crisil Ltd) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q2CY26 basis, December year-end).
//
// PEER SET (written first, 22-Dec-2026, before any target was computed)
// Natural peers: the other two listed Indian rating agencies, ICRA (Moody's group) and CARE Ratings. India Ratings (Fitch) and
// Acuite/Brickwork/Infomerics are unlisted. Both listed names pass the usability rules (PLAYBOOK 7c): Screener P/E history from
// 30-Sep-2021, no loss points, no P/E above 100x (ICRA max ~45x, CARE max ~38x). ICRA de-rated in 2026 (~31x in Jan to 20.8x on
// 30-Sep) on falling Moody's captive work; its earnings are clean (FY26 EPS ~Rs188), so it is not "distorted" and stays in.
// Two usable names is fewer than three, so the thin-peer rule applies: widen to the next group the market uses. Brokers cover
// Crisil inside capital-market / financial-services teams (Kotak's "Capital Markets" round-up covers Crisil, ICRA, CARE with
// CDSL, CAMS, AMCs), and the house set for fee-based capital-market businesses is the CAMS / KFINTECH one: CDSL, CAMS,
// NAM-INDIA, UTIAMC, ABSLAMC (BSE and MCX fail the 100x test; KFINTECH listed Dec-2022 and HDFCAMC's P/E series is blank
// Oct-2021 to Apr-2023, so neither has a five-year median). As in ADANIPORTS, ATGL and COALINDIA, the natural names stay in.
// BASE = ICRA, CARERATING, CDSL, CAMS, NAM-INDIA, UTIAMC, ABSLAMC (the full widened set that passes; no hand-picking).
// REDINGTON test (does the borrowed move reflect another industry's news?): partly. The AMCs re-rated on equity flows that do
// not drive Crisil; the rating agencies de-rated (-23%) on weak bond issuance and captive-work worries that do. The base median
// (+0.4%) is CDSL's, between the two camps. Shown with a flag; the rating-agency set is the first sensitivity.
// SENSITIVITIES: rating agencies alone; capital-market five alone; base + HDFCAMC + KFINTECH (available points); IT services
// (TCS, INFY, HCLTECH, WIPRO, LTM, PERSISTENT, COFORGE, MPHASIS, LTTS: ~70% of revenue is research and analytics for global
// clients); Crisil's own move; no sector move; post-break windows (since Apr-2023; last 12 months) with the same-window move.
module.exports = require('./CRISIL.ctx1');
