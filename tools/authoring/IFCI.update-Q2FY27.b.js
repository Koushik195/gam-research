// Part 2 of tools/authoring/IFCI.update-Q2FY27.js (run that file, not this one): headline, view, valuation, output.
const fs = require('fs');
const path = require('path');
const { SYM, DATE, F, F0, V, V0, SC, prev, act, est, q1, q2fy26, SH, r1, n0, sp, v, SRC, results, ops, quotes, estimates, M, RD } = require('./IFCI.update-Q2FY27.js');

const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri');
const pb0 = V0.blend.methods.find(m => m.key === 'pb');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const eps = F.patAttrib.map(x => x / SH), eps0 = F0.patAttrib.map(x => x / SH), chgEps = eps.map((x, i) => v(x, eps0[i]));
const px = M.price.last;
// NSE stake: ~10.37 cr shares after the IPO sale; re-mark to the 13-Nov close, after 14.95% deferred tax, 52.86% to IFCI.
const NSE_SH = 10.989 - 0.61875, NSE0 = 1763.05, NSE1 = 1990.05, NSE_T = 1610, k = NSE_SH * (1 - 0.1495) * 0.5286;
const remark = (NSE1 - NSE0) * k, per100 = 100 * k / SH;
const nav = (11406.10 + remark) / SH, prem = px * SH - (11406.10 + remark);
const atNseT = pb.mult * (pb.metric - (NSE1 - NSE_T) * k / SH);
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-12', price: px, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `NSE's dividend carries the quarter, fair-value losses trim it: owners' profit ${Math.abs(Math.round(v(act.own, est.own)))}% below our path. Book re-marked to NSE's higher price lifts the target to ₹${n0(V.tp)}; ${rating} retained`,
  verdict: `A miss that the NSE price more than covers. Consolidated PAT ₹${n0(act.pat)} cr (+${r1(v(act.pat, q2fy26.pat))}% YoY) was ${Math.abs(r1(v(act.pat, est.pat)))}% below our ₹${n0(est.pat)} cr path and the owners' share ₹${n0(act.own)} cr ${Math.abs(r1(v(act.own, est.own)))}% below, as ₹44 cr of fair-value losses outweighed higher interest income and lower finance cost. EPS ${sp(chgEps[0])} / ${sp(chgEps[1])} / ${sp(chgEps[2])} for FY27-29E. With NSE at its 13-Nov close, Sep-28E book rises to ₹${r1(pb.metric)}; at 0.9x the target is ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${px} the downside is ${Math.abs(Math.round(upside))}%: ${rating}.`,
  takeaways: [
    `NSE's dividend is the quarter: ₹389.9 cr of dividend income (Q2FY26 ₹385.5 cr) in revenue of ₹${n0(act.rev)} cr, flat YoY. SHCIL's fees and commission rose 14% YoY to ₹168 cr and SHCIL earned ₹369 cr; IFCI on its own earned ₹12.2 cr (PBT ₹3.3 cr).`,
    `Below our path: a ₹44.2 cr fair-value loss (₹70.6 cr in H1, mostly at IFCI standalone) where we had assumed gains, so pre-provision profit was ₹${n0(act.ppop)} cr, ${Math.abs(r1(v(act.ppop, est.ppop)))}% below our ₹${n0(est.ppop)} cr. Interest income (+41% YoY to ₹126 cr) and finance cost (−10% YoY to ₹96 cr after ₹469 cr of subordinated debt was repaid) were better; a ₹7.5 cr exceptional gain and a small write-back held PBT ${Math.abs(r1(v(act.pbt, est.pbt)))}% below.`,
    'The lender keeps shrinking: gross NPAs ₹3,566 cr, 99.23% of loans (Jun-26 95.68%); CRAR −18.42% against a 15% minimum; ₹19.7 cr of Stage 3 interest booked and written off. The filing reports no new step on the group consolidation (the SHCIL merger), still at the in-principle stage (Nov-2024, updated Jul-2025).',
    `Book: owners' equity ₹11,406 cr (₹42.3 a share) at Sep-26 with NSE at its 30-Sep price, as we had modelled (NAV ₹42.1). NSE has since risen 12.9% to ₹1,990, worth ~₹${r1(remark / SH)} a share to IFCI. We cut FY27E EPS ${Math.abs(r1(chgEps[0]))}% (fair value, tax), leave FY28-29E broadly unchanged and keep 0.9x Sep-28E book: target ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation case was that IFCI is a holding company with a dead loan book attached: the value is its 52.86% of SHCIL and SHCIL's NSE stake, the earnings are SHCIL's fees and NSE's dividend, and the price paid a large premium to net asset value for the hope of a group consolidation. Q2 fits it closely. Of ₹${n0(act.pat)} cr of consolidated profit, ₹${n0(act.own)} cr is the owners' share and IFCI's own lending business made ₹12 cr; gross NPAs are now 99% of the loan book and capital is negative. Nothing in the quarter moved the consolidation forward.`,
    `What changed in our numbers: the fee line (FY27E ₹1,325 cr, was ₹1,440 cr; FY28-29E ₹1,405 / 1,455 cr, was ₹1,500 / 1,560 cr) because we no longer assume fair-value gains and NSE's dividend now comes on the ~10.37 cr shares SHCIL kept after the IPO; interest income higher (₹500 / 510 / 510 cr, was ~₹450 cr) on SHCIL's deposits and the IPO cash; borrowings held at ~₹3,140 cr (IFCI repays, it cannot borrow), which cuts finance cost by ₹${Math.round(F0.interest[0] - F.interest[0])}-${Math.round(F0.interest[2] - F.interest[2])} cr a year; tax 23% (was 20%; H1 24.8%). Owners' PAT ${sp(v(F.patAttrib[0], F0.patAttrib[0]))} / ${sp(v(F.patAttrib[1], F0.patAttrib[1]))} / ${sp(v(F.patAttrib[2], F0.patAttrib[2]))}; ROE stays ~2%.`,
    `The target moves on the NSE price, not on the quarter. Each ₹100 on NSE's share price is ~₹${r1(per100)} of IFCI book per share and ~₹${r1(per100 * pb.mult)} on our target. Our own NSE call is SELL (₹1,610, 4-Nov-2026): at that price IFCI's target would be ~₹${Math.round(atNseT)}. Since our initiation IFCI fell ${Math.abs(r1(v(px, prev.price)))}% while NSE rose 12.9%, so the stock now trades at ${(px / nav).toFixed(2)}x net asset value (₹${r1(nav)} a share), down from 1.63x; the market still pays ~₹${n0(Math.round(prem / 100) * 100)} cr above it for SHCIL's franchise and the consolidation.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value * 10) / 10],
      ['Net asset value (cross-check)', 'Owners\' book at Sep-26 + NSE re-marked to the 13-Nov close', Math.round(nav * 10) / 10],
      ['Sensitivity: NSE at GAM\'s target', `NSE at ₹1,610 (GAM, 4-Nov-2026); ${pb.mult}x Sep-28E book`, Math.round(atNseT * 10) / 10],
      ['Justified P/B (cross-check)', `${jpb.mult.toFixed(2)}x Sep-27E book (ROE 3.5%, Ke ${r1(V.ke)}%)`, Math.round(jpb.value * 10) / 10],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 3.5%`, Math.round(ri.value * 10) / 10],
    ],
    text: `Method and multiple unchanged: 0.9x Sep-28E book (IFCI's own forward P/B median since Apr-2024, 1.46x, × the government financiers' move against their own medians, −38.7%; bull 1.1x, bear 0.8x). The quarter gives no reason to change the evidence behind the multiple. Sep-28E book moves to ₹${r1(pb.metric)} a share (was ₹${r1(pb0.metric)}), almost all of it the NSE re-mark from ₹1,763 to ₹1,990. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(upside))}% below the 13-Nov-2026 close of ₹${px}: ${rating}. The stock fell 1.7% on 13-Nov (BSE ₹63.30 to ₹62.23).`,
    scen: [['Bear', SC.bear.tp, '0.8x: consolidation stalls, more legacy write-offs, weaker markets cut SHCIL fees and NSE\'s dividend'], ['Base', V.tp, '0.9x Sep-28E book, NSE at ₹1,990'], ['Bull', SC.bull.tp, '1.1x: SHCIL merged into IFCI, recoveries write back provisions, SHCIL fees grow faster']],
  },
  risks: [
    `Upside: the group consolidation (SHCIL into IFCI) moves on terms that favour IFCI's holders, or the government recapitalises or sells; NSE keeps rising (each ₹100 ≈ +₹${r1(per100 * pb.mult)} on our target).`,
    'NSE price: about three-quarters of IFCI\'s book is now the NSE stake, and our own NSE view is SELL; a fall in NSE cuts the book directly.',
    'Capital: CRAR −18.42% against a 15% minimum, under the auditors\' emphasis of matter; any RBI action or a forced resolution of the legacy book.',
    'Earnings quality: fair-value losses at IFCI standalone (₹59 cr in H1), lumpy impairment swings and ~₹20 cr a quarter of Stage 3 interest booked and written off.',
    'Governance: the audit committee lacks the required independent directors pending government appointments; SHCIL\'s ₹24.41 cr securities case is before the Supreme Court.',
  ],
  estimates,
  keyFinNote: `Consolidated. Revenue = interest income plus dividends, fees and other; 'EBITDA' is the lender engine's proxy (profit after impairment, before depreciation and tax). PAT is before SHCIL's minorities (~52%); EPS and ROE are to IFCI's shareholders (FY27-29E EPS ₹${eps.map(x => x.toFixed(2)).join(' / ')}).`,
  asOfNote: 'Written with information public by the close on 13-Nov-2026: the 12-Nov-2026 results filing (standalone and consolidated results, balance sheets, cash flows, notes and the auditors\' review reports; filed after market hours), the BSE bhavcopy for 13-Nov-2026, Screener.in prices for IFCI and NSE, and GAM\'s 4-Nov-2026 NSE update. IFCI held no earnings call and issued no press release or presentation: management statements are quoted from the notes to the results. No broker covers IFCI, so there is no consensus. The filing is a scanned copy: every figure used was reconciled to the statement\'s own totals and to Screener\'s quarterly table. Price: Screener series (NSE) ₹62.21; BSE close ₹62.23.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; own ${Math.round(est.own)} vs ${act.own}; PPOP ${Math.round(est.ppop)} vs ${Math.round(act.ppop)}; rev ${Math.round(est.rev)} vs ${act.rev}; EPS chg ${chgEps.map(r1).join('/')}; NAV ${r1(nav)}; atNseT ${r1(atNseT)}; remark ${Math.round(remark)}; per100 ${r1(per100)}`);
