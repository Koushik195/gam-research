// UCO Bank report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./UCOBANK.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, n0, n1, n2, price, pbMult, bvSep28, PB, now, rating, buyBelow, sellAbove, mv, Q1, QK, tpAt, pbUnder, tpUnder, tpDil, govPct, ofsValue, qipValue, HS } = X;
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a repaired bank at a fair price, with a large government sale still to come',
  blocks: [
    { callout: `**What you are buying:** a ₹6 lakh crore (deposits plus loans) Kolkata-based PSU bank, ${govPct}% government-owned, with 0.25% net NPAs, a 19% capital ratio and loans growing ~20%. Profit should grow from ₹${n0(X.fin.pat[X.fi('FY26')])} cr (FY26) to ~₹${n0(F.pat[2])} cr by FY29E in our model as the tax rate falls, but ROE stays ~11-12%, a little below the cost of equity, and recoveries of old written-off loans, a big part of recent profit, fade.` },
    { callout: `**What you are paying:** ${x2(now.fwdPb)}x our FY28E book and ${n1(now.fwdPe)}x FY28E EPS, against ${x2(PB.med)}x book since Apr-2022. The rule's ${pbMult}x Sep-28E book gives {{dcf.tp|inr}} ({{dcf.upside|chg}}), hence ${rating}. But the returns-based values (justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}) are close to today's price, the only broker is at ₹${HS.tp}, and the post-QIP rating gives ${pbUnder}x, ~₹${tpUnder}. **The value we would underwrite is ~₹${tpUnder}**: still above the price, so the stock is not expensive, but the rule's target needs the market to re-rate UCO back to its 2022-25 average while ₹${n0(ofsValue)}-${n0(qipValue)} cr of stock is being sold.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['A float sale done at a good price, clearing the overhang', 'Medium', 'QIP/OFS size, price and demand'],
      ['ROA at or above 1% without one-off recoveries', 'Medium', `Quarterly ROA (${QK[2].roa}% in Q1FY27); management "slightly near to 1%" by Mar-27`],
      ['Deposit growth catching up with loans at stable cost', 'Low-Medium', `CASA ratio (${QK[2].casa}%), CD ratio (${Q1.cdRatio}%)`],
      ['A regular MD & CEO appointed', 'High', 'Government notification'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['QIP or OFS at a deep discount into a weak market', 'High (timing uncertain)', `QIP dilution ~4% on book (target ~₹${tpDil}); supply of 1.8-2.3x the free float`],
      ['Slippages rise in fast-growing agri, MSME and vehicle loans', 'Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; bear case FY28E EPS ₹{{scen.bear.eps.1|n2}}`],
      ['Deposits lag loans; NIM falls below the 2.8-2.9% guidance', 'Medium', 'NII growth slows with loan growth'],
      ['Written-off recoveries fall faster than we assume', 'Medium', 'Other income ₹4,407 cr in FY25 included ₹2,624 cr of them'],
      ['Wage revision and pension costs (next settlement due from Nov-2027)', 'Medium', 'Not quantified by the bank'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On today's numbers the rule turns HOLD above ~₹${n1(buyBelow)} and SELL above ~₹${n1(sellAbove)}.** The rating hangs on the multiple: 0.1x is ≈ ₹${n1(0.1 * bvSep28)} a share. At our underwrite multiple (${pbUnder}x) the target is ~₹${tpAt(pbUnder)}; at the only broker's ₹${HS.tp}, upside is ${n0((HS.tp / price - 1) * 100)}%.`,
      '**Biggest swing factors:** the price and timing of the float sale, deposit growth, and how much of the written-off recovery pool is left.',
      '**Portfolio fit:** a cheap, clean PSU bank with a known overhang. We would buy in size after the float sale or at a lower price; holders should size for a bear case near {{scen.bear.tp|inr}}.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Government stake', v: `${govPct}%`, d: 'must fall to 75%' },
      { k: 'Net NPA, Jun-2026', v: `${QK[2].nnpa}%`, d: `PCR ${QK[2].pcr}%` },
      { k: 'ROE, FY28E', v: '{{F.roe.1|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Price ÷ FY28E book', v: `${x2(now.fwdPb)}x`, d: `median since Apr-2022: ${x2(PB.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: `underwrite ~₹${tpUnder} · bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}` },
    ], source: 'GAM Research' } },
  ],
};
function x2(v) { return (Math.round(v * 100) / 100).toFixed(2); }

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Advances', 'Loans. Gross advances are before provisions; net advances after. We use net advances as the "AUM" line of our lender model.'],
      ['NII, NIM', 'Net interest income = interest earned − interest expended. The bank\'s NIM = NII ÷ average interest-earning assets; our ratio divides by average advances, so it reads higher.'],
      ['CASA', 'Current and savings account deposits: the cheapest, most stable funding. CASA ratio = CASA ÷ total domestic deposits.'],
      ['CD ratio', 'Credit-to-deposit ratio: advances ÷ deposits.'],
      ['RAM', 'Retail, agriculture and MSME (micro, small and medium enterprise) loans.'],
      ['Gross / net NPA, PCR', 'Non-performing assets (90+ days overdue) before / after provisions, as % of advances; provision coverage = provisions ÷ gross NPAs (UCO also reports it including written-off loans).'],
      ['Slippage, SMA', 'Loans newly classified as NPA; special-mention accounts are loans overdue but not yet NPA.'],
      ['Written-off recoveries', 'Cash recovered from loans already removed from the books; counted in other income.'],
      ['Credit cost', 'Provisions (excluding tax) ÷ average advances.'],
      ['CRAR, CET1, RWA', 'Capital ÷ risk-weighted assets; CET1 is the core equity part. Not modelled by our engine; cited from the company.'],
      ['ECL', 'Expected-credit-loss provisioning: banks provide for losses expected over a loan\'s life, not only after default; applies to Indian banks from 1-Apr-2027.'],
      ['DTA', 'Deferred tax asset: future tax savings on the balance sheet; written down when the tax rate falls.'],
      ['PCA', 'The RBI\'s Prompt Corrective Action framework: limits on lending and expansion for weak banks.'],
      ['MPS, OFS, QIP', 'Minimum public shareholding (25%); offer for sale of existing shares by the owner; qualified institutional placement of new shares.'],
      ['ABV, P/ABV', 'Adjusted book value = book − net NPAs; price ÷ adjusted book per share.'],
      ['ROA, ROE', 'Profit ÷ average assets; profit ÷ average equity.'],
      ['Justified P/B, residual income', '(ROE − g) ÷ (cost of equity − g); book plus the present value of profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value (or EPS) the market will look at in September 2027.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY16': 'Loss: bad corporate loans recognised.', 'pat@FY18': 'Loss ₹4,436 cr: peak of provisioning.', 'pat@FY21': '₹167 cr: first profit after five loss years.', 'pat@FY22': '₹930 cr; out of PCA during the year.',
  'pat@FY25': '₹2,445 cr: written-off recoveries ₹2,624 cr.', 'pat@FY27E': `GAM: after the one-time ₹${n0(Q1.dtaCharge)} cr DTA charge (Q1FY27).`,
  'eps@FY22': 'Share count up ~21%: government allotment at ₹12.76 (May-2021).', 'eps@FY25': 'Mar-2025 QIP: 58.4 cr shares at ₹34.27.',
  'aum@FY26': '+19.8%: RAM-led growth.', 'aum@FY27E': 'GAM: +16% (Q1FY27 +21% YoY gross).',
  'provisions@FY26': '₹2,055 cr incl. ₹755 cr standard and other provisions (ECL buffer).', 'provisions@FY27E': 'GAM: 0.7% of average advances (guidance <0.75%).',
  'otherIncome@FY25': 'Includes ₹2,624 cr written-off recoveries.', 'otherIncome@FY27E': 'GAM: Q1 had ₹1,018 cr of recoveries, ~₹800 cr one-off.',
  'pat@Q1FY27': `₹${n0(Q1.pat)} cr after the ₹${n0(Q1.dtaCharge)} cr DTA charge.`,
};

module.exports = { risks, glossary, statementNotes };
