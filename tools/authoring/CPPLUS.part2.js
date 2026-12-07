// Aditya Infotech report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./CPPLUS.ctx');
const { C, D, SA, SQ, QL, n0, n1, rup = s => String(s).replace(/Rs ?/g, '₹') } = X;
const B = C.business, ST = C.stqc;
const f26 = SA.find(r => r.fy === 'FY26');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s biggest CCTV brand: designs in India and Taiwan, builds at Kadapa, sells through dealers',
  blocks: [
    { p: `Aditya Infotech sells video-surveillance equipment under its own brand, **CP PLUS**: analogue (HD) and IP cameras, the recorders that store their video (DVRs and NVRs), access-control and attendance devices, networking accessories, cloud storage and AI video analytics. ${rup(B.what)} Almost all revenue is earned in India (exports ₹7 cr in FY26). The rest of revenue comes mainly from distributing **Dahua** products: Aditya has been the exclusive Indian distributor of the Chinese brand for about 16 years, a business now shrinking because most Dahua cameras cannot be certified under India's rules.` },
    { exhibit: { type: 'table', title: 'What it sells and to whom (FY26)', head: ['Item', 'Detail'], wide: [1], rows: [
      ['Own brand vs distribution', `CP PLUS ${B.cpplusShare.find(r => r[0] === 'FY26')[1]}% of FY26 revenue (87% in Q1FY27); Dahua and others the rest, Dahua ~10% (MOSL's RHP-based chart). Own-brand margins are about 3x the distribution margin (management)`],
      ['Product mix', `IP products ${B.ipShare.at(-1)[1]}% of the CP PLUS portfolio in Q1FY27 (73% in Q4FY26, ~70% in Q2FY26); IP cameras cost ~2.7x analogue ones (MOSL)`],
      ['Customers', rup(B.customers)],
      ['Channel', 'Distributors and dealers fulfil and service; system integrators (SIs) install larger projects; 141 co-funded CP PLUS Galaxy stores; a new direct team for enterprise and government specification (Q1FY27)'],
      ['Manufacturing', rup(B.capacity)],
      ['R&D', 'DSIR-recognised labs in Noida and Ahmedabad, a Taiwan R&D subsidiary (Feb-2026), Bengaluru opening; new corporate office and R&D centre opened 2-Aug-2026'],
    ], source: 'AR FY26; Q1FY26-Q1FY27 calls and presentations; MOSL initiation (19-Aug-2026)' } },
    { pair: [
      { type: 'line', title: 'CP PLUS own brand: 86-87% of revenue since Q2FY26', unit: '% of revenue', x: B.cpplusShare.filter(r => /^Q/.test(r[0])).map(r => r[0]), series: [{ name: 'CP PLUS share', values: B.cpplusShare.filter(r => /^Q/.test(r[0])).map(r => r[1]), fmt: 'pct0' }], labels: 'all', min: 80, max: 90, source: 'Company calls' },
      { type: 'line', title: 'IP products: 70% to 79% of the CP PLUS portfolio', unit: '% of CP PLUS portfolio', x: B.ipShare.map(r => r[0]), series: [{ name: 'IP share', values: B.ipShare.map(r => r[1]), fmt: 'pct0' }], labels: 'all', min: 60, max: 85, source: 'Company calls' },
    ] },
    { callout: '**How it makes money:** CP PLUS is a brand-and-distribution company that now also manufactures. It designs products (with chips bought from Taiwanese, US and Japanese suppliers), assembles them at Kadapa, and sells them through a dealer network that installers trust. Profit depends on three things: how much of the market it holds, how quickly it can pass on component costs (chips and memory are ~35% of the bill of materials), and how much of each camera it makes itself (housings, cables and lenses are being brought in-house).' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From IT distributor to listed market leader: the Dixon JV, the buy-out, the IPO and the QIP',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event'], wide: [1], rows: C.history.map(r => r.map(rup)), source: 'AR FY26 (notes 9, 21, 58, 62); IPO track record (ICICI Securities); NSE filing (25-Sep-2026); Q4FY26 and Q1FY27 calls' } },
    { callout: `**The Dixon link, dated.** ${rup(C.dixon)} Dixon's Vice Chairman and MD, Atul B. Lall, sits on Aditya's board as a non-executive director (since Sep-2024). There is no remaining manufacturing JV: the AIL Dixon plant is 100% Aditya's and consolidated since 18-Sep-2024.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A market reshaped by one rule: STQC certification pushed Chinese brands out',
  blocks: [
    { p: `${rup(D.industry.size)} ${rup(D.industry.structure)}` },
    { exhibit: { type: 'table', title: 'The STQC rule and what it did', head: ['Item', 'Detail'], wide: [1], rows: [
      ['The rule', rup(ST.rule)], ['Effect on the market', rup(ST.effect)], ['Supply chain', rup(ST.bom)], ['Policy risk', rup(ST.risk)], ['Component prices', rup(D.industry.pricing)],
    ], source: 'Q1FY27 call (13-Aug-2026); AR FY26 MD&A; Q4FY26 presentation and call; MOSL (19-Aug-2026)' } },
    { callout: '**So what:** the market CP PLUS operates in today is a protected one. The rule does not stop Indian brands (40+ are certified) or global non-Chinese brands, but it removed the two companies that set prices at the low end. That is why CP PLUS could double its share and raise prices at the same time. A rule can also be relaxed.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Aditya Infotech? Yes, in revenue, share and margin, all at once',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches revenue?', 'Reaches profit?', 'Evidence'], wide: [3], rows: [
      ['STQC removes Chinese brands', 'Yes', 'Yes', 'Market share 20.2% (FY25) to 43.3% (FY26); revenue +36% FY26, +89.5% Q1FY27'],
      ['Shift from analogue to IP cameras', 'Yes', 'Yes', 'IP share of CP PLUS 70% (Q2FY26) to 79% (Q1FY27); IP ~2.7x analogue price'],
      ['Dahua distribution fading', 'No (shrinks)', 'Yes (mix)', 'Own-brand margins ~3x distribution; Dahua to ~₹100-150 cr in FY27'],
      ['Localisation (housings, cables, lenses)', 'No', 'Yes, gradually', '"A couple of basis points" each (Q1FY27 call); housing plant Q3FY27, cable JV by Mar-2027'],
      ['Memory and SoC inflation', 'Yes (prices)', 'With a lag', 'Prices up 10-20% by Aug-2026; gross margin 31.8% (Q4FY26) to 30.8% (Q1FY27) as cheap stock ran out'],
      ['Government and enterprise projects', 'Yes', 'Mixed', 'Enterprise and government ~30% of revenue (Q1FY26 call); new direct specification team and CP PLUS Pro series by Q4FY27 (Q1FY27 call)'],
    ], source: 'Q2FY26-Q1FY27 calls; AR FY26; MOSL (19-Aug-2026)' } },
    { pair: [
      { type: 'column', title: 'Revenue by quarter: ₹636 cr to ₹1,402 cr in two years', unit: '₹ crore', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Operating EBITDA by quarter: ₹41 cr to ₹204 cr', unit: '₹ crore', x: QL, series: [{ name: 'EBITDA (excl. other income)', values: SQ.map(q => q.ebitdaOp), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { callout: `**Verdict:** the tailwind reaches every line. Q1FY27 revenue was ₹${n0(SQ.at(-1).rev)} cr against ₹${n0(SQ[0].rev)} cr two years earlier (+${Math.round((SQ.at(-1).rev / SQ[0].rev - 1) * 100)}%), and operating EBITDA ₹${n0(SQ.at(-1).ebitdaOp)} cr against ₹${n0(SQ[0].ebitdaOp)} cr (${n1(SQ.at(-1).ebitdaOp / SQ[0].ebitdaOp)}x). The honest caveat is that most of this came from a regulatory change, not from a lasting cost or technology edge (see the moat chapter). The FY26 operating margin of ${n1(f26.opm)}% has never been tested by a price war among certified brands.` },
  ],
};

module.exports = { business, history, industry, tailwind };
