// Max Financial Services report, part B-3: life insurance and its valuation, tailwind test, Axis Max Life, the structure question.
const X = require('./MFSL.ctx');
const { C, n0, n1, n2, price, sh, all, now, peerMed, peerMove, sectorMove, PS, sNow, evJun26, evJun27, G, tpAt, derived, chg, up } = X;
const K = C.annualKpis, NM = { HDFCLIFE: 'HDFC Life', SBILIFE: 'SBI Life', ICICIPRULI: 'ICICI Pru Life' };
const EVR = C.ev, evAt = d => EVR.find(r => r.date === d).ev;
const growth = [['FY22', '2021-03-31', '2022-03-31', 0], ['FY23', '2022-03-31', '2023-03-31', 0], ['FY24', '2023-03-31', '2024-03-31', 0], ['FY25', '2024-03-31', '2025-03-31', 1612], ['FY26', '2025-03-31', '2026-03-31', 0]].map(([fy, a, b, cap]) => [fy, (evAt(b) - cap) / evAt(a) * 100 - 100]);

const industry = {
  id: 'industry', nav: 'Life insurance and P/EV', kicker: 'Industry', title: 'Life insurers are valued on embedded value, and the listed ones de-rated hard in 2026',
  blocks: [
    { p: '**How a life insurer is valued.** Embedded value (EV) is the insurer\'s net worth plus the present value of future profit on policies already sold, after the cost of the capital locked in to back them. Each year EV grows by the value of new business written (VNB), the unwinding of the discount on existing business, and gains or losses when experience differs from assumptions. The market prices insurers as a multiple of EV (P/EV): above 1x when it expects new business to keep adding value. The "appraisal value" some brokers use is EV plus a multiple of next year\'s VNB, which comes to the same thing.' },
    { p: `**What happened in 2025-26.** Three regulatory changes hit the sector: the GST exemption on individual life premiums (insurers lost the input-tax credit on commissions and costs), new labour codes, and a draft on commissions and expenses of management (brokers cite caps falling to 15% of premium by FY29 and 12.5% by FY32, against about 23% at Axis Max Life in FY26). Ind AS 117 accounting applies from April 2027 and risk-based capital is expected. The listed insurers\' P/EV fell to far below their history: on ${X.ASOF_TXT}, ${PS.map((k, i) => `${NM[k]} ${n2(now.pp[i])}x against a ${n2(peerMed[i])}x median since 2021 (${chg(peerMove[i] * 100)})`).join(', ')}.` },
    { exhibit: { type: 'table', title: 'The listed private life insurers on 30-Sep-2026 (price ÷ last published EV)', head: ['Insurer', 'Close (₹)', 'EV used', 'P/EV now', 'Median since Jun-2021', 'Move'], rows: PS.map((k, i) => [NM[k], n1(X.D.holdcoHistory.asOf[i + 1]), k === 'ICICIPRULI' ? 'Mar-26' : 'Jun-26', `${n2(now.pp[i])}x`, `${n2(peerMed[i])}x`, chg(peerMove[i] * 100)]).concat([[{ hl: true, cells: ['**Median**', '', '', `**${n2(now.ppm)}x**`, '', `**${chg(sectorMove * 100)}**`] }][0]]), source: 'NSE closes 30-Sep-2026; EV from company disclosures (ICICI Pru discloses only March and September); 22 quarter-end points; GAM Research. LIC excluded (listed 2022, state-owned)' } },
    { callout: '**What this means here:** the market now pays about 1.7x EV for a large private insurer, not the 2.7-3.1x of 2021-24. Brokers still value Axis Max Life at about 2.0x forward EV. That gap, more than anything specific to MFSL, is why our target is below theirs.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the insurance tailwind reach MFSL\'s shareholders? Through EV growth, yes; through cash, no',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Channel', 'Does it reach MFSL?', 'Evidence'], wide: [2], rows: [
      ['Growth in new business', '**Yes, through EV**', `APE ₹4,957 cr (FY21) → ₹10,502 cr (FY26); VNB ₹1,249 cr → ₹2,647 cr; EV +${n1(growth.reduce((s, g) => s + g[1], 0) / growth.length)}% a year before new capital`],
      ['Protection and annuity mix', 'Yes, through margin', 'Protection 25% of Q1FY27 new business (23% a year earlier); VNB margin 23.2% vs 20.1%'],
      ['Cash to MFSL', '**Hardly**', 'Axis Max Life paid MFSL ₹14 cr in FY26; MFSL pays no dividend'],
      ['Regulation (GST, expense caps, commissions)', 'Against', 'FY26 EV hit ₹310 cr; expense caps would force lower commissions or costs'],
      ['Interest rates', 'Both ways', '~70% of the Q1FY27 margin gain came from the yield curve; EV is market-consistent, so rate moves flow straight in'],
    ], source: 'MFSL investor presentations FY21-Q1FY27; Q1FY27 call transcript; FY26 results' } },
    { callout: '**Verdict:** the growth reaches MFSL as a rising EV per share, not as cash. Whether shareholders capture it depends on two things the tailwind does not fix: the multiple the market pays for life insurers, and whether the holdco layer is removed.' },
  ],
};

const insurer = {
  id: 'insurer', nav: 'Axis Max Life', kicker: 'The asset', title: `Axis Max Life: VNB up 2.1x in five years, EV ₹${n0(evJun26)} cr, margins off their FY23 peak`,
  blocks: [
    { exhibit: { type: 'table', title: 'Axis Max Life, key numbers (₹ crore)', head: ['', ...K.map(k => k.fy), 'Q1FY27'], rows: [
      ['APE (new business, annualised)', ...K.map(k => n0(k.ape)), n0(1922)], ['VNB', ...K.map(k => n0(k.vnb)), '446'], ['VNB margin', ...K.map(k => `${n1(k.vnbMargin)}%`), '23.2%'],
      ['Operating return on EV', ...K.map(k => `${n1(k.opRoev)}%`), '14.9% (annualised)'], ['EV at period end', ...K.map(k => n0(evAt(`20${k.fy.slice(2)}-03-31`))), n0(evJun26)],
    ], source: 'MFSL investor presentations FY20-Q1FY27 (APE = total APE excluding group term; Individual APE before FY24); GAM Research' } },
    { exhibit: { type: 'table', title: 'EV growth by year, before new capital', head: ['', ...growth.map(g => g[0])], rows: [['EV growth', ...growth.map(g => `${n1(g[1])}%`)]], source: 'MFSL investor presentations; FY25 excludes Axis\'s ₹1,612 cr. FY26 after ₹310 cr GST and labour-code hit and ₹714 cr of other non-operating losses' } },
    { p: `We do not build an insurer model. For the 12-month target we roll EV forward one year at **${n0(G * 100)}%** (₹${n0(evJun26)} cr at June 2026 to ₹${n0(evJun27)} cr at June 2027, the EV the market will know at our target date), a little below the five-year average and the 17.7-18.9% the brokers we read expect for FY28E. We assume no dividend out and no new capital in; new Axis capital would add to EV but lower MFSL\'s share by about the same value.` },
    { callout: '**What we like and what worries us.** The franchise is good: steady 15-20% APE growth, a balanced product mix and a strong bank partner. But the margin is lower than in FY23, part of the latest gain is the yield curve, 13-month persistency fell to 83% in Q1FY27, and the expense caps under discussion would cut deep into a cost ratio of about 23%.' },
  ],
};

const structure = {
  id: 'structure', nav: 'Merger and Axis', kicker: 'The structure', title: 'The structure question: a merger could remove the holdco discount, Axis wants more of the insurer',
  blocks: [
    { p: 'For a decade the listed company has owned the insurer through a layer the market discounts. The December 2025 amendment to the insurance laws allows a non-insurer to merge into an insurer, and on 28-Jan-2026 MFSL\'s board approved in principle merging MFSL into Axis Max Life, so that MFSL shareholders would hold listed Axis Max Life shares directly. The Axis entities gave an in-principle no-objection. Fall-backs agreed with Axis include a swap of their Axis Max Life shares into MFSL, an IPO notice, or an exit at a DCF-based fair value.' },
    { exhibit: { type: 'table', title: 'What has to happen, and what is known by 30-Sep-2026', head: ['Step', 'Status on 30-Sep-2026'], wide: [1], rows: [
      ['Scheme of amalgamation filed', 'Not yet; management was consulting shareholders (Q1FY27 call)'], ['Swap ratio', 'Not set; management expects a "simple look-through" ratio'], ['IRDAI, NCLT, shareholders', '6-12 months after filing, per management'], ['Axis Bank stake', '19.99%; "always keen" to reach 30%, evaluating after a banking-regulation change'],
    ], source: 'MFSL FY26 results notes 5-8 (12-May-2026); Q1FY27 call transcript (filed 20-Aug-2026)' } },
    { callout: `**How we treat it.** We do not assume the merger. If it closes on look-through terms, MFSL holders own Axis Max Life at whatever P/EV the market pays for a listed insurer: at today's peer median that is ₹${n0(tpAt({ d: 0 }))} a share on Jun-27E EV (${chg(up(tpAt({ d: 0 })))}), a HOLD, not a BUY. The merger removes the discount; it does not lift the sector multiple.` },
  ],
};
module.exports = { industry, tailwind, insurer, structure };
