// PTC Industries report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./PTCIL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, n0, n1, price, OWN, OWNB, MULT, ALT, altTp, epsSep, tpAt, rating, buyBelow, sellAbove, b, medTp, epsCagr, mcap, EN, QIP, trailPe } = X;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a scarce capability, a long qualification road, and a price that already assumes it is travelled',
  blocks: [
    { callout: `**What you are buying:** one of very few aerospace-grade titanium and superalloy melt-cast-forge platforms outside the incumbents, with qualifications at Safran, Honeywell, Blue Origin, Airbus (development) and Indian defence and space programmes; a 60-year castings business; and a UK machining arm. In FY26: revenue ₹603 cr, profit ₹102 cr (two-thirds from Aerolloy), ROE ${n1(A.roe[b])}%, free cash flow −₹386 cr.` },
    { callout: `**What you are paying:** ₹${n0(mcap)} cr, ${n1(trailPe)}x trailing EPS and ${n1(price / F.eps[1])}x our FY28E EPS (₹{{F.eps.1|num}}), for EPS growth of ~${Math.round(epsCagr)}% a year to FY29E. On the house rule (own median since 2021 × the defence sector's move) we pay ${MULT.base}x Sep-28E EPS: {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating}. The post-2024 window alone gives ~₹${n0(altTp.postBreak)}; the street's 50x on our EPS gives ~₹${n0(altTp.isec)}; the DCF ₹${n0(X.mv('dcf').value)}. Brokers' median target is ₹${n0(medTp)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Medium', 'Weekly closes ranged from ₹14,726 to ₹23,830 in the year to 30-Sep-2026'],
      ['Serial contracts with disclosed values (Airbus, Safran, Honeywell, Blue Origin, defence)', 'Medium', 'Exchange filings; presentations'],
      ['EBCHR running and recycled titanium ingots qualified for aerospace', 'Medium', 'FY27 commissioning; customer approvals'],
      ['Working capital turning: operating cash flow positive', 'Low-medium', 'Half-yearly balance sheets; inventory days'],
      ['Regular disclosure: earnings calls, an order book', 'Low', 'Investor-relations practice'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Qualification delays (aerospace approvals routinely take years)', 'High', 'FY28-29 Aerolloy revenue below our forecasts; inventory keeps rising'],
      ['Multiple compression from 100x+ forward', 'Medium', `At the bear multiple (${MULT.bear}x) on our base EPS the stock would be worth ~₹${n0(tpAt(MULT.bear))}`],
      ['Dilution: the ₹1,800 cr raise and any later ones', 'High (approved)', `~${n1(QIP.pctShares)}% more shares at the as-of price; offsets: less interest`],
      ['Working capital and debt', 'Medium', 'Net debt ~₹1,200 cr by FY29E in our model without new equity; ICRA watches DSCR below 2x'],
      ['Titanium and nickel price swings; export controls', 'Medium', 'Margin pressure; 82% of revenue exported'],
      ['Key-person and family concentration', 'Medium', 'Strategy rests on the CMD; four family executive directors'],
      ['Trac stays near breakeven', 'Medium', 'Dilutes group margin; goodwill ₹63 cr at risk'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers. Serial contracts would raise our FY28-29 EPS; the multiple comes from the stock's own history and its peers.`,
      `**Biggest swing factor:** the multiple. Each 10x on Sep-28E EPS of ₹${n0(epsSep.base)} is ~₹${n0(Math.round(10 * epsSep.base / 10) * 10)} a share. This is a stock where the range of outcomes (bear {{scen.bear.tp|inr}}, bull {{scen.bull.tp|inr}}) matters more than the point target.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Aerolloy revenue, FY26', v: `₹${n0(EN.aerolloy.revFy26)} cr`, d: '+210%; ~42% EBITDA margin' },
      { k: 'Titanium ingot capacity after EBCHR', v: '~6,500 tpa', d: 'EBCHR 5,000 tpa commissioning in FY27' },
      { k: 'Free cash flow, FY26', v: '−₹386 cr', d: 'working capital ~112% of revenue' },
      { k: 'Price ÷ our FY28E EPS', v: `${n1(price / F.eps[1])}x`, d: `median since 2021: ${n1(OWN.med)}x (forward)` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Titanium (Ti-6Al-4V)', 'The most common aerospace titanium alloy: light, strong, heat-resistant; used in engines, airframes and missiles.'],
      ['Superalloys', 'Nickel- or cobalt-based alloys that keep their strength at very high temperatures, used in the hot section of jet and rocket engines.'],
      ['Titanium sponge', 'The raw porous titanium metal produced from ore, melted into ingot.'],
      ['VAR, VIM, PAM, EBCHR', 'Vacuum arc remelting; vacuum induction melting; plasma arc melting; electron-beam cold-hearth refining. Ways of melting and refining titanium and superalloys to aerospace purity; EBCHR can recycle scrap.'],
      ['Investment casting', 'Casting metal into a ceramic mould built around a wax pattern; gives near-final shapes for complex parts.'],
      ['Open-die forging', 'Shaping hot metal between flat dies under a press; used for large, strong parts.'],
      ['Qualification', 'The customer\'s approval of a supplier\'s part and process (first-article inspection, audits) before serial orders.'],
      ['NADCAP, AS9100', 'Aerospace industry accreditations for special processes and quality systems.'],
      ['SMTC', 'Strategic Materials Technology Complex: Aerolloy\'s site in the Uttar Pradesh Defence Industrial Corridor, Lucknow.'],
      ['QIP', 'Qualified institutions placement: a sale of new shares to institutions.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['P/E, EV/EBITDA', 'Share price ÷ earnings per share; enterprise value (market value plus net debt) ÷ EBITDA.'],
      ['DCF', `Discounted cash flow: future free cash flows discounted at the cost of capital (here ${n1(V.ke)}%).`],
      ['Working capital', 'Inventory plus receivables less payables and other operating liabilities: cash tied up in running the business.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY21': '₹4 cr: Aerolloy capex starting; Covid year.',
  'cfo@FY24': '−₹96 cr: inventory and receivables build ahead of Aerolloy volumes; funded by the Jan-2024 preferential issue.',
  'otherIncome@FY25': '₹33 cr: interest on the ₹700 cr QIP (Sep-2024).',
  'sales@FY26': '+96%: first full year of Trac (₹247 cr), Aerolloy +210% (₹175 cr), standalone +19%.',
  'ebitdaMargin@FY26': '22.2%: Trac (6% margin) and ramp-up costs at the new plant; employee cost 25% of revenue.',
  'cfo@FY26': '−₹69 cr: work in progress +₹97 cr and receivables +₹130 cr.',
  'capex@FY26': '₹317 cr: furnaces, forging press, castings facility; ₹311 cr still in CWIP.',
  'sales@Q4FY26': '₹225 cr: Aerolloy and Trac both stepped up (OPM 32%).',
  'sales@Q1FY27': '+97% on a weak Q1FY26 (OPM 9%); Aerolloy total income ₹74 cr.',
  'sales@FY27E': 'GAM: Aerolloy ₹400 cr, Trac ₹290 cr, castings ₹330 cr, less intra-group.',
  'pat@FY28E': 'GAM: Aerolloy serial supply begins; interest rises with net debt.',
  'ebitdaMargin@FY29E': 'GAM: ~33% as Aerolloy reaches ~84% of EBITDA.',
};

module.exports = { risks, glossary, statementNotes };
