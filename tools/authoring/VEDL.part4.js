// VEDL report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./VEDL.ctx');
const { C, D, F, AS, SQ, n0, n1, n2, pc, price, Q1, FY26, seg, ST } = X;
const G = C.guidance, R = C.regulatory;
const nu = ST.find(s => /Nuvama/.test(s.broker));

const guidance = {
  id: 'guidance', nav: 'Guidance & Q1FY27', kicker: 'Q1FY27 and guidance', title: `Q1FY27: EBITDA ₹${n0(Q1.ebitda)} cr at a 57% margin; owners' continuing EPS ₹${Q1.epsCont}`,
  blocks: [
    { p: `The first quarter as demerged Vedanta: revenue ₹${n0(Q1.revenue)} cr plus ₹${n0(Q1.otherOpIncome)} cr of other operating income, EBITDA ₹${n0(Q1.ebitda)} cr (Zinc India ₹${n0(SQ.at(-1).zincEbitda)} cr), finance cost ₹${n0(Q1.finance)} cr, depreciation ₹${n0(Q1.dep)} cr, profit before tax ₹${n0(Q1.pbt)} cr and continuing profit ₹${n0(Q1.pat)} cr, of which ₹${n0(Q1.ownersCont)} cr (EPS ₹${Q1.epsCont}) to Vedanta's shareholders. The reported total (₹7,918 cr; EPS ₹14.02) adds April's profit of the demerged businesses (₹${n0(Q1.patDisc)} cr). Net debt fell from ₹${n0(Q1.netDebtMar26)} cr to ₹${n0(Q1.netDebt)} cr. Dividends paid in the quarter were ₹1,307 cr in the net-debt bridge (the deck does not split them between Vedanta's and HZL's minorities).` },
    { exhibit: { type: 'table', title: 'What management guided and what we use', head: ['Item', 'Guidance', 'GAM FY27E', 'GAM FY28E'], wide: [1], rows: [
      ['Capex (Vedanta Ltd)', 'FY27 ~₹7,000 cr growth + ~₹4,000 cr maintenance', `₹${n0(AS.capex[0])} cr`, `₹${n0(AS.capex[1])} cr`],
      ['Zinc International', 'Gamsberg Phase 2 ramp-up 12-18 months to ~450 ktpa; "immediate goal" 300 kt; cost US$1,200/t at full rate', `${AS.ziBuild.kt[0]} kt; ₹${n0(seg('zi').adjEbitda[0])} cr`, `${AS.ziBuild.kt[1]} kt; ₹${n0(seg('zi').adjEbitda[1])} cr`],
      ['Copper', 'Margin from ~1% to "at least 5%" in FY27 (lower brand fee)', `${AS.segments.find(s => s.key === 'cu').marginPct[0]}%`, `${AS.segments.find(s => s.key === 'cu').marginPct[1]}%`],
      ['Tax', 'Normalised effective rate 26%', '26% + minorities', '26% + minorities'],
      ['Dividend', 'Model a 3-5% yield on each group company\'s market value', `₹${n1(F.dps[0])} a share`, `₹${n1(F.dps[1])} a share`],
      ['Group EBITDA aspiration', G.ebitdaGoal, '–', '–'],
    ], source: 'Vedanta Q4FY26 and Q1FY27 calls and presentations (29-Apr and 30-Jul-2026); GAM Research' } },
    { callout: `**Sensitivities (management):** ${G.sensitivity}` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean operating numbers, constructed history, a pro-forma balance sheet (AMBER)',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['History', 'Only FY26 and quarters from Q1FY26 are re-presented for continuing operations; earlier years are the old group', 'AMBER'],
      ['Interest', `FY26 finance cost (₹${n0(FY26.finance)} cr) is the 30-Apr-2026 debt split applied backwards`, 'AMBER'],
      ['Discontinued profit', `Screener books the demerged businesses' profit (FY26 ₹${n0(FY26.patDisc)} cr; Q1FY27 ₹${n0(Q1.patDisc)} cr) in other income; we remove it`, 'AMBER'],
      ['Balance sheet', 'Mar-26 is pro forma in our model: held-for-distribution assets and liabilities removed with an estimated owners/minorities split', 'AMBER'],
      ['Minorities', `HZL's 39.29% took most of FY26's ₹${n0(FY26.nciCont)} cr of continuing minorities; our EPS is after them (tax line)`, 'GREEN'],
      ['Exceptional items', 'FY26 continuing +₹20 cr (state levies, labour codes); Q1FY27 nil', 'GREEN'],
      ['Related parties', 'Brand fee 3% of revenue (copper 0.75%) to the Vedanta group to 2038; group management and brand fees ₹3,789 cr in FY26', 'AMBER'],
      ['Auditor', 'FY26 audit unmodified (S.R. Batliboi); Q1FY27 review unmodified (MSKA, new auditor) with emphasis on the short-seller and ED notes', 'AMBER'],
    ], source: 'Vedanta AR FY26 (19-Jun-2026); Q1FY27 results notes 3-8 (30-Jul-2026); Screener.in; GAM Research' } },
    { callout: '**Verdict: AMBER.** Nothing in the numbers looks flattered: HZL\'s profits are audited and visible in its own accounts. The amber is about construction: one comparable year, allocated interest, a pro-forma balance sheet we had to build, and an auditor change in the first quarter.' },
  ],
};

const ownership = base => ({ ...base, title: 'Ownership: Vedanta Resources 54.7% and selling down; LIC the largest outside holder',
  blocks: [
    { p: `At Jun-2026 promoters held 54.72% (56.38% at Mar-2026), foreign investors 15.78%, Indian institutions 10.83% and the public 18.45%, among ~26 lakh shareholders. At Mar-2026 the named promoter holders were Twin Star Holdings (40.02%), Vedanta Holdings Mauritius II (12.60%) and Vedanta Holdings Mauritius (2.74%); LIC held 4.73%. ${D.ownership.change} ${C.parent.note}` },
    ...base.blocks,
    { callout: '**So what:** control and cash needs sit with Vedanta Resources, which needs ~US$0.4 bn in the rest of FY27, ~US$1 bn in FY28 and ~US$0.7 bn in FY29 and funds them from brand fees and dividends. That supports a high payout from Vedanta, and it also means more stake sales are possible: VRL sold 1.7% of Vedanta in Q1FY27 and, through Vedanta, ~4% of HZL in FY25-26.' },
  ] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: good mining operators, a leveraged parent, and an open ED search (RED)',
  blocks: [
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'What we see', 'Score'], wide: [1], rows: [
      ['Operators', 'HZL is run as a separate listed company (record Q1FY27 output, cost US$851/t); Gamsberg Phase 2 charged first ore in Aug-2026', 'GREEN'],
      ['Promoter and parent', `${D.governance.board} VRL's net debt is ~US$4.8 bn; it sold 1.7% of Vedanta in Q1FY27.`, 'AMBER'],
      ['Related parties', D.governance.relatedParty, 'RED'],
      ['Regulators', 'The results (note 8(b)) say the Enforcement Directorate "conducted a search and seizure operation under the Foreign Exchange Management Act, 1999, at the premises of the Company and one of its subsidiary from 1 June 2026 to 3 June 2026"; no further communication since. Separately, SEBI communicated observations on HZL\'s related-party transactions that "pertained to approvals and disclosure aspects and did not result in any financial penalty" (note 8(a)). No finding has been made in the ED matter.', 'RED'],
      ['Short-seller reports', 'The FY26 accounts say a short seller "published reports alleging certain matters against some of the Vedanta Group entities including the Company"; management calls the allegations baseless. Nothing has been established.', 'AMBER'],
      ['Pledge', D.governance.pledge, 'AMBER'],
      ['Auditor', D.governance.auditor, 'GREEN'],
      ['Track record', D.governance.track, 'AMBER'],
      { hl: true, cells: ['**Overall**', '**Related-party payments to a leveraged parent and an open FEMA search outweigh the quality of the operators**', '**RED**'] },
    ], source: 'Vedanta AR FY26 (19-Jun-2026); Q1FY27 results note 8 and review report, presentation and call (30-Jul-2026); GAM Research' } },
    { callout: '**Verdict: RED.** We do not apply a separate governance discount: the house rule takes the holding-company discount from Vedanta\'s own trading, and that discount already widened from ~18-23% in May-June to ~33% by 30-Sep, as the ED search (1-3 Jun), the SEBI observations and VRL\'s stake sale became known. A resolution of the ED matter with no finding would be the clearest reason for it to narrow.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} in FY27E, ₹{{F.eps.1|n1}} in FY28E as zinc and silver ease; no street EPS is published',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (₹ crore unless stated)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['LME zinc (US$/t)', '2,970', ...AS.ziBuild.lme.map(n0)],
      ['EBITDA: Zinc India (HZL model)', n0(X.SA.at(-1).zincEbitda), ...seg('zinc').adjEbitda.map(n0)],
      ['EBITDA: Zinc International', n0(X.SA.at(-1).ziEbitda), ...seg('zi').adjEbitda.map(n0)],
      ['EBITDA: Copper + others', n0(X.SA.at(-1).cuEbitda + X.SA.at(-1).othEbitda), ...seg('cu').adjEbitda.map((v, i) => n0(v + seg('oth').adjEbitda[i]))],
      ['Revenue', '{{A.sales.0|num}}', '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['EBITDA (Screener basis)', '{{A.ebitda.0|num}}', '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['Tax + minorities (% of PBT)', `${n1((FY26.tax + FY26.nciCont) / FY26.pbt * 100)}%`, ...AS.taxRate.map(v => `${n1(v)}%`)],
      ['Net profit to owners', '{{A.pat.0|num}}', '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', '**{{A.eps.0|n1}}**', '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', '**{{F.eps.2|n1}}**'] },
      ['DPS (₹)', '–', '{{F.dps.0|n1}}', '{{F.dps.1|n1}}', '{{F.dps.2|n1}}'],
    ], source: 'Vedanta results (FY26 continuing; Screener basis); GAM Research' } },
    { callout: `**Against the street:** no broker EPS for demerged Vedanta was published in the notes we could read by 30-Sep-2026. Nuvama (${nu.date}) assumes ${nu.thesis.split(';')[0].toLowerCase()} against our US$3,725 / 3,300 and US$64 / 60, and puts the stock at 3.1x / 2.9x FY27-28E EV/EBITDA. Emkay cut FY28-29E EBITDA 4% on silver at US$60/oz, the level we also use. The debate is the discount, not earnings: HZL's numbers are public and broadly agreed.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
