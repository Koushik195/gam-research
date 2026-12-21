// JSW Infrastructure report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./JSWINFRA.ctx');
const { C, D, SA, Q1, n0, n1, yr } = X;
const B = C.business, F26 = C.fy26, Q = C.q1fy27;
const y26 = yr('FY26'), y25 = yr('FY25');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s second-largest private port operator: 186 mtpa on both coasts, half of it working for the JSW group',
  blocks: [
    { p: `JSW Infrastructure (incorporated in 2006, listed in Oct-2023) builds and runs ports and terminals on long concessions. ${B.what} It earns handling, storage and related charges per tonne; at terminals inside the government's major ports it shares 18-36% of revenue with the port authority (one terminal 52.5%; CARE). In FY26 it handled ${n1(F26.cargo)} MMT (+4%), ${n1(F26.indiaVol)} MMT of it in India; third parties were 48% of volume and the JSW group 52% (67% in FY23, per CARE). Revenue was ₹${n0(F26.revenue)} cr and operating EBITDA ₹${n0(F26.ebitda)} cr.` },
    { exhibit: { type: 'table', title: 'The two segments (FY26)', head: ['Segment', 'What it is', 'FY26 revenue, EBITDA margin'], wide: [1], rows: [
      ['Port operations', `${B.capacityMtpa} mtpa at Jun-2026: own ports at Jaigarh and Dharamtar (Maharashtra), terminals at Paradip, Ennore, New Mangalore, Mormugao (Goa), JNPA, Tuticorin and Kolkata, PNP Port, and the Fujairah liquid terminal plus two O&M contracts in the UAE`, `₹${n0(y26.portRev)} cr, ${n1(y26.portEbitda / y26.portRev * 100)}%`],
      ['Logistics', B.logistics, `₹${n0(y26.logRev)} cr, ${n1(y26.logEbitda / y26.logRev * 100)}%`],
    ], source: 'AR FY26 note 41; Q4FY26 (11-May-2026) and Q1FY27 (5-Aug-2026) presentations' } },
    { pair: [
      { type: 'hbar', title: 'Capacity by location: Jaigarh and Dharamtar are almost half', unit: 'Capacity (mtpa, Jun-2026)', x: B.capacityBy.map(p => p[0]), series: [{ name: 'mtpa', values: B.capacityBy.map(p => p[1]), fmt: 'n1' }], labels: 'all', source: B.capacityNote },
      { type: 'column', title: 'Third-party share of cargo: 33% (FY23) to ~48-49%', unit: 'Third-party cargo (% of volume)', x: ['FY23', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Third party', values: [yr('FY23').thirdPartyPct, y25.thirdPartyPct, y26.thirdPartyPct, Q1.thirdPartyPct], fmt: 'pct0' }], labels: 'all', source: 'CARE (22-Sep-2026) for FY23; company presentations' },
    ] },
    { callout: `**So what:** this is a port company built around one customer group. JSW Steel alone paid ₹${n0(y26.jswSteelRev)} cr (${n0(y26.jswSteelRev / y26.sales * 100)}%) of FY26 revenue; Jaigarh and Dharamtar exist largely to serve its Dolvi plant. That makes volume dependable (take-or-pay contracts at several assets) and growth visible (JSW Steel plans 50 mtpa by FY30), but it also means the company's growth plan is the group's plan, and some of its assets are bought from the group.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From captive jetties to a listed platform: IPO in 2023, Navkar in 2024, rakes from the promoter in 2026, a QIP in June',
  blocks: [
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: C.corporateActions, source: 'AR FY26; company presentations; MOSL (21-Jul-2026); DSIJ (26-Jun-2026); BSE shareholding via Screener.in' } },
    { exhibit: { type: 'table', title: 'Projects in hand (status in Jul/Aug-2026)', head: ['Project', 'Capex', 'Target', 'Status'], wide: [3], rows: C.projects, source: C.projectsSrc } },
    { callout: `**Pattern:** capacity grows in steps tied to JSW Steel (Dolvi, Odisha) and to government PPP awards; logistics grows by purchase (Navkar, the promoter's rake companies) and by ordering rakes. The QIP (23.0 cr shares at ₹${C.shares.qipPrice}, +11%) funds the next step and took the promoter below the 75% public-shareholding limit. Shares are ${n1(C.shares.postQip)} cr after it; our per-share numbers use that count.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Ports grow with trade and industrial capacity; private operators gain as the government hands berths to PPP operators',
  blocks: [
    { p: `${D.industry.structure} ${D.industry.westAsia}` },
    { exhibit: { type: 'table', title: 'What drives JSW Infrastructure\'s earnings (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'Direction'], wide: [1], rows: D.industry.drivers, source: 'Q4FY26 and Q1FY27 presentations and call; CARE (22-Sep-2026); GAM' } },
    { callout: '**So what:** unlike a pure trade-volume port, JSW Infrastructure grows when JSW Steel (and the group\'s power and cement businesses) add coastal capacity, and when it wins PPP berths. Both are lumpy. Its Indian volume grew 11% in Q1FY27, well above the market, mostly on group cargo at Jaigarh and Dharamtar.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does India\'s infrastructure tailwind reach shareholders? Through the JSW group\'s capex, yes; through third-party trade, only partly',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches JSW Infrastructure', 'Verdict'], wide: [1], rows: [
      ['Steel capacity on the coast', 'JSW Steel volume drove Jaigarh (+26%) and Dharamtar (+17%) in Q1FY27 (BOBCAPS); 36 mtpa of new capacity at the two ports for the Dolvi expansion', 'Reaches it: the strongest lever'],
      ['Port privatisation (PPP)', 'Tuticorin, Kolkata container and Kolkata outer terminal wins; JNPA liquid moved to full operations (Feb-2026)', 'Reaches it, at 18-52% revenue share'],
      ['Rail freight liberalisation', 'Rakes 42 to 80+ by Feb-2027; logistics EBITDA ₹20 cr to ₹73 cr (Q1FY26 to Q1FY27)', 'Reaches it; returns still unproven'],
      ['General trade growth (third-party cargo)', 'Third-party volume −1.9% in Q1FY27 (Fujairah); Paradip iron ore −4.2 MMT in FY26', 'Partly: third-party share has stalled at ~48%'],
      ['Gulf and global trade', 'Fujairah volume 1.60 to 0.17 MMT (Q1FY26 to Q1FY27); Oman port planned outside the Strait of Hormuz', 'Negative near term'],
    ], source: 'Q1FY27 presentation and call (Jul/Aug-2026); BOBCAPS (22-Jul-2026); Q4FY26 presentation' } },
    { callout: '**Verdict:** the tailwind that matters is the JSW group\'s own expansion, and it reaches the company almost one for one. The broader trade tailwind reaches it less: third-party volume did not grow in Q1FY27. We forecast port revenue +11% in FY27E and +40% in FY28E, almost all from capacity built for the group.' },
  ],
};

module.exports = { business, history, industry, tailwind };
