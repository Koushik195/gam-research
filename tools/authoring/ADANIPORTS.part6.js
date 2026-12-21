// Adani Ports report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./ADANIPORTS.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, MULT, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, fwdPe, shares, nd27, sectorMv, pc2, C } = X;
const perK = v => n0(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA
const upDown = price > sellAbove ? `a ~${Math.round((1 - sellAbove / price) * 100)}% rise would make it a SELL` : price < buyBelow ? '' : `a ~${Math.round((1 - buyBelow / price) * 100)}% fall would make it a BUY`;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: India's best port franchise, already priced above its own history; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** India's largest port operator (27% of the country's cargo, 45% of its containers, 73% EBITDA margins at home), adding overseas ports, logistics and marine services at lower returns, with net debt of ~1.9x EBITDA and EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} in FY27-29E on our numbers (${n0((Math.pow(F.eps[2] / 55.58, 1 / 3) - 1) * 100)}% a year from FY26).` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E EBITDA, above the stock's own forward EV/EBITDA median since Apr-2021 (${n1(OWN.med)}x). The infrastructure-asset set trades ${pc2(sectorMv)} against its five-year medians, so our multiple is ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr), less net debt of ₹${n0(nd27)} cr at Sep-27E and minorities: {{dcf.tp|inr}} ({{dcf.upside|chg}}), ${rating}. The street (median ₹${n0(medTp)}) uses 16-17x on similar EBITDA: the gap is the multiple, not the earnings.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Medium', upDown || 'Already below'],
      ['Domestic volume back to double digits ex-NQXT', 'Medium', 'Monthly cargo updates; Krishnapatnam restart; Gulf shipping'],
      ['FY27 EBITDA guidance raised after H1', 'Medium', `Each ₹1,000 cr of Sep-28E EBITDA ≈ ₹${perK(1000)} a share at ${MULT.base}x`],
      ['A market re-rating of infrastructure assets', 'Low-Medium', `With no sector move the own median (${n1(OWN.med)}x) gives ~₹${X.atMult(X.half(OWN.med))}`],
      ['Vizhinjam stake sale completes at the MSC value', 'Medium', 'Kerala approval; cash of ~US$1.4 bn'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Domestic volume stays at 2-4% (share loss, Gulf disruption, coal imports fall)', 'Medium', 'Our bear case gives {{scen.bear.tp|inr}}'],
      ['A large overseas acquisition (e.g. talk of Associated British Ports) at a high price, with leverage up to 2.5x', 'Medium', 'Returns diluted; country and currency risk'],
      ['Group-level event (regulatory, legal, funding) hits all Adani stocks', 'Low-Medium', 'The stock fell 36% in two weeks in Jan-Feb 2023'],
      ['Concession renewals (Gujarat ports from 2028, Mundra 2031) on worse terms', 'Low-Medium', 'The Mundra cluster was ~20% of group revenue in Q1FY27'],
      ['Haifa (Israel) and Gulf offshore marine stay disrupted', 'Medium', 'International and marine margins'],
      ['Logistics keeps losing rail share', 'Medium', 'Small in EBITDA (~4%) but a sign of competition'],
    ], source: 'GAM Research; AR FY26; Q1FY27 call; broker notes as cited' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would be buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers.`,
      `**This is a multiple call, not an earnings call.** Our Sep-28E EBITDA (₹${n0(ebSep)} cr) is close to the street's; the street pays 16-17x, the stock's own history ${n1(OWN.med)}x. Each 1x on the multiple is ~₹${n0(ebSep / shares)} a share.`,
      '**What would change our mind:** domestic volume growth back near 10% without acquisitions, FY27 EBITDA guidance raised, or a disciplined answer on large overseas deals.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Cargo share (India)', v: '27.6%', d: 'Q1FY27; containers 44.8%' },
      { k: 'Domestic ports margin', v: `${n1(X.Q1.domEbitda / X.Q1.domRev * 100)}%`, d: 'Q1FY27 EBITDA margin' },
      { k: 'Net debt ÷ EBITDA', v: `${C.q1fy27.netDebtToEbitda}x`, d: 'Jun-2026 (company)' },
      { k: 'EV ÷ FY28E EBITDA', v: `${n1(fwdEvNow)}x`, d: `own forward median ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['MMT', 'Million metric tonnes of cargo.'],
      ['TEU', 'Twenty-foot equivalent unit: one standard 20-foot container.'],
      ['Concession', 'A right granted by a government (here usually a state maritime board) to build and run a port for a fixed period, often 30 years.'],
      ['Major / non-major ports', 'Major ports belong to the central government (12); non-major ports are under state governments and are often run by private operators.'],
      ['Transhipment', 'Moving a container from one ship to another at a hub port, rather than to or from land.'],
      ['Dry bulk / liquids / containers', 'Loose cargo such as coal and iron ore / oil, gas and chemicals / goods in containers.'],
      ['MMLP', 'Multi-modal logistics park: a hub where rail, road and warehousing meet.'],
      ['Take-or-pay', 'A contract where the customer pays for a set volume whether or not it uses it (NQXT).'],
      ['Equity-accounted JV', 'A joint venture whose profit is added as one line (share of profit), not consolidated line by line.'],
      ['SEZ', 'Special economic zone: an area with tax and customs benefits; APSEZ leases land in the Mundra SEZ.'],
      ['EV/EBITDA', 'Market value plus debt and minorities, less cash and investments, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['Minority interest', 'The share of a subsidiary owned by outside shareholders (e.g. partners in Haifa and Colombo West).'],
      ['Related-party transaction', 'A deal between the company and its promoters or their companies (e.g. NQXT).'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended cost of debt and equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': 'Krishnapatnam Port acquired (75% in Oct-2020) and Dighi.',
  'sales@FY22': '+36%: full year of Krishnapatnam; Gangavaram and Sarguja Rail added in FY22-23.',
  'sales@FY24': '+28%: Haifa (Jan-2023) and Karaikal (Apr-2023) in for the full year.',
  'sales@FY25': 'Screener ₹30,475 cr; the company shows ₹31,079 cr incl. the ₹603 cr Ennore stake-sale gain.',
  'sales@FY26': '+27%: logistics (trucking, forwarding), marine (Astro Offshore) and NQXT from 23-Dec-2025.',
  'interest@FY26': '₹4,654 cr: higher borrowings and NQXT debt.',
  'capex@FY26': '₹15,320 cr (company).',
  'pat@FY26': 'Profit to owners ₹12,806 cr; EPS ₹55.58 on 230.4 cr year-end shares (company ₹58.23 on weighted shares).',
  'ebitda@Q1FY27': 'Screener ₹6,253 cr is after a ₹288 cr JV contra line; company EBITDA ₹6,541 cr.',
  'otherIncome@Q1FY27': 'Includes ₹518 cr of dividends from the Mundra CT-3 and CT-4 JVs.',
  'sales@FY27E': 'GAM: domestic ports +11%, international ports +54% (full year of NQXT).',
  'ebitda@FY28E': 'GAM: domestic ports margin 73%, international 42%.',
  'capex@FY27E': 'GAM: guidance ₹12,000-14,000 cr; ₹90,000-1,00,000 cr over FY27-31.',
};

module.exports = { risks, glossary, statementNotes };
