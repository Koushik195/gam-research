// Alok Industries report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./ALOKINDS.ctx');
const { C, D, SG, n0, n1, P, SET, shortName, D0 } = X;
const DV = C.divisions, A26 = DV.fy26, A25 = DV.fy25, DT = DV.detailFy26;
const sh = v => n1(v / A26.total * 100) + '%';
const g = (a, b) => `${a >= b ? '+' : '−'}${Math.abs((a / b - 1) * 100).toFixed(1)}%`;

const business = {
  id: 'business', nav: 'What the company does', kicker: 'Business', title: 'What Alok does: yarn, fabric, bed linen and towels, and polyester made for Reliance for a fee',
  blocks: [
    { p: `${C.business.what} The company describes itself as having one business segment, Textiles, and reports sales by division for the standalone company (₹${n0(A26.total)} cr in FY26; the Czech subsidiary Mileta adds ₹${n0(DV.subsidiaries.mileta.sales)} cr).` },
    { exhibit: { type: 'table', title: 'Division sales, FY26 (standalone, ₹ crore)', head: ['Division', 'What it sells', 'FY26', 'Share', 'vs FY25', 'Exports'], wide: [1], rows: [
      ['Apparel fabric', `Woven fabric ₹${n0(DT.wovenFabric)} cr, knits ₹${n0(DT.knits)} cr, garments ₹${n0(DT.garment)} cr, embroidery ₹${n0(DT.embroidery)} cr, hemming ₹${n0(DT.hemming)} cr`, n0(A26.apparel), sh(A26.apparel), g(A26.apparel, A25.apparel), '₹110 cr'],
      ['Polyester', 'POY, FDY, DTY and PSF made from Reliance\'s PTA and MEG; Alok earns a conversion fee (job work since March 2024)', n0(A26.polyester), sh(A26.polyester), g(A26.polyester, A25.polyester), 'nil'],
      ['Home textiles', `Bedding ₹${n0(DT.bedding)} cr and bath (terry towels) ₹${n0(DT.bath)} cr, mostly for overseas retailers`, n0(A26.home), sh(A26.home), g(A26.home, A25.home), '₹470 cr'],
      ['Cotton spinning', 'Cotton and blended yarn', n0(A26.spinning), sh(A26.spinning), g(A26.spinning, A25.spinning), '₹133 cr'],
      ['Packaging', 'Packaging material', n0(A26.packaging), sh(A26.packaging), g(A26.packaging, A25.packaging), 'nil'],
      { hl: true, cells: ['**Standalone total**', '', `**${n0(A26.total)}**`, '100%', g(A26.total, A25.total), `₹${n0(A26.export)} cr`] },
    ], source: 'AR FY26 (29-Jun-2026), MD&A Table 5' } },
    { p: `**How the money is made.** Cotton yarn and grey fabric are commodities: the margin is the spread between cotton and yarn prices, and it depends on running the plant full. Home textiles and garments add more value but are sold to large retailers, mainly abroad. Polyester is different: since March 2024 Reliance supplies the raw materials (PTA and MEG) and takes the output, and Alok is paid for conversion "on a fixed price based on capacity utilisation". That removed raw-material price risk and cut reported revenue by about a third. ${C.business.utilisation}` },
    { p: `**Customers and markets.** ${C.business.exports} Sales of goods and services to Reliance and its group were ₹1,136 cr, 30.6% of consolidated revenue. **People.** ${C.business.people}` },
    { callout: '**So what:** this is a large, old, integrated mill run well below a normal margin. Its biggest single income line is a fee set by its controlling shareholder. That is a stable arrangement for running the plant; it is not a business that sets its own prices.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: insolvency, and a rescue that left the debt in place',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and their effect on the numbers', head: ['When', 'What happened'], wide: [1], rows: C.history, source: 'AR FY26 (notes 16, 32, 33, 34); NSE filing 16-Dec-2025; press reports dated as shown in company.json' } },
    { p: `**What the rescue did and did not do.** The resolution plan converted ₹5,298.58 cr of debt into 275.46 cr shares and gave Reliance and JM Financial ARC joint control. It did not write the rest of the old debt off the company's books: ₹${n0(D0.assignedTotal)} cr was assigned to the two resolution applicants and still stands as a loan, free of interest for eight years. So the company came out of insolvency with roughly the same borrowings (₹24,186 cr at Mar-2021) and a net worth of −₹17,669 cr. Since then it has lost another ₹3,500 cr and Reliance has put in ₹3,300 cr more, as preference shares, not equity.` },
    { p: '**Corporate actions that affect per-share numbers.** The share count has been 496.52 cr since September 2020 (face value ₹1). There has been no bonus, split, buyback or dividend since. Reliance\'s 250 cr optionally convertible preference shares could have become 250 cr ordinary shares, but the conversion window (18 months from 28-Feb-2020) lapsed; they are now redeemable in February 2030.' },
    { callout: '**So what:** shareholders did not get a clean balance sheet in 2020. They got a company whose old debt moved from banks to its new owners. Whether that debt is ever converted, waived or charged interest is a decision for Reliance and JM Financial ARC, and no filing says what they intend.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: a commodity chain where integrated exporters earn 10-20% margins and Alok earns almost none',
  blocks: [
    { p: `${D.industry.india} ${D.industry.structure}` },
    { p: `**Trade policy moved twice in a year.** ${D.industry.tariff} ${D.industry.fta}` },
    { exhibit: { type: 'table', title: 'Alok against listed textile companies (FY26; multiples at the 30-Sep-2026 close)', head: ['Company', 'Revenue (₹ cr)', 'EBITDA margin', 'ROE', 'Market value (₹ cr)', 'EV/EBITDA (trailing)', 'P/E (trailing)'], rows: [
      ...[...SET, 'RSWM', 'INDORAMA'].map(s => [shortName(s) + (SET.includes(s) ? '' : ' *'), n0(P[s].revenue), n1(P[s].ebitdaMargin) + '%', n1(P[s].roe) + '%', n0(P[s].mcapCr), n1(P[s].evEbitda) + 'x', n1(P[s].pe) + 'x']),
      { hl: true, cells: ['**Alok Industries**', '3,715', '0.8%', 'negative net worth', n0(X.mcap), 'not meaningful', 'loss'] },
    ], source: 'Screener.in (each company\'s consolidated data to FY26; multiples scaled to the NSE close of 30-Sep-2026). * outside our peer set: loss years inside the five-year window.' } },
    { callout: '**So what:** the peers show what a normal textile business earns: 6-19% EBITDA margins and positive returns on equity. Alok\'s 0.8% in FY26 (5.8% in Q1FY27) is the gap management has to close before any of the debt can be serviced from operations.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the textile tailwind reach Alok? Only a fifth of sales are exports, and the gain goes to lenders first',
  blocks: [
    { verdicts: [
      ['US tariff cut (50% to 18%, Feb-2026)', 'Partly', `Exports were ₹${n0(A26.export)} cr in FY26 (20% of standalone sales), of which the US was 38%: about ₹271 cr, down from ₹391 cr in FY25. A full recovery adds ~₹120 cr of sales.`, 'Helps home textiles; small against a ₹650 cr loss.'],
      ['EU and UK trade agreements', 'Later', 'Europe was 6.2% of exports (₹44 cr) in FY26. The annual report expects better access; no volumes are quantified.', 'Not in our numbers.'],
      ['Domestic apparel demand', 'Yes', `Domestic woven fabric sales rose 31% in FY26; apparel fabric is now the largest division (₹${n0(A26.apparel)} cr).`, 'The one division growing fast.'],
      ['Reliance\'s polyester chain and retail', 'Yes, on Reliance\'s terms', 'Polyester utilisation rose from 60% to 69% under job work (CARE); garments are also sold through Reliance Retail.', 'Volume is secured; the price is set with the controlling shareholder.'],
      ['Government schemes (PLI for man-made fibre)', 'No evidence', 'The annual report mentions the scheme for the sector; it discloses no benefit to Alok.', 'Not in our numbers.'],
    ], head: ['Tailwind', 'Reaches Alok?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'AR FY26 MD&A (Tables 5, 6); CARE Ratings (9-Jan-2026); Business Standard (3-Feb-2026)' },
    { callout: '**Verdict:** the tailwinds are real but small next to the balance sheet. If every one of them worked, EBITDA might reach ₹300-400 cr. Bank interest and capex alone use ₹420 cr a year, and ₹27,000 cr of claims rank ahead of the shares.' },
  ],
};

module.exports = { business, history, industry, tailwind };
