// Motilal Oswal Financial Services initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27).
//
// METHOD (street): every broker that discloses a method values MOFSL as a SUM OF THE PARTS (ICICI Securities 30-Jul-2026: capital
// markets 15x, AMC + PE 25x, private wealth 25x, wealth/broking 15x FY28E PAT, housing finance 1.2x book, treasury 1.0x its book,
// less a 20% holding-company discount; UBS 11/12-Jun-2026: AMC ~28x, private wealth 25x, wealth 18x, capital markets 14x FY28E).
// Investec (Buy Rs1,250, 4-May-2026) did not disclose a method in what we found. MOFSL's own research is never used for its stock.
// HOUSE FORM: the street's segment multiples cannot be derived from MOFSL's own history (segments are not listed), so we keep the
// street's three blocks and derive the one multiple that carries the value by the house rule:
//   (1) operating businesses ex-housing finance: P/E on Sep-28E operating PAT (excludes treasury gains: CORE, as the street does).
//       Multiple = own one-year-forward ex-treasury P/E median since 1-Apr-2021 [(market value - treasury book - housing finance at
//       1.2x book) / next year's operating PAT ex-HFC; every weekly close] x the broking-and-wealth set's move.
//   (2) Motilal Oswal Home Finance: P/B 1.2x Sep-28E book (the street's method and multiple: ICICI Securities; the lending arm is
//       ~4% of the value; no listed history of its own). Justified P/B is a sensitivity row.
//   (3) treasury investments at book (1.0x, as ICICI Securities), rolled to the 30-Sep-2027 target date at our 8% return.
//   No separate holding-company discount: the own median is measured on MOFSL's own price, so whatever discount the market applies
//   is already in it (ICICI Securities' 20% is a sensitivity row).
// REPORTED EPS: swings with MTM gains on the treasury book (FY25 Rs41.74, FY26 Rs31.06; Q4FY26 a loss). Core = operating PAT, as
//   the street (ICICI Securities core EPS; UBS on operating earnings). P/E on reported EPS is a cross-check only.
// PEER SET: the broking and wealth set at the top of ANGELONE.ctx.js (NUVAMA, 360ONE, ANANDRATHI, IIFLCAPS), matched to 360ONE.ctx.js:
//   MOFSL is not in that base set (ANGELONE excluded it for its MTM-distorted reported EPS), so all four count. ANGELONE is not in the
//   base set as written; it is a sensitivity row, as are wealth managers only, brokers only, the capital-market set (CDSL, CAMS,
//   KFINTECH; MCX/IEX version without BSE) and the AMC set (top of HDFCAMC.ctx.js). Why this set and not the capital-market or AMC
//   set as the base (GUIDES 21-Dec open question): MOFSL's brokers file it with brokers and wealth managers (UBS and ICICI Securities
//   value its parts against AMCs and wealth managers, but MOFSL is a broker-led group: Wealth Management + Capital Markets are ~40% of
//   operating PAT), and the settled set for this group is the broking and wealth set. Both other sets are sensitivity rows.
module.exports = require('./MOTILALOFS.ctx1');
