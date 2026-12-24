// Diamond Power report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./DIACABS.ctx');
const { ruleText } = require('../../src/ratings');
const { C, F, n0, n1, n2, price, MULT, PEW, ALT, rating, buyBelow, sellAbove, epsSep, sector, tpAt, pc1, AS, shares } = X;
const tax = 1 - AS.taxRate[1] / 100;
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * ((tax + 1 - AS.taxRate[2] / 100) / 2) / shares;
const OB = C.orderBook;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a real recovery at ${n1(X.sepNow)}x Sep-28E EPS; ${rating} on the house multiple`,
  blocks: [
    { callout: `**What you are buying:** an integrated power-cable and conductor plant bought out of insolvency cheaply, now growing fast (Q1FY27 revenue +129%) at an ~11-12% EBITDA margin, with ~₹1,000 cr of net cash after the QIP, an order book of ₹${n0(OB.aug26)} cr and room to more than double output on existing capacity. Also: three years of operating record, an Adani-heavy order book, two qualified audits, and promoters who are lenders and bondholders as well as owners.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS, against a forward median of ${n1(PEW.med)}x since Apr-2026. The price is close to what the post-QIP weeks alone would justify (${ALT.postQip}x, ₹${tpAt(ALT.postQip)}): it already assumes that the Q1 run-rate holds and grows. On the house rule the value is {{dcf.tp|inr}}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Two more quarters at the Q1 run-rate or better', 'Medium', 'Q2 and Q3FY27 revenue ≥₹700 cr a quarter at an 11%+ margin; then the post-QIP window carries more weight'],
      ['A clean FY27 audit', 'Medium', 'Qualification removed; no further prior-period items'],
      ['Broader order book', 'Medium', 'Adani share toward the board\'s ~20% aim; data-centre and utility orders from new names'],
      ['Revenue tracking guidance', 'Low-medium', 'FY27 revenue at ₹4,300 cr+ would put our FY27E ~8% too low'],
      ['A cheaper price', 'n.a.', `On today's target the rule gives BUY below ~₹${n0(buyBelow)}`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Customer concentration', 'Medium', 'Adani >40% of orders; a slowdown in its renewable projects or a shift to its own cable plant would hit revenue directly'],
      ['Margin pressure in MV cables', 'Medium', `Rivals adding capacity; each 1 point of EBITDA margin in FY28-29E moves the target by ~₹${n0(tpPerPp(1))}; bear-case FY28E EPS ₹{{scen.bear.eps.1|n2}}`],
      ['Accounting surprises', 'Low-medium', 'Further asset-register or depreciation adjustments; drums with customers (17% of inventory)'],
      ['Tax shelter ends earlier', 'Low-medium', 'Each year at the full 25% rate cuts that year\'s EPS by a quarter'],
      ['Working capital', 'Medium', 'Receivables 89 days in FY26; utility and EPC customers pay slowly; free cash flow negative in FY27E'],
      ['Related-party dealings', 'Low-medium', 'Promoter-group loans, bonds held by a promoter company, related-party limits of ₹300 cr each'],
      ['The market keeps the post-QIP multiple', 'Medium', `Then our target is too low: at ${ALT.postQip}x the value is ₹${tpAt(ALT.postQip)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The target rests on the house multiple.** ${MULT.base}x is Diamond Power's own forward median since 1-Apr-2026 (${n1(PEW.med)}x, the turnaround-rule window) moved by the peers' ${pc1(sector)} over the same window. The stock trades at ${n1(X.sepNow)}x Sep-28E.`,
      `**Biggest swing factors:** the multiple (each 1x is ~₹${n0(epsSep.base)} a share; the post-QIP window gives ₹${tpAt(ALT.postQip)}), the tax shelter, and revenue against guidance.`,
      `**Price levels:** on today's target the rule gives BUY below ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)}.`,
      '**What we would do:** respect the recovery, not the price. The stock has risen 2.9x since March on six months of normal-margin results and a QIP. We would revisit after Q3FY27 and the FY27 audit; two more clean quarters would justify moving weight toward the post-QIP window.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Q1FY27 revenue growth', v: '+129%', d: '₹690 cr; EBITDA margin 11.2%' },
      { k: 'FY26 utilisation', v: '34% / 20%', d: 'cables / conductors; ~60% guided for FY28' },
      { k: 'Adani share of orders', v: '>40%', d: `order book ₹${n0(OB.aug26)} cr (11-Aug-2026)` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `forward median since Apr-2026: ${n1(PEW.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['LV / MV / HV / EHV', 'Low (up to 1.1kV), medium (3.3-33kV), high (66-132kV) and extra-high (220kV+) voltage cables'],
      ['Conductor', 'Bare overhead wire for transmission lines; AL-59 is an aluminium alloy, AAAC all-aluminium alloy, HTLS high-temperature low-sag'],
      ['CCV / silane line', 'Production lines that insulate cables (continuous catenary vulcanisation; silane cross-linking)'],
      ['CIRP / NCLT', 'Corporate insolvency resolution process under the Insolvency and Bankruptcy Code, run by the National Company Law Tribunal'],
      ['Resolution bonds', '₹1,899 cr of 0.001% unsecured bonds repayable after 30 years, issued to the old lenders under the resolution plan; now held by Gomax Aviation'],
      ['Present value (bonds)', 'What a payment due in 30 years at a near-zero coupon is worth today (₹45.6 cr at Mar-2026, per the accounts)'],
      ['QIP', 'Qualified institutions placement: a share sale to institutional investors (₹1,614 cr at ₹227, 28-Jul-2026)'],
      ['Capital reserve', 'Where the company books gains and losses on pre-takeover items, outside profit'],
      ['Qualified opinion', 'An audit report saying the accounts are fair except for specified matters'],
      ['Forward P/E', 'Share price divided by the next full financial year\'s earnings per share'],
      ['Sep-28E', 'The 12 months to September 2028: half of FY28E plus half of FY29E'],
      ['Sector move', 'How far listed peers\' P/E multiples stood from their own medians (here since Apr-2026) on 30-Sep-2026'],
      ['Turnaround rule', 'House rule: the own-multiple window starts on 1 April after the first full recovery year'],
      ['DCF', 'Discounted cash flow: the value today of forecast future cash flows'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY25': '+225%: first full year of ramp-up; LV cables and conductors to fill the plant.',
  'ebitdaMargin@FY25': '6.0%: low-margin mix while ramping up.',
  'sales@FY26': '+71%: MV cables and conductors; utilisation 34% / 20%.',
  'dep@FY26': 'Understated: 20% of the normal rate on the pre-takeover block (audit qualification).',
  'pat@FY26': '₹158 cr; tax 2.3% (losses carried forward).',
  'eps@FY26': '₹3.00 reported on 52.7 cr shares; ₹2.64 on post-QIP shares.',
  'cfo@FY26': '₹36 cr: working capital absorbed ₹312 cr.',
  'eps@FY29E': 'Falls: full 25% tax rate assumed from FY29E.',
  'sales@Q1FY27': '+129%: cables ₹457 cr, conductors ₹233 cr.',
  'dep@Q1FY27': '₹12 cr corrected run-rate; ₹370 cr prior-period catch-up booked as exceptional.',
};

module.exports = { risks, glossary, statementNotes };
