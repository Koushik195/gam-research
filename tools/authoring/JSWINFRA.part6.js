// JSW Infrastructure report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./JSWINFRA.ctx');
const { ruleText } = require('../../src/ratings');
const { C, F, n0, n1, pc2, price, OWN, MULT, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, fwdPe, shares, nd27Qip, sectorMv, Q1 } = X;
const perK = v => n0(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA
const upDown = price > sellAbove ? `Price is above the sell level (₹${n0(sellAbove)})` : price < buyBelow ? 'Already below' : `a ~${Math.round((1 - buyBelow / price) * 100)}% fall from ₹${n0(price)} would make it a BUY`;
const G = C.guidance, Q = C.q1fy27;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: real, group-anchored growth that the price already pays for; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** India's second-largest private port operator (${C.fy26.cargo} MMT handled in FY26, about half of it for JSW group companies), now adding rail and container logistics, with net cash of ₹${n0(Q.netCash)} cr after the Jun-2026 QIP and a plan to roughly double EBITDA by FY28 (company: ~₹${n0(G.fy27.ebitda)} cr FY27, ~₹${n0(G.fy28.ebitda)} cr FY28). On our numbers EBITDA is ₹${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr and EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} in FY27-29E.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E EBITDA. The stock's own forward EV/EBITDA median since Jun-2024 is ${n1(OWN.med)}x; the infrastructure-asset set trades ${pc2(sectorMv)} against its own medians over the same window, so we use ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr), less net debt of ₹${n0(nd27Qip)} cr at Sep-27E (after the QIP cash) and minorities: {{dcf.tp|inr}} ({{dcf.upside|chg}}), ${rating}. The street (median ₹${n0(medTp)}) uses 18-23x on similar FY28 EBITDA: the gap is mostly the multiple.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Medium', upDown],
      ['The FY28 projects (slurry pipeline, Jatadhar, Kolkata, Murbe) start on time', 'Medium', `Each ₹500 cr of Sep-28E EBITDA ≈ ₹${perK(500)} a share at ${MULT.base}x`],
      ['Third-party cargo share rises above half', 'Low-Medium', `Q1FY27: ${Q1.thirdPartyPct ?? 48}% third-party`],
      ['Logistics reaches its FY28 guidance (₹' + n0(G.fy28.logEbitda) + ' cr EBITDA)', 'Medium', 'Rake additions; Navkar ICD volumes; rail-freight margins'],
      ['A market re-rating of infrastructure assets', 'Low-Medium', `With no sector move the own median (${n1(OWN.med)}x) gives ~₹${X.atMult(X.half(OWN.med))}`],
    ], source: 'GAM Research; Q1FY27 presentation and call' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Project delays push the EBITDA step-up from FY28 into FY29', 'Medium', 'Our bear case gives {{scen.bear.tp|inr}}'],
      ['JSW Steel slows its expansion or moves cargo elsewhere (31% of FY26 revenue)', 'Low-Medium', 'Volume and pricing on the group contracts'],
      ['More related-party purchases from promoter entities (rakes in Feb-2026 at ₹1,210 cr EV, per MOSL)', 'Medium', 'Price paid vs returns; CARE lists support to related parties as a rating sensitivity'],
      ['Gulf disruption keeps Fujairah shut longer', 'Medium', `Company: ₹65-70 cr of Q1FY27 port EBITDA lost (CFO)`],
      ['Capex overruns (₹16,500 cr over FY27-28 guided) turn net cash into net debt faster', 'Medium', `Our model has net debt of ₹${n0(nd27Qip)} cr at Sep-27E after the QIP cash`],
      ['Logistics stays a low-margin business', 'Medium', 'Navkar earned a ~17% EBITDA margin in Q1FY27'],
    ], source: 'GAM Research; AR FY26; Q1FY27 call; CARE (22-Sep-2026); MOSL (21-Jul-2026)' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would be buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers.`,
      `**This is mostly a multiple call.** Our Sep-28E EBITDA (₹${n0(ebSep)} cr) is below the company's FY28 guidance on timing; the street pays 18-23x, our multiple is ${MULT.base}x. Each 1x on the multiple is ~₹${n0(ebSep / shares)} a share.`,
      '**What would change our mind:** the three large FY28 projects commissioned on time, third-party cargo growing faster than group cargo, or a fall in the price.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Cargo handled', v: `${C.fy26.cargo} MMT`, d: `FY26; Q1FY27 ${Q.cargo} MMT` },
      { k: 'Ports EBITDA margin', v: `${n1(Q.portEbitda / Q.portRev * 100)}%`, d: 'Q1FY27' },
      { k: 'Net cash', v: `₹${n0(Q.netCash)} cr`, d: 'Jun-2026, after the QIP (company)' },
      { k: 'EV ÷ FY28E EBITDA', v: `${n1(fwdEvNow)}x`, d: `own forward median ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['MMT / MTPA', 'Million metric tonnes of cargo / million tonnes a year of capacity.'],
      ['TEU', 'Twenty-foot equivalent unit: one standard 20-foot container.'],
      ['Concession', 'A right granted by a government or port authority to build and run a terminal for a fixed period, often 30 years.'],
      ['Major / non-major ports', 'Major ports belong to the central government; non-major ports are under state maritime boards and are often run by private operators.'],
      ['Captive / anchor cargo', 'Cargo from the group\'s own companies (here mainly JSW Steel and JSW Energy).'],
      ['Third-party cargo', 'Cargo from customers outside the JSW group.'],
      ['ICD / CFS', 'Inland container depot / container freight station: places away from the port where containers are stored and cleared by customs (Navkar).'],
      ['Rake', 'A full train of wagons; the company owns rakes that carry cargo by rail.'],
      ['Slurry pipeline', 'A pipeline that moves iron-ore fines mixed with water from mine to plant (the Odisha project for JSW Steel).'],
      ['QIP / OFS', 'Qualified institutions placement: new shares sold to institutions / offer for sale: existing shares sold by a holder (here the promoter trust).'],
      ['Minimum public shareholding', 'The rule that at least 25% of a listed company must be held by the public, i.e. promoters may hold at most 75%.'],
      ['EV/EBITDA', 'Market value plus debt and minorities, less cash and investments, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own median multiple over the same window, on the valuation date.'],
      ['Minority interest', 'The share of a subsidiary owned by outside shareholders (e.g. the ~30% of Navkar not owned).'],
      ['Related-party transaction', 'A deal between the company and its promoters or their companies (e.g. the Feb-2026 rake purchase).'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended cost of debt and equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY25': '+17%: Navkar consolidated from Oct-2024 (logistics revenue ₹250 cr).',
  'sales@FY26': '+20%: full year of Navkar (logistics ₹715 cr) and the rake companies from 3-Feb-2026.',
  'pat@FY26': `Profit to owners ₹${n0(C.fy26.patOwners)} cr after a ₹106 cr exceptional charge (Fujairah fire, Labour Code, forex); reported EPS ₹${C.fy26.eps} on weighted shares; EPS shown here is pro forma on the 233.0 cr post-QIP shares.`,
  'capex@FY26': `₹${n0(C.fy26.capex)} cr (company).`,
  'sales@FY27E': `GAM: ports +${X.AS.segments[0].growth[0]}%, logistics +${X.AS.segments[1].growth[0]}% (full year of the rakes, new rakes).`,
  'ebitda@FY28E': 'GAM: the slurry pipeline, Jatadhar and Kolkata come in; below the company\'s ~₹5,000 cr guidance on timing.',
  'capex@FY27E': `GAM ₹8,500 cr; company guides ₹${n0(G.capexFy27_28)} cr over FY27-28.`,
};

module.exports = { risks, glossary, statementNotes };
