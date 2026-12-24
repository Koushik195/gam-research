// Groww (Billionbrains Garage Ventures) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27).
//
// PEER SET: the broking and wealth set written by ANGELONE (top of tools/authoring/ANGELONE.ctx.js, 21-Dec-2026), matched as NUVAMA
// did: ANGELONE, NUVAMA, 360ONE, ANANDRATHI, IIFLCAPS (five usable names; GROWW is the company itself). Excluded, as in
// ANGELONE.ctx.js: CHOICEIN (P/E above 100x), 5PAISA (trough-distorted), MOTILALOFS (reported EPS swings with mark-to-market gains;
// shown as a sensitivity row). Groww's brokers compare it with Angel One first (MOSL, JM, Kotak and Citi broker notes), so the
// broking-and-wealth set is the natural one; the capital-market set (CDSL, CAMS, KFINTECH) and the AMC set (NAM-INDIA, UTIAMC,
// ABSLAMC, HDFCAMC) are sensitivity rows (the open question in GUIDES 21-Dec).
// WINDOW (recently-listed rule, PLAYBOOK 7c): Groww listed on 12-Nov-2025 (issue Rs100; Rs131 on day one, Rs189 by day five), so
// it has 10.6 months of history at 30-Sep-2026, under the 12 months the rule calls acceptable. Following the NUVAMA / IGIL /
// KFINTECH practice the own window starts six months after listing, on 12-May-2026 (which is also the day the pre-IPO lock-in
// ended and Rs5,326 cr of VC shares changed hands), and is paired with the set's move over the SAME window. That leaves only 20
// weekly points (forwardMedian, every 5th weekly point: 19). The PLAYBOOK has no minimum-history rule; the house practice for
// histories under 12 months (LENSKART, TMCV, TENNIND) is to use EVERY daily close, which we do for the base (about 100 closes);
// the weekly and every-5th medians are printed as checks. Since listing, since 1-Jan-2026 (listing weeks skipped) and with the
// five-year set move are sensitivity rows.
// STREET: P/E on FY28E or Sep-28E by every broker that discloses a method (MOSL 38x FY28E; JM 30x Sep-28E; Kotak ~37x Mar-28E at
// its Jan-2026 note; Jefferies 33x Dec-27E at initiation). The AMC (Groww Mutual Fund), on-book lending (Groww Creditserv) and
// wealth (Fisdom) are inside consolidated EPS in every note we found: no broker values them separately, so neither do we (their
// losses and profits are in our forecasts; the State Street stake sale in the AMC is a sensitivity, not in the base).
module.exports = require('./GROWW.ctx1');
