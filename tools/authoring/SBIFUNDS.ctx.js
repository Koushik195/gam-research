// SBI Funds Management (SBIFUNDS) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27).
//
// PEER TREATMENT AND METHOD (written 22-Dec-2026, tenth batch)
// Listing: IPO 14-16 Jul-2026 at Rs574 (offer for sale by SBI and Amundi); listed on NSE/BSE on 21-Jul-2026; first close Rs609.75;
//   30-Sep-2026 close Rs516.05 (NSE bhavcopy). Listed ~2.3 months before the as-of date, i.e. less than ~3 months: under GAM Research's
//   tenth-batch rule the recently-listed rule cannot give an own median (it would skip the IPO months and leave nothing), so the base
//   multiple is the relevant peer set's own multiple: the MEDIAN ONE-YEAR-FORWARD P/E of the AMC set on 30-Sep-2026, and the cover
//   carries a "thin own history" flag.
// Set: the listed AMCs we cover: HDFCAMC, NAM-INDIA, UTIAMC, ABSLAMC (the AMC set at the top of HDFCAMC.ctx.js) plus ICICIAMC (published
//   21-Dec; the guide's set). ICICIAMC's short listed history does not matter here: a point-in-time forward multiple needs no history.
//   CRAMC (listed Oct-2025; no GAM model, so no forward EPS of ours) is in the peer table only. Kotak and Axis AMC are unlisted.
// Forward multiple: price on 30-Sep-2026 / FY28E EPS from each peer's published GAM model (data/models/<SYM>.json). FY28E is the
//   "one-year-forward" year on 30-Sep-2026 in the house definition (next full fiscal year from Apr-2026; ICICIAMC.ctx1.js), and the
//   multiple is applied to SBI Funds' Sep-28E EPS, exactly as an own forward median would be. Our own estimates are used (not consensus)
//   so that peers and SBI are on one set of numbers. P/E on Sep-28E EPS is a sensitivity row.
// No separate sector move: the set's level on the as-of date already embeds the sector's current rating (the move exists to bring an
//   own historical median to today's sector level; here there is no historical median). Stated in the valuation chapter.
// Distortion: UTIAMC's forward P/E (~14x) is low because ~39% of its market value is cash and investments and treasury income is a big
//   share of its profit; it is kept (no loss, no P/E above 100x: the AMC set's distortion test) and the set without it is a sensitivity.
// Bull / bear: the set's 75th / 25th percentile forward P/E (same rule shape as own-percentile bull/bear in the AMC reports).
// Sensitivities: P/E on Sep-28E; four AMCs with five-year histories (no ICICIAMC); set without UTIAMC; the three largest (HDFC, ICICI,
//   Nippon); median of our published AMC target multiples; core P/E (set's forward core P/E on SBI's Sep-28E core EPS); SBI's own
//   forward P/E median since listing (21-Jul to 30-Sep, IPO months kept: flagged, against the rule); street multiples on our EPS.
// EV/EBITDA cross-check: the set's median forward EV/EBITDA (market value less cash and investments at Mar-2026, over FY28E EBITDA).
// Reported vs core EPS: reported EPS is the base, as the other AMC reports; core P/E is a sensitivity row. Treasury income:
//   SBIFUNDS.patch.js moves it out of Screener's annual sales (HDFCAMC/ICICIAMC method).
module.exports = require('./SBIFUNDS.ctx1');
