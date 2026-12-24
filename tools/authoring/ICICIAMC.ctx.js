// ICICI Prudential AMC (ICICIAMC) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27).
//
// PEER TREATMENT (written 21-Dec-2026; matches NAM-INDIA.ctx.js / ABSLAMC.ctx.js)
// Set: the AMC set written at the top of HDFCAMC.ctx.js (HDFCAMC, NAM-INDIA, UTIAMC, ABSLAMC). ICICIAMC was outside that set (listed
// 2025), so all four are usable here: no widening needed (thin-peer rule). Distortion test (pharma rule): no loss points and no P/E
// above 100x in any of them over the window (checked in ctx2).
// WINDOW: ICICIAMC listed on 19-Dec-2025 (IPO entirely an offer for sale by Prudential at Rs2,165). Recently-listed rule (PLAYBOOK 7c;
// IGIL "six months after listing", ABSLAMC, MANKIND, EMCURE): skip the IPO months and start the own forward median on 19-Jun-2026,
// pairing it with the AMC peers' move over the SAME window (trailing P/E on 30-Sep-2026 vs each name's median since 19-Jun-2026).
// That window is only ~3.5 months (about 70 daily closes; Screener's price chart for ICICIAMC is daily), so: (a) the own median is
// computed on every daily close, not forwardMedian's thinned series (HYUNDAI.ctx.js precedent; forwardMedian's value is shown too);
// (b) the forward year is FY28E throughout, i.e. our own estimate, so the "history" is really the market's recent price for our
// earnings; (c) the peers' same-window move is close to noise. We say so in the report and show the since-listing window (IPO months
// kept) and the five-year AMC move as sensitivity rows.
// HDFCAMC DATA DEFECT (NAM-INDIA.ctx2.js): Screener's HDFCAMC P/E is blank Oct-2021 to Apr-2023; it matters only for the five-year
// sensitivity row, where the blank weeks are rebuilt as price / trailing EPS (same code as ABSLAMC.ctx2.js).
// Not usable: CRAMC (listed Oct-2025, shown in the peer table only); SBI Funds and Kotak AMC unlisted.
// Sensitivities: set without HDFCAMC, the capital-market set at the top of 544467.ctx.js (CDSL, BSE, MCX, CAMS, KFINTECH; BSE and MCX fail
// the distortion test in parts of the five-year window), all nine names, ICICI's own move, no move, five-year move, since listing.
// Open question for GAM Research (capital-market vs AMC-widened sets): answered as HDFCAMC, NAM-INDIA and ABSLAMC did: AMCs are the base
// because brokers cover ICICI Prudential AMC with the AMCs; registrars and exchanges are a sensitivity row.
// Core vs reported EPS: as the other AMC reports, the target uses reported EPS; core P/E is a sensitivity row. Treasury income:
// ICICIAMC.patch.js moves it out of Screener's annual sales (HDFCAMC.patch.js method).
// De-rating test (HDFCAMC / NAM-INDIA / ABSLAMC): computed in ctx2 (own trailing P/E vs its own median over the window and since
// listing, against the set's move); stated in the valuation chapter.
module.exports = require('./ICICIAMC.ctx1');
