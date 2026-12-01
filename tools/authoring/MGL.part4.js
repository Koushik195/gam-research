// Mahanagar Gas report, part 4: Q1FY27 and momentum, earnings quality, ownership, governance, forecasts.
const X = require('./MGL.ctx');
const { C, D, F, A, AS, n0, n1, pc, b, ttmOI, liquid26, OIB, OI, ONEOFF, price, cashPs, sep, stMed } = X;
const Q = C.q1fy27, QS = Q.screener, Gd = C.guidance;
const yoy = (a, p) => `${a >= p ? '+' : '−'}${Math.abs((a / p - 1) * 100).toFixed(1)}%`;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & momentum', kicker: 'Momentum', title: 'Q1FY27: volume +7%, EBITDA −32% y/y but +32% q/q; Q2 looked harder',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'y/y'], rows: [
      ['Gas volume (mmscmd)', '4.454', '4.672', Q.mmscmd, yoy(Q.mmscmd, 4.454)],
      ['  CNG', '3.185', '3.349', Q.cng, yoy(Q.cng, 3.185)],
      ['  Domestic PNG', '0.571', '0.605', Q.dpng, yoy(Q.dpng, 0.571)],
      ['  Industrial & commercial', '0.698', '0.719', Q.ic, yoy(Q.ic, 0.698)],
      ['Revenue, consolidated, net of excise (₹ cr)', '2,083', '2,052', n0(QS.sales), yoy(QS.sales, 2083)],
      ['Net realisation (₹/scm, company)', '51.0', '48.5', n1(Q.perScm.realisation), yoy(54.35, 51.02)],
      ['Gas cost (₹/scm, company)', '32.2', '35.1', n1(Q.perScm.gasCost), yoy(39.85, 32.20)],
      ['EBITDA, consolidated (₹ cr)', '500', '258', n0(QS.ebitda), yoy(QS.ebitda, 500)],
      ['EBITDA per scm (₹, company)', '12.35 (~9.6 ex one-off)', '6.19', n1(Q.perScm.ebitda), yoy(7.91, 12.35)],
      { hl: true, cells: ['**Net profit, consolidated (₹ cr)**', '**319**', '**130**', `**${n0(QS.pat)}**`, `**${yoy(QS.pat, 319)}**`] },
      ['EPS (₹)', '32.3', '13.2', n1(QS.eps), ''],
    ], source: 'Q1FY27 and Q4FY26 presentations (volumes, per-scm figures, standalone); Screener.in (consolidated). Q1FY26 included a one-off reversal of OMC trade margins (~₹111 cr of EBITDA by our derivation).' } },
    { bullets: [
      '**Better than feared.** EBITDA per scm of ₹7.9 beat broker estimates by 27-43% (PL, BOBCAPS, MOSL): ₹5/kg of CNG hikes, I&C prices up 70-80% y/y with Brent at $95-100, little spot or Brent-linked LNG, and pool gas at $12.5-13/MMBtu.',
      '**Volume held up where supply allowed.** CNG +9.7%, homes +9.1% (a record 97,461 conversions); I&C −7.2% because supply was capped at ~80% of the previous average.',
      `**Q2 started worse.** ${C.sourcing.q2outlook}`,
      `**Capex up.** ₹350 cr in Q1; FY27 guidance raised to ₹1,500-1,800 cr; dividend of ₹30 to be maintained; borrowing if needed.`,
    ] },
    { exhibit: { type: 'table', title: 'What management has said (May-Jul 2026)', head: ['When', 'Topic', 'What was said'], wide: [2], rows: [
      ['8-May-2026 (Q4 call)', 'Volume', '"More than" FY26\'s 8.25%; could cross double digits if I&C supply recovers'],
      ['8-May-2026', 'Margin', 'Endeavour to keep EBITDA "more than ₹8 per scm" in FY27, but "very difficult" to call; volume ahead of margin as a priority'],
      ['8-May-2026', 'Capex', '~₹1,200 cr for FY27'],
      ['31-Jul-2026 (Q1 call)', 'Volume', Gd.volume],
      ['31-Jul-2026', 'Margin', Gd.ebitdaPerScm],
      ['31-Jul-2026', 'Capex and dividend', `${Gd.capex} ${Gd.dividend}`],
    ], source: 'Q4FY26 call (8-May-2026); Q1FY27 call (31-Jul-2026)' } },
    { callout: `**Why it matters:** the margin guidance has quietly moved from "more than ₹8 in FY27" (May) to "₹8-9 over the longer term" (July). Q1 was ₹7.9 in a quarter with unusually helpful Brent-linked I&C prices; Q2 lost the pool gas. We forecast FY27E EBITDA of ₹{{F.ebitda.0|num}} cr (₹${AS.build.ebitdaPerScm[0]} per scm), below the ₹1,517-1,550 cr of MOSL and BOBCAPS. Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: simple, cash-backed P&L; watch the one-off reversals and the disputes',
  blocks: [
    { bullets: [
      `**Cash conversion is strong.** Cash from operations was ${Math.round(A.cfoToPat[b])}% of net profit in FY26 (₹${n0(A.cfo[b])} cr); receivables ~20 days; customers' security deposits (₹1,110 cr) fund part of the network.`,
      `**One-offs move the trend.** Q1FY26 revenue and EBITDA included a reversal of earlier provisions for the trade-margin dispute with the oil marketing companies (~₹${ONEOFF} cr by our derivation); FY25 included ₹9 cr of interest on a tax refund and a ₹17 cr write-back of earlier tax provisions. FY26 EPS without the reversal is ~₹${n1(X.eps26Ex)} instead of ₹85.2. The trade-margin negotiation for Apr-2019 to Mar-2023 is still open (provided for).`,
      `**Other income is small and mostly treasury:** ₹120 cr in FY26 (debt-fund gains ₹70 cr, of which ₹27 cr unrealised; bank interest ₹12 cr; delayed-payment charges and other ₹37 cr) and ₹${n0(ttmOI)} cr in the year to Jun-26. We build ${AS.treasuryYield[0]}% on opening net treasury plus ₹${OIB.other.join('/')} cr of recurring items = ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr, falling as cash goes into capex.`,
      `**Contingent liabilities:** ${C.contingent}`,
      '**Related parties:** GAIL is the promoter, the largest gas supplier (APM, Henry Hub-linked LNG) and the pipeline owner; prices for APM gas are Government-set and LNG terms are contractual. Nothing in our sources suggests unfair terms, but it is the key relationship to watch.',
    ] },
    { callout: '**Accounting flag: GREEN.** Unqualified audit (Deloitte Haskins & Sells); the P&L is simple (gas bought and sold); cash conversion is high; per-scm economics are disclosed every quarter. The items to adjust for are one-offs in revenue (OMC trade margins) and unrealised fund gains in other income.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `GAIL (India) is the only promoter with ${OH.named[0][1]}%, and the Government of Maharashtra holds ${OH.named[1][1]}% (Jun-2026). Foreign portfolio investors own ${OH.categories.fii}%, domestic institutions (mutual funds and insurers) ${OH.categories.dii}% and ~1.78 lakh shareholders the public ${OH.categories.public}%. No pledges. ${OH.shift}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Holders (Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p + '%']), ['Foreign portfolio investors', OH.categories.fii + '%'], ['Domestic institutions', OH.categories.dii + '%'], ['Public and others', OH.categories.public + '%']], source: OH.src + '. Named public holders above 1% not available to us from a dated source (see gaps).' } },
  { callout: '**Our read:** a 58% free float split almost evenly between foreign and domestic institutions makes MGL one of the more liquid city gas stocks. Foreign funds sold from 34% to 23% over two years as margins fell; domestic institutions bought. GAIL has held 32.5% since 2020; the Maharashtra government\'s 10% has not moved. Neither has signalled a sale.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a well-run PSU-style utility with a new MD and chairman; disclosure is good',
  blocks: [
    { p: `Management (Sep-2026): ${C.management.map(m => `${m.name}, ${m.role}`).join('; ')}. ${D.governance.board}` },
    { verdicts: [
      ['Promoter and board', 'Adequate', 'GAIL nominees as chairman and MD; Government of Maharashtra nominee; independent directors', 'PSU-style oversight: stable, but policy goals (affordable gas, PNG drive) can come before margins.'],
      ['Management continuity', 'Watch', 'Chairman changed 1-Mar-2026, MD 30-Apr-2026, DMD Aug-2025; CFO Rajesh Patel unchanged', 'A new team took over in the middle of the gas crisis.'],
      ['Capital allocation', 'Moderate', '₹30 dividend held flat since FY24; ₹531 cr for UEPL (growing 30%+); small loss-making bets in batteries and e-3Ws', 'Core capex is sensible; diversification is the weak spot.'],
      ['Disclosure', 'Good', 'Quarterly presentation with per-scm realisation, gas cost and EBITDA; segment volumes; sourcing mix on calls', 'Among the best in Indian city gas.'],
      ['Related parties', 'Watch', 'GAIL as promoter, supplier and transporter', 'Normal for the sector; terms not disclosed in detail.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 presentations and calls' },
  ],
};

const SE = (k, i) => ({ mosl: [1517, 1927], bob: [1550, 1735] }[k][i]);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}; below the street on margins',
  blocks: [
    { p: `Revenue comes from the volume build (MMSCM +${AS.build.volumeGrowth.join('% / +')}%; realisation ${AS.build.realisationGrowth.map(pc).join(' / ')}), EBITDA from EBITDA per scm (₹${AS.build.ebitdaPerScm.join(' / ₹')}), capex of ₹${AS.capex.map(n0).join(' / ')} cr, depreciation at ${AS.depRateOnGrossBlock}% of gross block, interest of ₹${AS.interest.join(' / ₹')} cr (leases; the capex plan does not push net treasury below zero in our model, because negative working capital releases cash as revenue grows), other income built line by line, tax ${AS.taxRate[0]}% and a payout that keeps the dividend at ~₹30-34 a share. Net treasury (engine basis, incl. associates and net of leases) falls from ₹${n0(X.tre0)} cr to ₹{{F.treasury.0|num}} cr at Mar-27. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM FY27E', 'GAM FY28E', 'MOSL (1-Aug)', 'BOBCAPS (31-Jul)', 'PL (1-Aug)', 'Emkay (1-Aug)'], rows: [
      ['EBITDA per scm (₹)', String(AS.build.ebitdaPerScm[0]), String(AS.build.ebitdaPerScm[1]), '8.3 / 9.7', '–', '8.0 / 8.4', '–'],
      ['EBITDA (₹ cr)', '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', `${n0(SE('mosl', 0))} / ${n0(SE('mosl', 1))}`, `${n0(SE('bob', 0))} / ${n0(SE('bob', 1))}`, '~1,400 / ~1,700', '–'],
      { hl: true, cells: ['**EPS (₹)**', '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', '89.8 / 120.0 (from adj. PAT)', '93.0 / 102.8', '82.9 / 104.5', '75.9 / 87.6'] },
    ], source: 'Broker notes as cited in deep.json (FY27E / FY28E); GAM Research' } },
    { callout: `Our FY28E EPS of ₹{{F.eps.1|n1}} is close to Emkay's and ${Math.round((1 - F.eps[1] / 102.8) * 100)}-${Math.round((1 - F.eps[1] / 120.0) * 100)}% below BOBCAPS, PL and MOSL, because our FY28E EBITDA is lower (₹{{F.ebitda.1|num}} cr vs ₹1,700-1,927 cr: volume growth of 9% against PL's 11.2%, and ₹${AS.build.ebitdaPerScm[1]} per scm against MOSL's ₹9.7) and because we earn less treasury income as cash goes into capex and charge more depreciation (the engine depreciates capex as it is spent). EPS falls ~${Math.round((1 - F.eps[0] / 85.16) * 100)}% in FY27E and grows ~${Math.round((Math.sqrt(F.eps[2] / F.eps[0]) - 1) * 100)}% a year to FY29E: FY29E EPS of ₹{{F.eps.2|n1}} is still ~${Math.round((1 - F.eps[2] / 130.06) * 100)}% below FY24's ₹130. At ₹${n0(price)} the stock trades at ~${Math.round(price / sep(F.eps))}x Sep-28E EPS with ~₹${Math.round(cashPs)} a share of liquid funds.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
