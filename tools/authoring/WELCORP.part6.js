// Welspun Corp report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./WELCORP.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, n0, n1, n2, price, MULT, OWN, OWNB, ALT, rating, buyBelow, sellAbove, medPost, epsSep, sector, pc1, tpAt, streetPe } = X;
const keep = 1 - AS.taxRate[1] / 100; // share of PBT kept after tax and minorities (FY28E)
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * keep / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a strong business at the top of its cycle, priced as if the top were permanent; ${rating}`,
  blocks: [
    { callout: '**What you are buying:** one of the few mills in the world qualified to make large-diameter pipe for critical oil and gas lines, with a plant inside the US tariff wall that is booked through FY28 and into FY29 (order book ~₹42,100 cr), new Saudi plants starting in FY27, net cash, and a 22% stake in a profitable listed Saudi peer. You are also buying a project business whose profit fell from ₹768 cr to ₹207 cr between FY21 and FY23, whose current US margins are above management\'s own mid-cycle guide, whose diversifications earn nothing, and whose promoter group and CEO sold shares six days after the record order.' },
    { callout: `**What you are paying:** ${n1(X.sepNow)}x our Sep-28E EPS, against a ${n1(OWN.med)}x median since 2021 on earnings before one-offs. The house rule (${n1(OWN.med)}x × the ${pc1(sector)} steel-pipe peer move = ${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}) gives {{dcf.tp|inr}}. EV/EBITDA, the DCF and an EPIC-at-market SOTP all land within ~₹300 of it. The post-break window gives ~₹${n0(tpAt(ALT.postBreak))}; only the street's new ~${n1(streetPe)}x supports today's price. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['US orders for FY30 and beyond at today\'s prices', 'Medium', `Order announcements; each 1pp of EBITDA margin in FY28-29E is worth ~₹${n0(tpPerPp(1))} a share at ${MULT.base}x`],
      ['Saudi plants fill fast on Aramco and water work', 'Medium', 'Q3-Q4FY27 commissioning; Saudi order wins; DI anti-dumping duty'],
      ['Cash returned (buyback or special dividend)', 'Medium', 'Board decision promised by year-end; net cash ₹2,336 cr at Jun-2026'],
      ['Evidence that the higher multiple is structural', 'Low-medium', 'Several more years of 20%+ ROCE through a downturn in one region'],
      ['The share price itself', '–', `On a {{dcf.tp|inr}} target the rule gives BUY below ~₹${n0(buyBelow)}, HOLD up to ~₹${n0(sellAbove)} and SELL above`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['US pipeline cycle turns (LNG projects delayed, gas-power build slows, oil price falls)', 'Medium', `Bear case: growth −8pp, margin −2pp; Sep-28E EPS ₹${n2(epsSep.bear)}, target {{scen.bear.tp|inr}}`],
      ['US trade protection eases (Section 232, AD/CVD)', 'Low', 'Imports return; US spreads fall towards the US$300/t guide or below'],
      ['Saudi competition and slow ramp-up', 'Medium', 'Other Indian groups building plants; Welspun\'s plants already slipped from Q2 to Q3FY27'],
      ['Execution on a fixed-price US$1.8 bn order', 'Low-medium', 'Steel cost and delivery risk on locked prices (management says steel is hedged)'],
      ['Further EPIC sell-downs or new diversifications', 'Medium', 'Lower associate income; capital put into low-return businesses'],
      ['Indian DI and water weakness persists', 'High', 'DI and Sintex losses; small in group terms'],
    ], source: 'GAM Research' } },
    { callout: `**How we would act:** ${rating} at ₹${n0(price)} with a {{dcf.tp|inr}} target, because that is what the house rule gives, and three cross-checks agree. We flag that the rule rests on a history in which Welspun earned less and was valued as a cyclical; if the market\'s new multiple holds, the post-break window (~₹${n0(tpAt(ALT.postBreak))}) and the street (median ₹${n0(medPost)} after the order) are the better guides. Even on those, the stock was priced at or above most targets on 30-Sep. We would revisit on FY30 US bookings or a buyback.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Glossary', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['Line pipe', 'Large steel pipe for oil, gas and water pipelines'],
      ['LSAW', 'Longitudinal submerged-arc welded pipe: a plate formed into a tube and welded along one straight seam; for high-pressure lines'],
      ['Spiral / HSAW', 'Helical submerged-arc welded pipe: a steel coil wound into a helix and welded; for large-diameter water and gas lines'],
      ['ERW / HFIW', 'Electric-resistance / high-frequency induction welded pipe: smaller-diameter pipe welded without filler metal'],
      ['DI pipe', 'Ductile-iron pipe, cast from iron; used for water distribution and sewerage'],
      ['EPIC', 'East Pipes Integrated Company for Industry: a Tadawul-listed Saudi pipe maker; Welspun owns 22% (associate)'],
      ['WSSL', 'Welspun Specialty Solutions: listed stainless-steel bars and seamless pipes subsidiary (55.17%)'],
      ['Section 232', 'US law under which a 50% duty applies to imported steel and steel products'],
      ['AD/CVD', 'Anti-dumping and countervailing duties on imports sold below fair value or subsidised'],
      ['Order book', 'Value of contracted orders not yet shipped'],
      ['Associate / share of profit', 'A company in which Welspun holds 20-50%; Welspun books its share of that company\'s profit, not its revenue'],
      ['Forward P/E / Sep-28E', 'Share price ÷ next full fiscal year\'s EPS; Sep-28E = half FY28E plus half FY29E'],
      ['EPS before one-offs', 'Earnings per share excluding gains on selling stakes and other exceptional items'],
      ['Regime break', 'A lasting change in a company\'s earnings or how the market values it, which makes its long-run median multiple a poor guide'],
      ['SOTP', 'Sum of the parts: valuing each business or holding separately and adding them up'],
      ['DCF / FCFF', 'Discounted cash flow; free cash flow to the firm'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '−28% in the COVID year.',
  'pat@FY21': '₹768 cr incl. ₹155 cr of exceptional gains after tax.',
  'ebitdaMargin@FY23': '5.1%: the trough year, as the new DI, TMT and stainless plants were starting up.',
  'pat@FY23': '₹207 cr: the profit trough; EPS before one-offs ₹5.9.',
  'sales@FY24': '+78%: revenue follows project timing and pass-through steel prices.',
  'sales@FY25': '−19% on project timing, while operating EBITDA rose 8%.',
  'pat@FY25': '₹1,908 cr incl. ₹843 cr pre-tax gains (Nauyaan ₹477 cr, EPIC ₹378 cr).',
  'otherIncome@FY25': 'Incl. associates ₹231 cr and stake-sale gains.',
  'sales@FY26': '+20%: US revenue ₹6,365 cr (₹3,732 cr in FY25).',
  'cfo@FY26': '₹3,204 cr: customer advances on the US order book.',
  'capex@FY26': '₹2,532 cr: US HFIW and LSAW mills, Saudi plants.',
  'otherIncome@FY27E': 'Incl. the ₹548 cr gain on the 4.5% EPIC sale (Q1FY27) and associates at 22%.',
  'eps@FY27E': `₹${n2(X.epsX[0])} before the EPIC gain.`,
  'sales@FY28E': 'First full year of the US LSAW mill and Saudi plants; the US$1.8 bn order starts.',
  'otherIncome@Q3FY25': 'Incl. ₹378 cr gain on an EPIC stake sale.',
  'otherIncome@Q4FY25': 'Incl. ₹477 cr gain on the Nauyaan Shipyard stake sale.',
  'otherIncome@Q1FY27': '₹685 cr: ₹548 cr EPIC gain, ₹73 cr associates, ₹64 cr other income.',
  'pat@Q1FY27': '₹1,046 cr; ₹499 cr before the EPIC gain (+42%).',
};

module.exports = { risks, glossary, statementNotes };
