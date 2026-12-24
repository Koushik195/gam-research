// VAML report, part 4: guidance, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./VAML.ctx');
const { C, D, F, AS, SQ, n0, n1, n2, pc, price, Q1, FY26, BLD, usdT, fees, ST, withE, medE28, withEps, medEps28, seg } = X;
const B = AS.alBuild;

const guidance = {
  id: 'guidance', nav: 'Guidance & Q1FY27', kicker: 'Q1FY27 and guidance', title: 'Q1FY27: record EBITDA of ₹10,499 cr at US$1,804/t; guidance is volume and cost, not price',
  blocks: [
    { p: `The first quarter as a listed company: revenue ₹${n0(Q1.revenue)} cr (+45% y/y), EBITDA ₹${n0(Q1.ebitda)} cr (+134%), a 50% margin, profit ₹${n0(Q1.pat)} cr of which ₹${n0(Q1.patOwners)} cr to VAML shareholders (EPS ₹${Q1.eps}). The bridge from Q1FY26 (₹4,479 cr) is mostly the market: LME +₹3,923 cr, rupee +₹1,485 cr, input inflation −₹368 cr; volume added ₹184 cr and cost and marketing ₹884 cr. Net debt fell ₹3,481 cr in the quarter to ₹29,532 cr (0.9x), and the board declared a first interim dividend of ₹8.` },
    { exhibit: { type: 'table', title: 'What management guided (30-Jul-2026) and what we use', head: ['Item', 'Guidance', 'GAM FY27E', 'GAM FY28E'], wide: [1], rows: [
      ['Aluminium production', '2.6-2.7 Mt (FY27)', `${n0(BLD.kt[0])} kt`, `${n0(BLD.kt[1])} kt`],
      ['BALCO new potline', '~260-270 kt in FY27, +~190 kt in FY28', `BALCO ${n0(B.balcoKt[0])} kt`, `BALCO ${n0(B.balcoKt[1])} kt`],
      ['Alumina', '4.0-4.1 Mt', '–', '–'],
      ['Hot-metal cost', 'US$1,650-1,700/t; then −US$175-200 in 3-4 quarters', '~US$1,690 (implied)', '~US$1,600 (half the cut)'],
      ['LME', 'Not guided; 28% of rest of FY27 hedged at US$3,062 (Q2: 270 kt at US$2,830)', 'US$3,280', 'US$3,000'],
      ['EBITDA per tonne (company)', '–', `US$${n0(usdT[0])}`, `US$${n0(usdT[1])}`],
      ['Capex', 'FY27 ~₹5,000 cr growth + ~₹2,000 cr maintenance; FY28 ₹3,500-4,000 cr growth', `₹${n0(AS.capex[0])} cr`, `₹${n0(AS.capex[1])} cr`],
      ['Dividend', '3-5% yield; ~half of group dividends from VAML', `₹${n1(F.dps[0])} a share`, `₹${n1(F.dps[1])} a share`],
    ], source: 'VAML Q1FY27 presentation and call (30-Jul-2026); GAM Research' } },
    { callout: '**Our read:** guidance is about what VAML controls (volume, cost, capex). The quarter\'s record was mostly LME and the rupee. Q2FY27 will be weaker: 270 kt hedged at US$2,830 against LME ~US$3,250, planned power-plant shutdowns, and a lower premium.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean operating numbers, constructed history (AMBER)',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['History', 'FY26 and the comparative quarters are carve-out figures re-presented as if the demerger and the BALCO purchase happened on 1-Apr-2025 (common-control pooling); there are no audited VAML accounts before FY27', 'AMBER'],
      ['Interest', 'FY26 finance cost (₹3,905 cr) is Vedanta\'s interest allocated on the 30-Apr-2026 debt split, not a history of VAML\'s own borrowing', 'AMBER'],
      ['Exceptional items', 'FY26: ₹393 cr (₹349 cr CWIP write-off in Q4FY26, labour codes); Q1FY27 nil', 'GREEN'],
      ['Hedging', 'Strategic hedges cost US$352/t in Q1FY27 (inside revenue); 28% of the rest of FY27 hedged', 'AMBER'],
      ['Minorities', `BALCO's 49% took ₹${n0(FY26.minority)} cr of FY26 profit; our EPS is after minorities (tax line carries them)`, 'GREEN'],
      ['Related parties', `Brand fee 3% of revenue to the Vedanta group to 2038 (~₹${n0(fees[0])} cr in FY27E)`, 'AMBER'],
      ['BALCO consideration', '₹22,180 cr of 0.1% compulsorily convertible debentures issued to Vedanta on 30-Apr-2026; settlement not described in the results', 'AMBER'],
      ['Data', 'Screener omits the Dec-2025 quarter (we derive it) and has no gross-block split; company and Screener EBITDA differ by ₹200-350 cr a year (classification)', 'AMBER'],
    ], source: 'VAML Q1FY27 results notes 3-12 (30-Jul-2026); presentation and call; Screener.in' } },
    { callout: '**Verdict: AMBER.** Nothing suggests the operating numbers are flattered: cash conversion was strong (₹8,765 cr from operations in Q1FY27 against ₹10,499 cr of EBITDA) and net debt fell. The amber is about what is missing: a real history, a disclosed answer on the BALCO debentures, and the size of related-party flows to the promoter.' },
  ],
};

const ownership = base => ({ ...base, title: 'Ownership: Vedanta Resources 56.4% (no pledge, but tied to its lenders); LIC the largest outside holder',
  blocks: [
    { p: `At Jun-2026 promoters held 56.38% (Twin Star Holdings 40.02%, Vedanta Holdings Mauritius II 12.60%, Vedanta Holdings Mauritius 2.75%, Welter Trading 0.98%), foreign investors 12.55%, Indian institutions 13.90% (LIC 4.55%, ICICI Prudential Multicap 1.82%) and the public the rest (~21 lakh shareholders in all): a mirror of Vedanta Ltd's register on the record date. ${D.ownership.encumbrance}` },
    ...base.blocks,
    { callout: '**So what:** control and cash needs sit with Vedanta Resources, which services ~US$4.5 bn of its own debt from the listed companies\' dividends and brand fees. That supports a high payout from VAML, and it also means VAML\'s capital allocation will be set with the parent\'s needs in mind.' },
  ] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: capable operators inside a group with a long record of related-party flows',
  blocks: [
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'What we see', 'Score'], wide: [1], rows: [
      ['Operators', `CEO Rajesh Kumar and CFO Anup Agarwal ran the aluminium business inside Vedanta; costs down ~US$600/t since FY23 and BALCO's potline on plan`, 'GREEN'],
      ['Promoter and parent', D.governance.board + ' Vedanta Resources\' facility bars security over VAML shares and requires it to keep 50.1%.', 'AMBER'],
      ['Related parties', D.governance.relatedParty, 'RED'],
      ['Capital allocation', 'Dividends guided as a yield target for the group; a 3 Mtpa smelter (~US$7.5 bn at BALCO\'s cost) is being planned before the mines are running', 'AMBER'],
      ['Disclosure', 'Good operating disclosure (cost bridges, hedges, entity EBITDA); thin on the carve-out balance sheet and the BALCO debentures', 'AMBER'],
      ['Auditor', D.governance.auditor, 'GREEN'],
      ['Track record', D.governance.track, 'AMBER'],
    ], source: 'VAML results, presentation and call (30-Jul-2026); Vedanta Resources disclosure (22-Jul-2026); GAM Research' } },
    { callout: '**Verdict:** good managers of a good asset, governed by a parent whose priorities include its own balance sheet. We do not apply a governance discount to the multiple (the house rule derives it from the stock\'s own trading), but it is why we would not pay the street\'s 7x.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts vs the street: EPS in line for FY27E, a little below for FY28E on LME US$3,000',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (₹ crore unless stated)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Aluminium production (kt)', '2,456', ...BLD.kt.map(n0)], ['LME (US$/t)', '2,775', ...B.lme.map(n0)], ['EBITDA per tonne (US$, company)', '1,175', ...usdT.map(n0)],
      ['Revenue', '{{A.sales.0|num}}', '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['EBITDA (Screener basis)', '{{A.ebitda.0|num}}', '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['Net profit to owners', '{{A.pat.0|num}}', '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', '**{{A.eps.0|n1}}**', '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', '**{{F.eps.2|n1}}**'] },
      ['DPS (₹)', '–', '{{F.dps.0|n1}}', '{{F.dps.1|n1}}', '{{F.dps.2|n1}}'],
      ['Net cash (negative = net debt)', `(${n0(X.A.netDebt[0])})`, '{{F.treasury.0|num}}', '{{F.treasury.1|num}}', '{{F.treasury.2|num}}'],
    ], source: 'VAML results (FY26 re-presented; Screener basis); GAM Research' } },
    { exhibit: { type: 'table', title: 'Against the street (notes standing on 30-Sep-2026)', head: ['Broker', 'Date', 'FY27E EBITDA', 'FY28E EBITDA', 'FY27E EPS', 'FY28E EPS', 'LME assumed'], rows: [
      ...ST.filter(s => s.ebitda || s.eps).map(s => [s.broker, s.date.slice(8) + '-' + ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep'][+s.date.slice(5, 7) - 1], s.ebitda?.FY27E ? n0(s.ebitda.FY27E) : '–', s.ebitda?.FY28E ? n0(s.ebitda.FY28E) : '–', s.eps?.FY27E ?? '–', s.eps?.FY28E ?? '–', /Emkay/.test(s.broker) ? 'US$3,250 / 3,100' : /Nuvama/.test(s.broker) ? 'US$3,200 / 3,000' : /ICICI Direct/.test(s.broker) ? 'US$3,100 (FY28)' : '–']),
      { hl: true, cells: ['**GAM Research**', '30-Sep', '**{{F.ebitda.0|num}}**', '**{{F.ebitda.1|num}}**', '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', '**US$3,280 / 3,000**'] },
    ], source: 'Emkay (1-Jul-2026), ICICI Direct (23-Jul-2026) PDFs; Nuvama and ICICI Securities via Business Today and Trendlyne' } },
    { callout: `**Where we differ:** our FY28E EBITDA (₹{{F.ebitda.1|num}} cr) is ~${pc((F.ebitda[1] / medE28 - 1) * 100)} against the median of the four brokers who publish it (₹${n0(medE28)} cr) because we use LME US$3,000 (most use US$3,000-3,100) and bank only half the cost cut. Our FY28E EPS of ₹{{F.eps.1|n1}} is ${pc((F.eps[1] / medEps28 - 1) * 100)} against Emkay and ICICI Direct (median ₹${n1(medEps28)}). Earnings are not the debate; the multiple is.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
