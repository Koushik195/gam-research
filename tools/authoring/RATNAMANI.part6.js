// Ratnamani report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./RATNAMANI.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, n0, n1, n2, price, MULT, OWN, ALT, rating, buyBelow, sellAbove, medTp, epsSep, sector, pc1, tpAt, subsets, sepNow } = X;
const keep = 1 - AS.taxRate[1] / 100; // share of PBT kept after tax and minorities (FY28E)
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * keep / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a quality franchise at an earnings low, priced on a sector re-rating; ${rating}`,
  blocks: [
    { callout: '**What you are buying:** India\'s leading maker of high-end stainless tubes and pipes, with approvals that take years to win, a large carbon-steel pipe mill with new HSAW and coating capacity, a debt-free parent with ~₹590 cr of net treasury, and two young subsidiaries (bearing rings; nuclear and process spools) that are growing fast. You are also buying three years of falling earnings (EPS ₹88.9 to ₹68.9, and ₹11.7 in Q1FY27), a parent order book stuck at ~₹2,000 cr, rising competition in stainless, a spool business half-owned by its partner, and a family that pays itself well.' },
    { callout: `**What you are paying:** ${n1(sepNow)}x our Sep-28E EPS and ~44x trailing earnings. The house rule (${n1(OWN.med)}x own median × the ${pc1(sector)} steel-pipe peer move = ${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}) gives {{dcf.tp|inr}}. EV/EBITDA after minorities lands close; the DCF is far below. Without the sector move (${ALT.noMove}x, ~₹${n0(tpAt(ALT.noMove))}) or without the two line-pipe re-raters (${ALT.exLine}x, ~₹${n0(tpAt(ALT.exLine))}) the answer is HOLD. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Parent order book breaks above ₹2,000 cr (Gulf oil and gas, water, sour-service line pipe)', 'Medium', `Q2FY27 order book; each 1pp of group EBITDA margin in FY28-29E is worth ~₹${n0(tpPerPp(1))} a share at ${MULT.base}x`],
      ['RFSS executes the ~₹2,700 cr order on time at 25%+ margins', 'Medium', 'Kutch spool plant start (Dec-2026); quarterly RFSS revenue above ₹200 cr'],
      ['Stainless pricing stabilises', 'Low-medium', 'Stainless order book (₹531 cr in May-2026) and export share'],
      ['Saudi plant on time', 'Low', 'Revised to Mar-2028; first orders from Aramco-linked projects'],
      ['The share price itself', '–', `On a {{dcf.tp|inr}} target the rule gives BUY below ~₹${n0(buyBelow)}, HOLD up to ~₹${n0(sellAbove)} and SELL above`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Parent demand stays weak through FY28 (Middle East, water funding)', 'Medium', `Bear case: growth −7pp, margin −2pp; Sep-28E EPS ₹${n2(epsSep.bear)}, target {{scen.bear.tp|inr}}`],
      ['Pipe-sector re-rating reverses (line-pipe cycle cools)', 'Medium', `The sector move is ${pc1(sector)}; without it the target is ~₹${n0(tpAt(ALT.noMove))}`],
      ['Stainless competition (new seamless capacity) compresses margins', 'Medium', 'Management already concedes lower stainless prices in FY26'],
      ['RFSS margin normalises faster (to 20%) or the order slips', 'Medium', 'Lower spool profit; minorities absorb 49% of any change'],
      ['Working capital absorbs cash', 'Medium', 'Cash cycle ~210 days; growth reduces net treasury in our model'],
      ['Export disruption (Middle East, trade measures)', 'Medium', '37% of standalone revenue is exported; 16-20% of exports linked to the Middle East (MNCL)'],
    ], source: 'GAM Research' } },
    { callout: `**How we would act:** ${rating} with a {{dcf.tp|inr}} target, because that is what the house rule gives. We are explicit that the upside comes from applying the pipe sector's re-rating (driven by line-pipe makers) to a stock whose own earnings are still falling: on the no-move and ex-line-pipe views it is a HOLD, and the street's median target (₹${n0(medTp)}) is just above the price. We would want to see the parent's order book recover before treating the BUY as high-conviction.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Glossary', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['Seamless tube', 'A tube made by piercing or extruding a solid billet, with no weld seam; used where pressure, heat or corrosion are severe'],
      ['Extruded vs pierced seamless', 'Extrusion pushes a hot billet through a die (suited to alloys and small lots); piercing rolls it over a mandrel (high volume, commoner grades)'],
      ['Welded stainless pipe', 'Stainless sheet or plate formed into a tube and welded'],
      ['HSAW / LSAW / HFW / CSAW', 'Carbon-steel pipe made by spiral (helical), straight-seam submerged-arc welding, high-frequency welding, or welding rings circumferentially'],
      ['3LPE coating', 'Three-layer polyethylene anti-corrosion coating applied to line pipe'],
      ['Pipe spool', 'A prefabricated length of pipe with fittings and flanges, ready to install in a plant'],
      ['RFSS / RTL', 'Ratnamani Finow Spooling Solutions (51%) / Ravi Technoforge (75%), Ratnamani\'s subsidiaries'],
      ['Minorities (NCI)', 'The share of a subsidiary\'s profit that belongs to its other shareholders'],
      ['Order book', 'Value of contracted orders not yet shipped'],
      ['Forward P/E / Sep-28E', 'Share price ÷ next full fiscal year\'s EPS; Sep-28E = half FY28E plus half FY29E'],
      ['Regime break', 'A lasting change in how the market values a company, which makes its long-run median multiple a poor guide'],
      ['Sector move', 'How far the peer set\'s P/E sits above or below its own five-year median at the valuation date'],
      ['DCF / FCFF', 'Discounted cash flow; free cash flow to the firm'],
      ['Cash conversion cycle', 'Inventory days plus receivable days less payable days'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '−11%: the COVID year.',
  'sales@FY22': '+37%: recovery in oil and gas and water orders.',
  'cfo@FY22': '−₹283 cr: inventory doubled to ₹1,112 cr.',
  'sales@FY23': '+43%; Ravi Technoforge consolidated from Oct-2022.',
  'pat@FY24': '₹623 cr: the peak year; EPS ₹88.9.',
  'sales@FY26': '−13%: carbon-steel volumes fell and Middle East shipments were held up; standalone −24%.',
  'pat@FY26': '₹483 cr to owners; ₹534 cr before ₹52 cr of minorities (mostly RFSS).',
  'cfo@FY26': '₹936 cr: inventory and receivables fell with revenue.',
  'sales@FY27E': 'Parent flat at ~₹3,700 cr; RFSS ₹600 cr incl. the first part of the ₹2,700 cr order.',
  'sales@FY28E': '+22%: RFSS ~₹1,000 cr on the new Kutch plant; parent +15%.',
  'pat@FY27E': 'After ~₹78 cr of minorities.',
  'sales@Q1FY27': '−16%; standalone −30%.',
  'pat@Q1FY27': '₹82 cr to owners; ₹107 cr before ₹25 cr of minorities.',
  'otherIncome@Q4FY26': 'Incl. forex gains (₹45 cr for FY26, management).',
};

module.exports = { risks, glossary, statementNotes };
