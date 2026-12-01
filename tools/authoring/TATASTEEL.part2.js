// Tata Steel report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./TATASTEEL.ctx');
const { C, D, SA, Q1, n0, n1 } = X;
const BU = C.business, CF = BU.fy26;
const sa = f => SA.find(a => a.fy === f);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A 36 MTPA steelmaker: 27 MTPA in India that earns the money, ~9 Mt in Europe that mostly does not',
  blocks: [
    { p: `Tata Steel is the Tata group's steel company (Tata Sons owns 31.8%). ${BU.summary} In FY26 the group delivered ${CF.deliveriesMt} Mt and reported revenue of ₹${n0(CF.revenue)} cr and EBITDA of ₹${n0(CF.ebitda)} cr (₹${n0(CF.ebitdaPerT)} a tonne). India delivered ${CF.indiaDeliveriesMt} Mt at ₹${n0(CF.indiaEbitdaPerT)} a tonne; the Netherlands earned €${CF.nlEbitdaEurM}m on revenue of €${n0(CF.nlRevenueEurM)}m; the UK lost £${-CF.ukEbitdaGbpM}m on £${n0(CF.ukRevenueGbpM)}m.` },
    { exhibit: { type: 'table', title: 'The four segments in FY26 (₹ crore; segment note)', head: ['Segment', 'External revenue', 'EBITDA', 'Margin', 'Deliveries', 'What it is'], wide: [5], rows: [
      ['India', n0(sa('FY26').indiaRev), n0(sa('FY26').indiaEbitda), n1(sa('FY26').indiaEbitda / sa('FY26').indiaRev * 100) + '%', '22.5 Mt', 'Jamshedpur, Kalinganagar, Meramandali, NINL, Ludhiana; downstream tubes, wires, tinplate'],
      ['Netherlands', n0(sa('FY26').nlRev), n0(sa('FY26').nlEbitda), n1(sa('FY26').nlEbitda / sa('FY26').nlRev * 100) + '%', '6.1 Mt', 'IJmuiden integrated plant: two blast furnaces, coke and gas plants, DSP'],
      ['UK', n0(sa('FY26').ukRev), n0(sa('FY26').ukEbitda), n1(sa('FY26').ukEbitda / sa('FY26').ukRev * 100) + '%', '2.2 Mt', 'Port Talbot hot-strip mill and downstream, fed by bought-in and Indian slab'],
      ['Others', n0(sa('FY26').othRev), n0(sa('FY26').othEbitda), '–', '–', 'Tata Steel Thailand (EAF), trading entities, Canadian iron ore, eliminations'],
      { hl: true, cells: ['**Group**', `**${n0(sa('FY26').sales)}**`, `**${n0(sa('FY26').coEbitda)}**`, `**${n1(sa('FY26').coEbitda / sa('FY26').sales * 100)}%**`, '**32.0 Mt**', ''] },
    ], source: 'AR FY26 note 43 (segment results before exceptional items, interest, tax and D&A); Q4FY26 presentation; India deliveries = Standalone + NINL' } },
    { pair: [
      { type: 'column', title: 'Standalone deliveries by quarter: record 6.2 Mt in Q4FY26, 5.2 Mt in Q1FY27 (shutdowns)', unit: 'Tata Steel Standalone deliveries (Mt)', x: X.SQ.map(q => q.q), series: [{ name: 'Mt', values: X.SQ.map(q => q.saDelMt), fmt: 'n2' }], labels: 'all', source: 'Quarterly results presentations' },
      { type: 'column', title: `India EBITDA as a share of the group: ${Math.min(...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => Math.round(sa(f).indiaEbitda / sa(f).coEbitda * 100)))}-${Math.max(...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => Math.round(sa(f).indiaEbitda / sa(f).coEbitda * 100)))}% in FY22-FY26`, unit: 'India EBITDA ÷ group EBITDA (%)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'India share', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => Math.round(sa(f).indiaEbitda / sa(f).coEbitda * 100)), fmt: 'pct0' }], labels: 'all', source: 'AR segment notes; GAM' },
    ] },
    { p: `**Raw materials.** India runs on captive iron ore from Jharkhand and Odisha, which is why its EBITDA per tonne sits at the top of Indian steel; coking coal is mostly imported (consumption cost ~US$184/t in Q1FY27). Several of the old mining leases expire in 2030, so the company is depreciating those assets faster (~₹1,200 cr a year extra). Europe buys both ore and coal in the market (BOB Capital's reason for a lower multiple), and the UK now buys substrate and Indian slab (1.2 Mt rising to ~1.8 Mt).` },
    { callout: `**So what:** India made ${Math.round(sa('FY26').indiaEbitda / sa('FY26').coEbitda * 100)}% of group EBITDA in FY26 and more than all of it in FY24-FY25. Every investment case on Tata Steel is an India steel case with a European option attached, and so far the option has mostly had negative value.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Simplified in India, still restructuring in Europe: NINL bought, seven subsidiaries merged, the UK blast furnaces closed',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['4-Jul-2022', 'Neelachal Ispat Nigam (Odisha, now 1.4 MTPA) acquired via TSLP for ₹12,100 cr', 'Losses at first; EBITDA ~₹1,000 cr in FY25, ₹1,236 cr in FY26, ₹498 cr in Q1FY27 (29% margin)'],
      ['28-Jun-2022', 'Shareholders approved a 10:1 share split (face value ₹10 → ₹1)', 'Share count ×10 (history adjusted)'],
      ['22-Sep-2022 → Jan-2024', 'Seven subsidiaries to be merged (TSLP, Tata Metaliks, Tinplate, ISWP, two mining companies; TRF withdrawn)', 'Shares 1,221 cr → 1,247 cr; minorities in the P&L fall'],
      ['15-Sep-2023 → FY25', 'UK: £1.25bn EAF plan with a UK grant of up to £500m; blast furnaces closed during 2024; grant agreement signed 11-Sep-2024', '₹2,492 cr restructuring provision and ₹2,601 cr impairment in FY24 (a loss year); UK EBITDA −₹4,134 cr in FY25'],
      ['Sep-2025', 'Netherlands: non-binding Joint Letter of Intent with the Dutch state and North Holland on decarbonisation (up to €2bn of public money)', 'No binding deal or capex yet'],
      ['Mar-2026', 'Ludhiana 0.75 MTPA scrap EAF commissioned (~₹3,200 cr); Thriveni Pellets (50.01%) acquired; TMILL +23% agreed (₹335 cr)', 'New minorities (₹1,613 cr NCI at Mar-26)'],
      ['23-Apr-2026', 'Dutch Environment Agency and Province announce intent to revoke permits and close the coke and gas plants early', 'Going-concern material uncertainty in TSN\'s FY26 accounts; DSP shut Apr-Aug 2026'],
      ['30-Jul-2026', 'NINL expansion by 4.8 MTPA (to 6.2 MTPA) approved at ₹33,873 cr; NINL to merge into Tata Steel', 'Capex of ~₹8,500 cr a year for four years; volume from ~FY31'],
    ], source: 'AR FY23 (NINL), AR FY24 note 43 (mergers), AR FY25 (UK EAF), AR FY26 (JLoI, TSN, NCI), Q4FY26 and Q1FY27 materials' } },
    { p: '**The European saga in one paragraph.** Europe made ₹12,164 cr of EBITDA in FY22 when steel prices spiked, then fell to ₹4,632 cr (FY23) and −₹7,612 cr (FY24, a blast-furnace reline in IJmuiden and the last year of Port Talbot\'s heavy end). The UK closed its blast furnaces in 2024 and became a rolling mill; its loss halved to £217m in FY26. The Netherlands recovered to €267m in FY26, but in April 2026 its regulator moved to close the coke and gas plants that feed the blast furnaces, and the auditors flagged a material uncertainty. The UK\'s answer (an EAF) is funded but late; the Netherlands\' answer (DRI-EAF with up to €2bn of state aid) is not yet agreed.' },
    { callout: '**So what:** in India the corporate actions have simplified the group and added cheap capacity (NINL earns a 27-29% margin). In Europe they have mostly been about stopping losses. None of the European steps yet shows a path to returns above the cost of capital.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Two different markets: Indian demand growing and protected; European demand flat and protected only by policy',
  blocks: [
    { p: `${D.industry.india} ${D.industry.costs}` },
    { exhibit: { type: 'table', title: 'What drives Tata Steel\'s spreads (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'Direction for Tata Steel'], wide: [1], rows: [
      ['India demand', 'Demand ~1.8x in eight years; FY26 India deliveries +8% for Tata', 'Supportive; Tata\'s own volume growth pauses after FY27'],
      ['India import protection', 'Safeguard duty 11.5% to Apr-2027, 11% to Apr-2028; anti-dumping probe on HR imports', 'Supportive but stepping down'],
      ['India prices', 'Realisation +₹5,991/t in Q1FY27; guided ~₹1,500/t lower in Q2', 'Past the peak in our numbers'],
      ['Coking coal and energy', 'Coal near US$250/t (spot) in Q1; West Asia added ~₹1,200 cr of cost in Q1', 'Negative near term'],
      ['EU and UK trade policy', D.industry.europe, 'Supportive for prices; does not fix Dutch regulation'],
      ['Dutch environmental regulation', 'Regulator moving to close IJmuiden\'s coke and gas plants (talks around 2028-29)', 'Negative: bought-in coke costs more; closure and transition capex'],
    ], source: 'Q1FY27 presentation and call (30/31-Jul-2026); Q4FY26 call; JSW Steel fact base for Indian prices and safeguard dates' } },
    { p: D.competition },
    { callout: '**So what:** in India Tata Steel rides the same tailwind as every steelmaker but is adding less capacity than JSW Steel in FY28-30; in Europe it depends on trade protection and on regulators. We assume Indian spreads ease from FY28 and Europe stays at thin margins.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do India\'s steel tailwinds reach Tata Steel\'s shareholders? Yes in India, diluted by Europe',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches Tata Steel', 'Verdict'], wide: [1], rows: [
      ['Infrastructure and construction demand', 'Tata Tiscon and Steelium volumes +30% YoY in Q1FY27; Aashiyana and DigECA GMV ~₹2,200 cr (+61%); Tiscon in ~97% of districts', 'Reaches it'],
      ['Auto, packaging, engineering', '\'Best ever\' Q1 in auto and special products (high-end +21% YoY); tinplate and wires at record volumes', 'Reaches it (mix)'],
      ['Import protection', 'India EBITDA/t ₹13,983 (FY25) → ₹15,213 (FY26) → ₹19,162 (Q1FY27)', 'Reaches it while it lasts'],
      ['Capacity growth', 'Kalinganagar Phase II done; NINL +4.8 MTPA only by ~2030; Maharashtra at the land stage', 'Weaker than at JSW Steel in FY28-30'],
      ['European protection and CBAM', 'UK quotas −60% and 50% tariff from 1-Jul-2026; EU safeguard tighter; UK loss narrowed to −£27m in Q1FY27', 'Partly: TSN\'s problem is the regulator, not prices'],
      ['Decarbonisation money', 'UK grant £500m (signed); Dutch support up to €2bn (non-binding)', 'A subsidy for capex Tata must still fund'],
    ], source: 'Q1FY27 presentation and call; Q4FY26 call; AR FY25-26; GAM' } },
    { callout: `**Verdict:** India's tailwind reaches Tata Steel in full on margin and mix, less on volume after FY27. Europe absorbs part of it: since FY23 Europe's cumulative EBITDA is ₹${n0(['FY23', 'FY24', 'FY25', 'FY26'].reduce((s, f) => s + sa(f).europeEbitda, 0))} cr against India's ₹${n0(['FY23', 'FY24', 'FY25', 'FY26'].reduce((s, f) => s + sa(f).indiaEbitda, 0))} cr.` },
  ],
};

module.exports = { business, history, industry, tailwind };
