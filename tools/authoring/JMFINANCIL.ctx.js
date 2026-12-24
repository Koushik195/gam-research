// JM Financial (JMFINANCIL) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// METHOD (street): the only target standing on 30-Sep-2026 (BUY Rs160, 10-Apr-2026, broker not named in the summaries we could
// read) is a SUM OF THE PARTS; coverage is otherwise stale (ICICI Securities / ICICI Direct, 2023). We follow the street's form and
// derive every block by a house rule (PLAYBOOK §4, §7b; MOTILALOFS and ABCAPITAL precedents):
//   (1) FEE BUSINESSES (Corporate Advisory & Capital Markets + Wealth Management + Asset Management, after NCI): P/E on Sep-28E
//       segment PAT. Multiple = JM's own one-year-forward P/E median since 1-Apr-2021 (every weekly close; no trough years) x the
//       broking-and-wealth set's five-year P/E move. The own median is the market's price for the whole JM group, so any
//       conglomerate discount is already in it (no separate holding discount; 20% is a sensitivity row). The segments are not
//       listed and their history on today's segmentation starts in FY24, so a segment-level own median cannot be built.
//   (2) PRIVATE MARKETS (wholesale/bespoke/real-estate credit + ARC, after the ARC's 18.2% NCI): justified P/B = ROE / Ke (g = 0:
//       management is releasing capital from this book, not growing it) on our FY27-29E average segment ROE, on book at the
//       Sep-2027 target date. No listed ARC or wholesale lender with comparable returns exists; 1.0x book is a sensitivity row.
//   (3) AFFORDABLE HOME LOANS (96.5%): justified P/B (ROE - g) / (Ke - g) at the ROE affordable-housing peers earn at scale (14%;
//       AAVAS 13.9%, HOMEFIRST 15.7%, APTUS 20.1% trailing at 30-Sep) with g 6%; the peers' own P/B is a sensitivity row.
//   (4) TREASURY AND OTHERS: 1.0x book.
//   Segment books at Jun-2026 (Q1FY27 deck p.10) are grown to the Sep-2027 target date at the group's book growth in our model.
//   The engine has no SOTP for lenders: JMFINANCIL.sotp.js writes the SOTP value per share into assumptions.json as the primary
//   method's multiple of Sep-28E book (base/bull/bear), so the report and the Excel TargetPrice agree.
// PEER SET (fee businesses): the broking-and-wealth set at the top of ANGELONE.ctx.js (NUVAMA, 360ONE, ANANDRATHI, IIFLCAPS) plus
//   ANGELONE itself (the lead asked agents after ANGELONE to include it). JM is not a member, so there is no self to exclude.
//   Same exclusions as ANGELONE: MOTILALOFS (treasury MTM in EPS), CHOICEIN (P/E above 100x), 5PAISA (trough), GROWW (recent
//   listing). Sensitivity rows: the four-name base (as MOTILALOFS used), wealth managers only, no move.
// CROSS-CHECKS: group P/E (same own median x set move on group Sep-28E EPS), justified P/B and residual income for the group.
module.exports = require('./JMFINANCIL.ctx1');
