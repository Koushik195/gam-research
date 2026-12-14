// Gujarat Energy report, part 3: city gas, gas trading, other assets and stakes, competitive advantage.
const X = require('./GUJENERGY.ctx');
const { C, F, SA, SG, QS, n0, n1, build, CB, INV, price } = X;
const QL = QS.map(q => q.q), FY = SA.map(a => a.fy), yrs = [...FY, ...F.years], v2 = v => v.toFixed(2);

const cgd = {
  id: 'cgd', nav: 'City gas', kicker: 'Segment 1', title: 'City gas: CNG grows every year, Morbi comes and goes with the propane price',
  blocks: [
    { p: `City gas sold 8.69 mmscmd in FY26 and earned ₹1,956 cr of EBITDA, or ₹6.2 per unit (scm). Two very different customers sit inside it. **CNG** has grown every year and now makes up 3.8 mmscmd. **Morbi**, a large cluster of ceramic tile makers in Gujarat, has gone from most of the industrial volume to whatever is left after propane.` },
    { pair: [
      { type: 'stacked', title: 'CNG up 72% in four years; industry down 46%', unit: 'City gas volume (mmscmd)', x: FY, series: [['Industry', 'cgdVolInd'], ['CNG', 'cgdVolCng'], ['Homes', 'cgdVolDom'], ['Shops', 'cgdVolCom']].map(([name, k]) => ({ name, values: SA.map(a => a[k]), fmt: 'n1' })), minLabel: 0.6, source: 'Investor presentations, annual reports' },
      { type: 'column', title: 'Morbi: 0.4 in April, 8 in May-June, 3 in August', unit: 'Gas sold to Morbi (mmscmd)', x: SG.morbi.labels, series: [{ name: 'Morbi', values: SG.morbi.values, fmt: 'n1' }], labels: 'all', source: 'Q4FY26 call (1-Jun-2026); Q1FY27 call and presentation (12-Aug-2026)' },
    ] },
    { h: 'Morbi: gas against propane' },
    { p: 'In August 2026 the company sold gas in Morbi at about ₹78 per scm, while propane cost about ₹65 for the same heat. Propane users were burning the equivalent of 5.3-5.4 mmscmd, against 3 for the company. The plants still on gas are the ones too small, or too short of space, for propane tanks. Management thinks 1.8-2.0 mmscmd is the floor. Contracts run one month at a time, so this volume can leave quickly. The company is studying sites for its own propane import terminal, which would let it serve both fuels.' },
    { h: 'CNG and other factories' },
    { p: 'CNG grew 13% in the June quarter (12% in Gujarat, 19% outside). Management expects 12-13% for the next couple of years. Factories outside Morbi take 2.0-2.2 mmscmd. The target is 3 mmscmd in 18-24 months as pipes reach Ahmedabad Rural, Thane, Dahej and Dadra & Nagar Haveli; 86 factories joined in the June quarter.' },
    { exhibit: { type: 'table', title: 'Our city gas build', head: ['', 'FY26', ...F.years], rows: [
      ['Morbi (mmscmd)', '~2-2.5', ...CB.parts.morbi.map(n1)], ['Other industry', '~2', ...CB.parts.otherInd.map(v2)], ['CNG', '3.43', ...CB.parts.cng.map(v2)], ['Homes', '0.82', ...CB.parts.domestic.map(v2)], ['Shops', '0.16', ...CB.parts.commercial.map(v2)],
      { hl: true, cells: ['**Total volume (mmscmd)**', '**8.69**', ...build.map(r => `**${v2(r.vol)}**`)] },
      ['Net revenue per scm (₹)', n1(CB.base.real), ...build.map(r => n1(r.real))], ['EBITDA per scm (₹)', n1(CB.base.margin), ...build.map(r => n1(r.mgn))],
      ['Revenue (₹ cr)', n0(X.A26.cgdRev), ...build.map(r => n0(r.mRev))], { hl: true, cells: ['**EBITDA (₹ cr)**', `**${n0(X.A26.cgdEbitda)}**`, ...build.map(r => `**${n0(r.mE)}**`)] },
    ], source: 'Annual report FY26, Q1FY27 call; GAM estimates. The FY26 split between Morbi and other industry is approximate. FY27E includes the actual June quarter (12.34 mmscmd, ₹5.18 per scm).' } },
    { callout: `**So what:** we use ₹5.6 per scm for FY28-29E, at the low end of the company\'s ₹5.5-6.5 range. One rupee per scm on FY28E volume is about ₹${n0(CB.vol[1] * 36.5)} cr of EBITDA, or ₹${n0(CB.vol[1] * 36.5 * X.MULT.base / X.sh)} a share at our multiple. One mmscmd more or less in Morbi is about ₹${n0(36.5 * CB.margin[1])} cr, or ₹${n0(36.5 * CB.margin[1] * X.MULT.base / X.sh)} a share.` },
  ],
};

const trading = {
  id: 'trading', nav: 'Gas trading', kicker: 'Segment 2', title: 'Gas trading: ₹731 cr in one quarter, ₹1,100-1,200 cr in a normal year',
  blocks: [
    { p: 'The trading arm buys LNG cargoes and domestic gas and sells to fertiliser makers (1.6 mmscmd), other city gas firms (0.5), chemicals, steel and power. Its largest customer is its own sister business: 8.9 of 12.2 mmscmd in the June quarter. It needs almost no capital. About 20% of its gas is on long-term contracts, 12.5% is domestic and 67% is spot.' },
    { pair: [
      { type: 'column', title: 'Trading EBITDA: the June quarter was not normal', unit: 'Gas trading EBITDA (₹ crore)', x: ['Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'EBITDA', values: [236, 409, 731], fmt: 'num' }], labels: 'all', source: 'Management, Q1FY27 call' },
      { type: 'column', title: 'We expect ₹1,150-1,300 cr a year', unit: 'Gas trading EBITDA (₹ crore)', x: ['FY25', 'FY26', ...F.years], series: [{ name: 'EBITDA', values: [1222, 1335, ...F.seg.trd.adjEbitda.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Annual report FY26, note 57; GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Why FY26 and Q1FY27 overstate a normal year', head: ['Item', 'Amount', 'Why it may not repeat'], wide: [2], rows: [
      ['Payment from GSPC LNG under a take-or-pay contract (FY26)', '₹216 cr', 'Paid in shares of GSPC LNG, not in cash. ICICI Securities says it sits outside the segment results, so it lifted company profit rather than the trading line'],
      ['Customs duty refund (FY26)', '~₹50 cr', 'One-off'],
      ['Oil-linked contracts in a rising market (Q1FY27)', 'Part of ₹731 cr', 'The purchase price follows an average of past oil prices, so it lagged the market. Management says the gain will not turn into a loss'],
      ['Mark-up on sales to the city gas arm', 'Not disclosed', 'Real profit for the group, but the split between the two businesses is the company\'s choice'],
    ], source: 'Annual report FY26, note 6.4; ICICI Securities (2-Jun-2026) for the customs refund; Q1FY27 call' } },
    { callout: `**So what:** management kept its guidance of ₹1,100-1,200 cr after a ₹731 cr quarter, "on a conservative basis". We take ₹${n0(F.seg.trd.adjEbitda[0])} cr for FY27E and ₹${n0(F.seg.trd.adjEbitda[1])} cr for FY28E. The profit is real but uncertain, which is why every broker values it at a lower multiple than city gas. New long-term LNG from TotalEnergies began in 2026 and from Uniper starts in 2028.` },
  ],
};

const other = {
  id: 'other', nav: 'Other assets and stakes', kicker: 'Segments 3 and 4, and investments', title: 'Other assets: one good stake, three weak ones',
  blocks: [
    { p: 'Oil and gas production (₹28 cr of EBITDA in FY26) and wind power (₹46 cr) are small and steady. The stakes matter more, and most of them lose money. On paper they are worth ₹2,158 cr.' },
    { exhibit: { type: 'table', title: 'Unlisted stakes (₹ crore)', head: ['Company', 'Stake', 'Book value', 'FY26 profit (100%)', 'What to know'], wide: [4], rows: [...INV.items.map(i => [i.name, `${i.pct}%`, i.book < 1 ? '0.05' : n0(i.book), i.pat26 < 0 ? `−${n0(-i.pat26)}` : n0(i.pat26), i.note.replace(/Rs/g, '₹')]), { hl: true, cells: ['**Total**', '', `**${n0(INV.book)}**`, '', '**Motilal Oswal values them at 0.8x book; so do we**'] }], source: 'Annual report FY26, notes 6-7 and form AOC-1; Q1FY27 call; CARE (19-Aug-2026)' } },
    { bullets: [
      `**Sabarmati Gas** earned ₹283 cr in FY26; our share is ₹141 cr. At 0.8x book the whole group of stakes is worth ₹${n0(INV.book * 0.8)} cr, which is about 12 times that share alone. So the value rests on Sabarmati.`,
      '**GSPC LNG** used about 18% of its Mundra terminal in FY26, lost ₹413 cr and owes ₹2,984 cr. It counts as a subsidiary because Gujarat Energy controls the board with 36.80%. In FY26 Gujarat Energy put ₹445 cr more into it by taking shares instead of money it was owed. It may be asked to do so again.',
      '**The power plants** (GSPC Pipavav and GSEG) ran at about 1-6% of capacity because LNG is too costly for power. Gujarat Energy added ₹93 cr to GSEG in FY26.',
      '**Listed stakes:** only a ₹45 cr holding in Gujarat Industries Power. It is too small to value separately and stays at its March 2026 value.',
    ] },
    { callout: `**So what:** if the stakes were worth nothing, our target would be about ₹${n0((INV.book * 0.8) / X.sh)} lower and the rating would be HOLD.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: strong in pipes and pumps, weak in factories and trading',
  blocks: [
    { verdicts: [
      ['Gas pipes and CNG stations in Gujarat', 'Strong', '~45,900 km of pipe and 844 stations, the largest network in India', 'Costly to copy. Pays off most in CNG and homes'],
      ['Licence exclusivity', 'Moderate', 'Rivals are kept out until the exclusive period ends (CARE); two neighbours have filed complaints at the regulator over area rights', 'The protection is for a limited time'],
      ['Factory customers', 'Weak', 'Morbi moved from gas to propane and back within months; one-month contracts', 'The cheapest fuel wins'],
      ['Gas trading', 'Moderate', 'Third in India, 490+ LNG cargoes since 2009, contracts with all major suppliers', 'Scale helps in a crisis. No control over prices'],
      ['Balance sheet', 'Strong', 'No bank debt, AAA, ₹7,000+ cr of cash', 'An advantage only if it is used well'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'Q1FY27 presentation and call; annual report FY26; CARE (19-Aug-2026); GAM Research' },
    { callout: '**Honest verdict:** a good local network with one swing customer group it cannot control. CNG and homes were about half of volume in FY26, and they are the part worth paying for.' },
  ],
};

module.exports = { cgd, trading, other, moat };
