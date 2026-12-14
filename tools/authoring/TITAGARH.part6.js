// TITAGARH report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./TITAGARH.ctx');
const { ruleText } = require('../../src/ratings');
const { C, F, V, A, n0, n1, price, shares, OWN, MULT, ALT, altTp, tpAt, epsSep, rating, buyBelow, sellAbove, b, mv, medTp, BL, exEps, fwd27, fwdNow } = X;
const peMult = MULT.base, obEnd = C.orderBook.history.at(-1)[1];
const r10 = v => Math.round(v / 10) * 10;
const tx = 0.74, sepOf = k => (BL.FY28E[k] + BL.FY29E[k]) / 2, sepSales = (F.sales[1] + F.sales[2]) / 2, sepMg = (F.ebitdaMargin[1] + F.ebitdaMargin[2]) / 2 / 100;
const epsPerPt = sepSales * 0.01 * tx / shares; // 1 point of EBITDA margin on Sep-28E revenue
const prsSlip = sepOf('prs') - (BL.FY27E.prs + BL.FY28E.prs) / 2, epsSlip = prsSlip * sepMg * tx / shares; // passenger ramp one year late
const epsFrt = 500 * sepMg * tx / shares; // each ₹500 cr of freight revenue
const at = e => n0(r10((epsSep.base - e) * peMult));

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a real order book, a demanding multiple, and a company that has missed volume targets before',
  blocks: [
    { callout: `**What you are buying:** India's largest private wagon maker with a ₹${n0(obEnd)} cr standalone order book (4x FY26 revenue, 81% passenger), one of the few Indian plants that can build metro cars in stainless steel and aluminium, and a share of 80 Vande Bharat sleeper trains with 35 years of maintenance. Firema, which cost ~₹297 cr in FY25-26, is closed. Also a business with state buyers, fixed prices, segment margins of 12-14% in FY26 and growth that uses cash.` },
    { callout: `**What you are paying:** ${n1(fwd27)}x our FY27E and ${n1(fwdNow)}x FY28E EPS. On the house method the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating}, against the street's median of ₹${n0(medTp)}. The target needs both the earnings (Sep-28E EPS ₹${n1(epsSep.base)} against ₹${n1(exEps[2026])} in FY26 before one-offs) and a ${peMult}x multiple. Free cash flow does not support it yet: our DCF is ₹${n0(r10(mv('dcf').value))}.` },
    { exhibit: { type: 'table', title: 'What would make us more confident', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['45-50 coaches in a quarter, as guided', 'Medium', 'Q2FY27 results (due by mid-November 2026); Q1FY27 delivered 30'],
      ['Large Railways wagon tender awarded', 'Medium', 'Tender award, Titagarh\'s share and price; wagon output back above 650 a month'],
      ['First Vande Bharat sleeper accepted, then series production', 'Medium', 'Prototype in Q3-Q4 FY27; monthly output in FY28'],
      ['Working capital back toward 30 days (freight) and 75 days (passenger)', 'Medium', 'Sep-2026 and Mar-2027 balance sheets (107 days in FY26)'],
      ['Forged-wheel JV invoicing and profitable', 'Medium', 'Share of JV result (FY26: −₹17 cr)'],
    ], source: 'GAM Research; Q4FY26 and Q1FY27 calls' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact on our numbers'], wide: [2], rows: [
      ['Passenger ramp slips a year (it missed FY26\'s target: 63 coaches against 100-120)', 'Medium', `~₹${n0(prsSlip)} cr less Sep-28E revenue, ~₹${n1(epsSlip)} of EPS; at ${peMult}x the target falls to ~₹${at(epsSlip)}`],
      ['No large wagon tender in FY27', 'Medium', `Each ₹500 cr of freight revenue is ~₹${n1(epsFrt)} of EPS (~₹${n0(r10(epsFrt * peMult))} a share); we assume ₹${n0(sepOf('frs'))} cr for Sep-28E`],
      ['First-of-kind trains cost more than tendered', 'Medium', `Each point of margin is ~₹${n1(epsPerPt)} of EPS (~₹${n0(r10(epsPerPt * peMult))} a share)`],
      ['The multiple falls to the street\'s lower end (25x)', 'Medium', `₹${n0(tpAt(25))} on our Sep-28E EPS`],
      ['Capex and working capital outrun cash', 'Medium', `Net debt ~₹${n0(-F.treasury[2])} cr by Mar-2029 in our model; more equity is possible, as in FY24`],
      ['Another costly venture after Firema', 'Low-Medium', 'Falta shipyard (~₹610 cr) needs outside investors; watch parent guarantees'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating holds up to ~₹${n0(buyBelow)}.** Between that and ~₹${n0(sellAbove)} it would be a HOLD on today's numbers, above it a SELL.`,
      `**How sure are we?** Less than the upside suggests. The multiple rests on a three-and-a-half-year history that includes the 2024 railway rally; the longer window gives ₹${n0(altTp.since21)} (HOLD). The bear case is {{scen.bear.tp|inr}} ({{scen.bear.upside|chg}}). We would size the position for a stock whose result depends on quarterly coach deliveries.`,
      `**What would change our mind:** fewer than ~40 coaches a quarter in H2FY27, or an FY27 that ends without a Railways wagon tender. Either would cut our FY28E EPS of ₹${n1(F.eps[1])}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Standalone order book, Jun-2026', v: `₹${n0(obEnd)} cr`, d: '4x FY26 revenue; 81% passenger' },
      { k: 'Coaches delivered', v: '12 → 63 → 30', d: 'FY25, FY26, Q1FY27; FY27 target ~200' },
      { k: 'EPS before one-offs, FY26', v: `₹${n1(exEps[2026])}`, d: `reported ₹${n1(A.eps[b])}; our FY29E ₹${n1(F.eps[2])}` },
      { k: 'Price ÷ our FY28E EPS', v: `${n1(fwdNow)}x`, d: `own median since Apr-2023: ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['FRS / PRS', 'Freight Rail Systems (wagons, castings, bridges) and Passenger Rail Systems (metro and Vande Bharat coaches, propulsion): Titagarh\'s two reported segments.'],
      ['TNSL', 'Titagarh Naval Systems Ltd: the wholly owned shipbuilding subsidiary since 1-Jan-2026.'],
      ['Vande Bharat sleeper', 'Overnight version of India\'s semi-high-speed train; Titagarh and BHEL together build 80 trainsets.'],
      ['Propulsion, traction motor, TCMS', 'The equipment that drives an electric train; the motor itself; the train control and monitoring system (its on-board computer).'],
      ['EMU / MEMU', 'Electric multiple unit: a train without a separate locomotive (MEMU: main-line version).'],
      ['Wheelset / forged wheel', 'Two wheels on an axle; a wheel pressed from solid steel, which India largely imports today.'],
      ['Free-issue material', 'Parts the customer supplies at no charge. They lower revenue and cost, and so lift the margin percentage.'],
      ['Firema', 'The Italian train maker Titagarh bought in 2015; an associate from Sep-2022; business sold to Italian state railways (FS Group) in Mar-2026.'],
      ['JV / associate, equity-accounted', 'A company owned jointly or in part; only our share of its profit or loss is booked, not its revenue.'],
      ['Restatement (Ind AS 8)', 'Correcting a past year\'s published accounts: here FY25 profit, from ₹275 cr to ₹87 cr.'],
      ['EBITDA (Screener basis)', 'Profit before interest, tax, depreciation and other income; here after the share of JV results.'],
      ['Warrant', 'A right to buy new shares at a fixed price (here ₹947) within a set time.'],
      ['QIP', 'Qualified institutional placement: new shares sold to large investors.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the forward earnings the market should be looking at in September 2027.'],
      ['Trough year', 'House rule: a year whose EPS is a loss or below half the highest of the previous three years; dates valued on it are left out of the median.'],
      ['Turnaround rule', 'House rule: when earnings jump from a loss or near zero to a much higher level, the valuation history starts at that break, and peers are measured over the same window.'],
      ['P/E, EV/EBITDA, DCF', `Share price ÷ EPS; enterprise value (market value plus net debt) ÷ EBITDA; discounted cash flow (here at a ${n1(V.ke)}% cost of equity).`],
    ], source: 'GAM Research' } },
  ],
};

const NT = 'Before our source period (filings read: FY24 onward); cause not traced.';
const statementNotes = {
  'sales@FY16': `+26%. ${NT}`,
  'sales@FY17': `+79%. ${NT}`,
  'sales@FY18': `−26%: revenue fell ₹446 cr. ${NT}`,
  'sales@FY19': `+23% from a low base. ${NT}`,
  'ebitdaMargin@FY17': `6.3% as revenue rose 79%. ${NT}`,
  'ebitdaMargin@FY18': `EBITDA of −₹97 cr on lower revenue. ${NT}`,
  'ebitdaMargin@FY19': 'Back to about breakeven after the FY18 loss.',
  'ebitdaMargin@FY20': `6.9% as revenue grew 13%. ${NT}`,
  'ebitdaMargin@FY22': `11.2% on lower revenue. ${NT}`,
  'otherIncome@FY20': 'Negative: Screener nets exceptional losses against other income.',
  'otherIncome@FY21': 'Back to a normal level after the FY20 exceptional loss.',
  'otherIncome@FY23': 'Back to a normal level after the FY22 exceptional loss.',
  'pat@FY16': 'Loss widened: depreciation rose from ₹26 cr to ₹46 cr.',
  'pat@FY17': 'Small profit on 79% higher revenue.',
  'pat@FY19': 'Loss narrowed as EBITDA returned to breakeven.',
  'pat@FY20': 'Loss despite ₹121 cr of EBITDA: exceptional items and ₹88 cr of interest.',
  'pat@FY21': 'Loss narrowed: interest (₹81 cr) still took all of EBITDA.',
  'pat@FY22': 'About zero: EBITDA doubled, but exceptional items and tax took it.',
  'pat@FY18': `Loss of ₹${n0(-A.pat[3])} cr: EBITDA itself was negative.`,
  'otherIncome@FY22': 'Screener nets exceptional items here: −₹61 cr. EPS ₹−0.03.',
  'sales@FY23': '+89%: Indian Railways wagon orders at scale.',
  'pat@FY23': '₹126 cr after about zero: the turnaround year.',
  'sales@FY24': '+39%: wagons, plus Pune metro cars (PRS ₹436 cr).',
  'pat@FY24': 'More than doubled; EBITDA margin 11.7%.',
  'ebitdaMargin@FY25': '8.7% after a ₹98.5 cr share of Firema/JV losses (restated); 11.2% before it.',
  'otherIncome@FY25': 'Includes −₹157.5 cr Firema provision (exceptional).',
  'pat@FY25': 'Restated: ₹275 cr as first reported, ₹87 cr after Firema.',
  'sales@FY26': '−18%: 7,019 wagons (9,431 in FY25) on wheelset and supply constraints.',
  'otherIncome@FY26': 'Includes −₹64.8 cr of Firema loss allowances.',
  'pat@FY26': `₹${n0(A.pat[b])} cr; ~₹${n0(X.EX.FY26.pat)} cr before the exceptional item.`,
  'capex@FY26': '₹368 cr: passenger plant, land, foundries.',
  'opm@Q4FY25': '1.8% and a loss: the whole Firema restatement lands in this quarter.',
  'sales@Q1FY26': '−25%: wheelset shortage cut wagon output.',
  'sales@Q1FY27': '+13%: passenger +197%, freight −15%.',
  'sales@FY27E': `GAM: passenger ₹${n0(BL.FY27E.prs)} cr, freight ₹${n0(BL.FY27E.frs)} cr.`,
  'sales@FY28E': 'GAM: Vande Bharat series output; assumes a wagon tender.',
  'pat@FY27E': 'GAM: no Firema items; before them FY26 was ~₹188 cr.',
};

module.exports = { risks, glossary, statementNotes };
if (Math.abs(mv('pe').value - V.tp) > 20) console.warn('TITAGARH pe value vs tp', mv('pe').value, V.tp);
if (ALT.since21 && Math.round(X.EX.FY26.pat) !== 188) console.warn('TITAGARH FY26 pat before one-offs', X.EX.FY26.pat);
