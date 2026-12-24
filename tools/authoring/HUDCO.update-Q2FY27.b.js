// Part 2 of tools/authoring/HUDCO.update-Q2FY27.js (run that file, not this one): headline, view, valuation, output.
const fs = require('fs');
const path = require('path');
const { SYM, DATE, F, F0, V, V0, SC, prev, act, est, q1, q2fy26, g, r1, n0, sp, v, SRC, results, ops, quotes, estimates, M, RD } = require('./HUDCO.update-Q2FY27.js');

const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const pb0 = V0.blend.methods.find(m => m.key === 'pb');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgEps = F.eps.map((x, i) => v(x, F0.eps[i]));
const px = M.price.last;
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: px, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Volume ahead, spread behind: PAT +28% YoY and 7% above our path on low costs. FY28-29E EPS cut ~3% on costlier funding; target ₹${n0(V.tp)} unchanged, upgraded to ${rating} on the price`,
  verdict: `Beat on costs, in line on NII: PAT ₹${n0(act.pat)} cr, ${r1(v(act.pat, est.pat))}% above our ₹${n0(est.pat)} cr path and +${r1(v(act.pat, q2fy26.pat))}% YoY, on a book that grew 7.5% QoQ (our ~${r1((g - 1) * 100)}%); NII was in line and costs were ₹42 cr below our path, while the spread narrowed as finance cost rose 11.6% QoQ. EPS ${sp(chgEps[0])} / ${sp(chgEps[1])} / ${sp(chgEps[2])} for FY27-29E. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${r1(px)} the upside is ${Math.round(upside)}%: ${rating} (was ${prev.rating}).`,
  takeaways: [
    `Growth ahead of plan: loan book ₹${n0(act.book)} cr, +7.5% QoQ and +29% YoY; H1 disbursements ₹35,372 cr (+37%), sanctions ₹1,04,592 cr. Management holds the ₹65,000 cr FY27 disbursement target and a ~₹2 lakh cr year-end book; we raise FY27E loan growth to 28% (was 26%).`,
    `Funding costs are the debit: finance cost ₹${n0(act.int)} cr (+11.6% QoQ, +33% YoY) against interest income +${r1(v(act.ii, q1.ii))}% QoQ. NII ₹${n0(act.nii)} cr, ${r1(v(act.nii, est.nii))}% vs our path; company H1 spread 1.76% (H1FY26 2.08%), NIM 2.64% (2.98%), cost of funds 7.07% (Q1 6.95%).`,
    `Costs and credit carried the line: expenses incl. impairment only ₹72 cr (Q1 ₹111 cr; ECL stock ₹1,279 cr from ₹1,680 cr a year ago), GNPA 0.71%, NNPA 0.04%. PBT ₹${n0(act.pbt)} cr; tax 19%. Dividend ₹1.35 (Q1 ₹1.25).`,
    `What changed: cost of funds +10 bp each year (7.00% FY27E), yield +5 bp in FY27E (15 bp MCLR rise), loan growth 28% in FY27E, opex 0.24%. FY27E EPS unchanged, FY28-29E ${sp(chgEps[1])} / ${sp(chgEps[2])}. Method and 1.35x Sep-28E P/B unchanged: target ₹${n0(V.tp)}. The stock fell from ₹166.6 at initiation to ₹${r1(px)}, so the rule moves us to ${rating}.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that HUDCO\'s book would grow fast on state and urban-infrastructure demand (₹2.5 lakh cr of undrawn sanctions) but at thinner spreads, as banks, NABARD and NaBFID compete for state loans, so earnings grow more slowly than the book. Q2 confirmed both halves. Growth is running ahead of our path (the book is already +15.8% since March against our +26% for the full year), while the spread fell again: company H1 spread 1.76% vs 2.08% a year ago, and our annualised NII margin slipped in Q2 despite a higher yield.',
    `The surprise is on funding, not lending. We had assumed cost of funds falling to 6.9% in FY27 as cheaper ECB replaced bonds; instead it rose to 7.07% in H1 (Q1 6.95%), and borrowings grew 17% in six months. We now model 7.00% / 6.95% / 6.80% (was 6.90 / 6.85 / 6.70). A 15 bp MCLR rise and a 5 bp higher FY27E yield recover part of it. NII moves ${sp(v(F.nii[0], F0.nii[0]))} / ${sp(v(F.nii[1], F0.nii[1]))} / ${sp(v(F.nii[2], F0.nii[2]))}; NIM on our basis ${F.nim[0].toFixed(2)}% / ${F.nim[1].toFixed(2)}% (was ${F0.nim[0].toFixed(2)} / ${F0.nim[1].toFixed(2)}%).`,
    `Net, PAT moves ${sp(v(F.patAttrib[0], F0.patAttrib[0]))} / ${sp(v(F.patAttrib[1], F0.patAttrib[1]))} / ${sp(v(F.patAttrib[2], F0.patAttrib[2]))}: FY27E is held by the bigger book and lower opex, FY28-29E carry the wider funding gap. ROE stays ~16% (FY28E ${r1(F.roe[1])}%, was ${r1(F0.roe[1])}%). Asset quality is better than we assumed (GNPA 0.71%); management expects the residual NCLT cases to resolve within a year, which stays in our bull case. Management's ~2% spread and ~3% NIM targets look stretched against H1's 1.76% / 2.64%.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${r1(jpb.mult)}x Sep-27E book`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 15%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: 1.35x Sep-28E book (HUDCO's own forward P/B median since Apr-2021 × the ten-lender factor at initiation; bull 1.9x, bear 0.55x). The quarter does not change the evidence behind the multiple; Sep-28E book moves to ₹${r1(pb.metric)} a share (was ₹${r1(pb0.metric)}). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(upside)}% above the 5-Nov-2026 close of ₹${r1(px)}: ${rating}. The upgrade is the price, not the numbers: the stock had fallen to ₹144.6 by 3-Nov, then rose 5.8% on results day (₹153.1) and 3.2% on 5-Nov. No post-results broker target was public by the close on 5-Nov.`,
    scen: [['Bear', SC.bear.tp, '0.55x: banks and NaBFID undercut, book +16/8/(3)%, yield (25) bp, a state agency slips'], ['Base', V.tp, '1.35x Sep-28E book'], ['Bull', SC.bull.tp, '1.9x: pipeline draws faster, spread back to ~2%, NCLT recoveries write back']],
  },
  risks: [
    'Upside: H2 disbursements beat the ₹65,000 cr target (private PPP and Dharavi start in Q3), NCLT recoveries write back provisions, or ECB lowers the cost of funds faster.',
    'Spread: cost of funds stays at ~7.1% while competition caps state-loan pricing; each 10 bp of spread ≈ ₹225 cr of FY28E PBT.',
    'Leverage: debt/equity 7.16x and rising with 28% growth; capital is ample today, but a faster book needs retained earnings or Tier I issues.',
    'Concentration: 99% government and agency borrowers; a state housing agency in Stage 2 that slips, or delayed state budget support.',
    'Governance: the auditors flagged a ₹743 cr recoverable on the Andrews Ganj project account and board-composition compliance points.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results filing and release (as reported by PSU Watch and Indian PSU), the H1FY27 presentation ratios (as reported by Multibagg on 5-Nov), the 4-Nov-2026 earnings call (as summarised in a later write-up; no verbatim transcript was public, so management statements are paraphrased), Screener.in consolidated quarterly results and the 5-Nov-2026 close (Screener daily series). No consensus poll or post-results broker target was found. Consolidated basis. Note: the page labels the operating tables "Industry vertical" / "Geography" and "QoQ CC" / "YoY CC"; here they are lending volumes and balance-sheet items, QoQ and YoY in %.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est NII ${Math.round(est.nii)} vs ${act.nii}; cost ${Math.round(est.cost)} vs ${act.cost}; book ${Math.round(est.book)}; EPS chg ${chgEps.map(r1).join('/')}`);
