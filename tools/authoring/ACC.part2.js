// ACC report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./ACC.ctx');
const { C, D, SA, Q1, n0, n1, bld, EPT, yr } = X;
const CAP = C.capacity, CQ = C.q1fy27;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s oldest cement brand: 40.4 MTPA in every region, 81% sold in bags, run as part of the Adani platform',
  blocks: [
    { p: `ACC Limited makes and sells cement (brands ACC Gold, ACC Concrete+, Buildcem) and ready-mix concrete across India. It has ${CAP.now}, including Asian Concretes and Cements (2.8 MTPA in Punjab and Himachal). In FY26 it sold ${n1(yr('FY26').salesMt)} MT of cement (consolidated), about 9% of India's ~491 MT, for revenue of ₹${n0(yr('FY26').sales)} cr; RMX added 38.5 lakh m³ and ₹1,936 cr. In Q1FY27 81% of volume was "trade" (bags through dealers to home-builders) and premium products were 44% of trade sales (Q1FY27 release). Ambuja owns 50.05% and Adani family companies a further 6.64%; the CEO and CFO are Ambuja's, and plants, brands and logistics are run as one "Adani cement" platform.` },
    { exhibit: { type: 'table', title: 'The parts of ACC', head: ['Part', 'What it is', 'Size'], wide: [1, 2], rows: C.business.parts, source: 'AR FY26 (MD&A, notes 6 and 48, subsidiary list); Q1FY27 release (24-Jul-2026); Q1FY27 call' } },
    { pair: [
      { type: 'column', title: 'Sales volume: 28.9 MT (CY21) → 43.9 MT (FY26); FY27E 42.4 MT', unit: 'Consolidated cement sales (MT; FY23 = 15 months)', x: [...SA.map(a => a.fy), 'FY27E'], series: [{ name: 'Sales volume', values: [...SA.map(a => a.salesMt), bld[0].vol], fmt: 'n1' }], labels: 'all', source: 'AR FY24, AR FY26; GAM estimate FY27E' },
      { type: 'column', title: 'Revenue per tonne: ₹5,400-5,900 (incl. RMX and grants)', unit: '₹ per tonne (Screener revenue ÷ cement volume)', x: [...SA.map(a => a.fy), 'Q1FY27'], series: [{ name: '₹/t', values: [...SA.map(a => a.revPerT), Q1.revPerT], fmt: 'num' }], labels: 'all', source: 'Screener.in; company volumes' },
    ] },
    { p: `**The MSA changes what ACC is.** Under the master supply agreement Ambuja and ACC make cement and clinker for each other. In FY26 ACC (standalone) sold ₹3,361 cr of goods to Ambuja and bought ₹4,011 cr from it; purchases of traded goods reached ₹6,777 cr (26% of revenue), against ₹4,080 cr a year earlier (AR FY26). In Q1FY27 Ambuja supplied ~3 MT to ACC (Q1FY27 call) and ACC blamed "higher MSA volumes with parent Ambuja" for its lower margin (release). ACC's volume and revenue are therefore partly the group's allocation decision, and its EBITDA per tonne partly a transfer-price decision.` },
    { callout: '**So what:** ACC is no longer a stand-alone cement company. It is a set of plants and a brand inside the Adani cement platform, with minority shareholders who will become Ambuja shareholders if the tribunal sanctions the merger. Its own P&L matters mainly as a check on the swap terms and on what happens if the merger is delayed.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From Holcim\'s Indian arm to a merger into Ambuja: ninety years, three owners, one swap ratio',
  blocks: [
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: C.history, source: 'AR FY24, AR FY26 (notes 20, 30, 43, 48); Adani media release (22-Dec-2025); ACC Q1FY27 release (24-Jul-2026); exchange filings on the NCLT order (29-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'Capacity: what ACC has and what is coming', head: ['Step', 'MTPA'], rows: CAP.path.filter(p => p[1] != null).map(p => [p[0], n1(p[1])]).concat([['Suspended for upgrades (temporary, per management)', '~3 (BOBCAPS)']]), source: CAP.pathSrc } },
    { callout: `**Pattern since 2022:** the new owner changed the year-end (a 15-month FY23), widened the MSA, bought out Asian Concretes, spent ₹1,400-2,100 cr a year on capex, shut old units for upgrades and, from FY26, moved ACC's spare cash to the parent. EBITDA per tonne fell from ₹${n0(EPT.CY21)} (CY21) to ₹${n0(EPT.FY26)} (FY26). The merger now on the table would turn each ACC share into 3.28 Ambuja shares.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian cement: demand +6-8% a year, capacity growing as fast, and two groups (UltraTech, Adani) with close to half the market',
  blocks: [
    { p: `${D.industry.demand.replace("Ambuja itself expected", "The Adani platform (Ambuja and ACC) expected")} ${D.industry.capacity}` },
    { exhibit: { type: 'table', title: 'What drives cement earnings (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'Direction for ACC'], wide: [1], rows: D.industry.drivers, source: D.industry.src } },
    { p: D.competition },
    { callout: '**So what:** demand is good, but capacity is being added as fast, so prices rise only when costs force them. ACC\'s answer is not its own: it depends on the Adani platform\'s cost programme, and on how much of the saving the MSA leaves in ACC rather than in Ambuja.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do India\'s construction tailwinds reach ACC\'s minority shareholders? Volume partly; margin not yet; value mainly through Ambuja',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches ACC', 'Verdict'], wide: [1], rows: [
      ['Housing (~55% of cement demand)', `Trade share 81% in Q1FY27 (+5 pp), premium 44% of trade (release)`, 'Yes, in mix'],
      ['Demand growth 6-8% a year', `Volume +13% in FY26 (incl. purchased cement) but −7% in Q1FY27 vs the industry's ~+10% (ICRA)`, 'Not in FY27 so far'],
      ['Infrastructure (~30%)', 'Group cut low-margin non-trade sales (Ambuja non-trade −21% in Q1FY27)', 'Deliberately not chased'],
      ['Consolidation', 'Adani and UltraTech bought most stressed capacity in 2022-25', 'Partly: prices still follow costs'],
      ['Group synergies (power, coal, logistics)', `Power cost ₹5.6/kWh (₹6.1), green power 31% (26%), lead 254 km (290 km) (release); but EBITDA/t ₹${n0(CQ.ebitdaPerT)}`, 'In costs, not yet in margin'],
      ['Merger into Ambuja', `3.28 Ambuja shares per ACC share; ACC trades ${n1(X.SWAPV.disc)}% below that value`, 'Value reaches holders through Ambuja'],
    ], source: 'ACC Q1FY27 release (24-Jul-2026); Q1FY27 call; ICRA (30-Sep-2026); AR FY26' } },
    { callout: `**Verdict:** the volume tailwind reaches ACC only as far as the group allocates it, and ACC's own margin has gone the other way (₹${n0(EPT.FY24)} → ₹${n0(EPT.FY26)} → ₹${n0(CQ.ebitdaPerT)} a tonne). Our forecasts take ₹${bld.map(r => n0(r.ept)).join(' / ')}. For a minority holder the bigger tailwind is the swap: once merged, ACC holders own a share of the whole platform's cost programme.` },
  ],
};

module.exports = { business, history, industry, tailwind };
