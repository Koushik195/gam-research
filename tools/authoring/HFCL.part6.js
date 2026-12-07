// HFCL report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./HFCL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, n0, n1, n2, price, MULT, OWN, OWNB, ALT, rating, buyBelow, sellAbove, medTp, epsSep, sector, pc1, tpAt, DCFALT } = X;
const keep = 1 - AS.taxRate[1] / 100; // share of PBT kept after tax and minorities (FY28E)
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * keep / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a real up-cycle in a cyclical business; ${rating} on the house rule, with flags`,
  blocks: [
    { callout: '**What you are buying:** one of the few non-Chinese makers of high-count optical fibre cable that US hyperscalers buy, with a ₹26,665 cr order book, capacity rising 21-25% by December-2026, a 5x data-centre connectivity build-out and a defence business that may become large. You are also buying a company whose margins have collapsed twice in eight years, whose working capital consumed cash even in its best year, whose turnkey arm loses money, and whose promoters have repeatedly arranged capital and structures in their own favour.' },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS. The house rule (${n1(OWN.med)}x own median × the ${pc1(sector)} sector move = ${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}) gives {{dcf.tp|inr}}, near the street median of ₹${n0(medTp)}. The post-break market has paid less (${n1(OWNB.med)}x, ~₹${n0(tpAt(ALT.postBreak))}) and the cash flows support much less (DCF ₹${n0(X.mv('dcf').value)}; ₹${n0(DCFALT.owc40)} with product-style working capital). ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Telecom-products margin holds near 32-33% through the 2027 price resets', 'Medium', `Q3-Q4FY27 margins; each 1pp of group EBITDA margin in FY28-29E is worth ~₹${n0(tpPerPp(1))} a share at ${MULT.base}x`],
      ['Working capital falls as turnkey shrinks', 'Medium', 'Positive operating cash flow in FY27; receivables and vendor advances down'],
      ['Defence orders convert (BMP-2, border surveillance, aerospace exports)', 'Low-medium', 'HASPL closing; order inflows above ₹1,000 cr'],
      ['More multi-year hyperscaler contracts at higher prices', 'Medium', 'Order announcements; export share above 60%'],
      ['The share price itself', '–', `On a {{dcf.tp|inr}} target the rule gives BUY below ~₹${n0(buyBelow)}, HOLD up to ~₹${n0(sellAbove)} and SELL above`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Fibre price cycle turns (new capacity at Prysmian, Corning, Chinese makers; AI capex pause)', 'Medium', `Bear case: telecom-products margin −6pp, Sep-28E EPS ₹${n2(epsSep.bear)}, target {{scen.bear.tp|inr}}`],
      ['US policy on Chinese fibre softens, or US tariffs hit Indian exports', 'Low-medium', 'Exports are 55% of revenue; a 50% US duty was briefly imposed and refunded (Q1FY27 call)'],
      ['Preform costs reset upward from January 2027', 'Medium', 'Preform is ~65-70% of fibre cost; own plant only from Jul-2029'],
      ['Working capital and leverage', 'Medium', 'Operating cash flow −₹378 cr in FY26; guarantees ₹764 cr; supplier finance ₹434 cr'],
      ['Minority leakage and related-party structures', 'High', 'HTL 26%, HASPL 49% (incl. the MD\'s son); restructuring outcome unknown'],
      ['Customer concentration', 'Medium', 'One customer was 13% of FY26 revenue; the US$1.1 bn contract is with a single global customer'],
      ['Further equity issuance', 'Medium', '₹700 cr fund-raise enabled in Jul-2026; 7.5 cr warrants to convert'],
    ], source: 'GAM Research' } },
    { callout: `**How we would act:** ${rating} at ₹${n0(price)} with a {{dcf.tp|inr}} target, because that is what the house rule gives, and it agrees with the two brokers who had a view. We hold it with three caveats: the rule capitalises peak-cycle fibre earnings at the stock's long-run median; the post-break market has paid less (${ALT.postBreak}x); and the DCF and governance argue for a lower price. This is a momentum-and-cycle call, not a quality compounder: we would cut the view quickly on the first sign of falling export prices or margins.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Glossary', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['OF / OFC', 'Optical fibre (the glass strand) / optical fibre cable (fibres bundled and protected)'],
      ['Preform', 'The glass rod from which optical fibre is drawn; ~65-70% of fibre cost'],
      ['fkm', 'Fibre-kilometre: one km of one fibre; cable capacity is quoted in fkm'],
      ['IBR cable', 'Intermittently bonded ribbon cable: very-high-fibre-count cable used in data centres'],
      ['MPO / MMC', 'Multi-fibre connectors and miniature multi-fibre assemblies used to connect data-centre equipment'],
      ['Hyperscaler', 'A very large cloud and data-centre operator (e.g. the big US cloud companies)'],
      ['BharatNet', 'India\'s government programme to connect villages with optical fibre'],
      ['EPC / turnkey', 'Engineering, procurement and construction: building a network for a client for a fixed price'],
      ['O&M / AMC', 'Operations and maintenance; annual maintenance contract'],
      ['NFS', 'Network for Spectrum: the Indian Army\'s optical-fibre network that HFCL built'],
      ['HASPL', 'HFCL Advance Systems Pvt Ltd: the subsidiary that will hold the defence and aerospace business (HFCL 51% after closing)'],
      ['Warrant', 'A right to buy a new share at a fixed price; HFCL\'s promoters hold 7.5 cr at ₹74'],
      ['Supplier finance', 'A bank pays HFCL\'s suppliers early and HFCL repays the bank later; it lengthens effective payables'],
      ['Forward P/E / Sep-28E', 'Share price ÷ next full fiscal year\'s EPS; Sep-28E = half FY28E plus half FY29E'],
      ['Regime break', 'A lasting change in a company\'s earnings or how the market values it, which makes its long-run median multiple a poor guide'],
      ['DCF / FCFF', 'Discounted cash flow; free cash flow to the firm'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY20': '−19%: the previous fibre price collapse.',
  'sales@FY24': '−6%: telecom products −29% as fibre prices fell; turnkey +24%.',
  'sales@FY25': '−9%: fibre price trough; Q4FY25 revenue ₹801 cr and an operating loss.',
  'pat@FY25': '₹177 cr to owners (−46%).',
  'sales@FY26': '+22%: exports ₹2,047 cr (₹497 cr in FY25) after US hyperscaler orders; turnkey lost ₹111 cr at segment EBITDA.',
  'ebitdaMargin@FY26': '15.4%: telecom-products segment margin 31.1% (9.8% in FY25).',
  'eps@FY26': 'Pro forma ₹1.94 on 160.56 cr fully diluted shares (incl. the Dec-2025 QIP and 7.5 cr promoter warrants); reported ₹2.04.',
  'cfo@FY26': '−₹378 cr: inventory +₹517 cr, receivables +₹320 cr, vendor advances +₹303 cr.',
  'sales@FY27E': 'Q1FY27 annualised: telecom products +112% on the hyperscaler contract and data-centre products.',
  'ebitdaMargin@FY27E': 'Telecom products 32% (Q1 ~33%); turnkey −15% until the Army AMC.',
  'ebitdaMargin@FY29E': 'Telecom-products margin faded to 28% as fibre prices and preform costs reset.',
  'pat@Q4FY25': 'Loss: fibre prices and turnkey costs.',
  'sales@Q4FY26': '+128%: first quarter of large export shipments.',
  'sales@Q1FY27': '+120%: telecom products ₹1,590 cr; exports ₹1,063 cr.',
  'pat@Q1FY27': '₹229 cr to owners after ₹17 cr of minorities.',
};

module.exports = { risks, glossary, statementNotes };
