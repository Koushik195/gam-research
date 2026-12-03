// Allied Blenders report, part 2: what the company does, history & corporate actions, industry, tailwind test.
const X = require('./ABDL.ctx');
const { C, D, F, A, n0, n1, pc, SA, sa, FY26, LINES, YRS, rup, b } = X;
const IND = D.industry, ST = IND.structure, EU = IND.euromonitor, CP = C.capexProgramme;
const fy = ['FY24', 'FY25', 'FY26'], volX = [...fy, ...YRS];
const SRCB = 'Company earnings presentations (Q4FY26, Q1FY27); AR FY26; GAM Research';

const business = {
  id: 'business', nav: 'What the company does', kicker: 'Business', title: `What ABD does: ${n1(sa('FY26').vol)} mn cases of mostly whisky and ₹${n0(A.sales[b])} cr of net revenue; half the volume still sells at about ₹840 a bottle`,
  blocks: [
    { p: `Allied Blenders and Distillers (ABD) makes and sells Indian-made foreign liquor (IMFL), almost all of it whisky. It calls itself India's second-largest spirits company by volume: ${n1(sa('FY26').vol)} mn nine-litre cases in FY26 across 31 brands. Two brands make up three-quarters of that volume: **Officer's Choice**, launched in 1988 and the leader in "mass premium" whisky for more than a decade (${sa('FY26').ocVol} mn cases, 40%+ of its segment, the world's third-largest whisky by volume), and **ICONiQ White**, a 2022 launch at the bottom of the prestige price band that sold ${sa('FY26').iconiqVol} mn cases in FY26. Around them sit Officer's Choice Blue and Sterling Reserve B7 (both "millionaire" brands of 1 mn+ cases, both shrinking), brandy, rum and vodka line extensions, and since FY26 a luxury arm, **ABD Maestro**. The company collects ₹${n0(FY26.exciseDuty)} cr of excise for the states on top of its ₹${n0(A.sales[b])} cr of net revenue. It distils about a third of its own grain spirit (Rangapur, Telangana, and Aurangabad, Maharashtra), bottles at 37 units (own, leased and contract), reaches 80,000+ outlets in 30+ states and exports to 39 countries (₹${FY26.exportsNet} cr, ~6% of revenue; Officer's Choice is India's largest exported spirit brand, strongest in the Gulf).` },
    { pair: [
      { type: 'stacked', title: `Volume: P&A from ${sa('FY24').paVol} mn cases (FY24) to ${sa('FY26').paVol} mn (FY26); Mass Premium flat to down`, unit: 'Million 9-litre cases; FY27-29E = GAM', x: volX, series: [{ name: 'Prestige & Above', values: [...fy.map(y => sa(y).paVol), ...LINES.map(r => Math.round(r.paVol * 10) / 10)], fmt: 'n1' }, { name: 'Mass Premium & Others', values: [...fy.map(y => sa(y).mpVol), ...LINES.map(r => Math.round(r.mpVol * 10) / 10)], fmt: 'n1' }], minLabel: 2, source: 'Earnings presentations; India Ratings (FY24); GAM estimates' },
      { type: 'stacked', title: `Sales: P&A is ${n0(sa('FY26').paShareValue)}% of brand sales (FY26), ~${n0(LINES[2].paShareValue)}% by FY29E`, unit: '₹ crore, net of excise; FY27-29E = GAM', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'Prestige & Above', values: [sa('FY25').paRev, sa('FY26').paRev, ...LINES.map(r => Math.round(r.paRev))], fmt: 'num' }, { name: 'Mass Premium & Others', values: [sa('FY25').mpRev, sa('FY26').mpRev, ...LINES.map(r => Math.round(r.mpRev))], fmt: 'num' }, { name: 'Other operating revenue', values: [sa('FY25').others - 21, sa('FY26').others - 26, ...LINES.map(r => Math.round(r.other))], fmt: 'num' }], minLabel: 150, source: 'Earnings presentations (other income removed from "Others"); GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'The portfolio, from the bottom of the price ladder up', head: ['Tier (industry size)', 'ABD brands', 'Price, 750 ml (Maharashtra)', 'Where it stands'], wide: [1, 3], rows: [
      [`Mass Premium (~${ST.massPremium} mn cases)`, 'Officer\'s Choice whisky; Officer\'s Choice brandy and rum, Class 21 vodka, Jolly Roger rum', '~₹840', `18.9 mn cases, ₹1,589 cr, ₹839 a case in FY26 (−4% volume); 45%+ gross margin, low trade spend: the cash engine`],
      [`Prestige & semi-premium (~${ST.prestigeSemiPremium} mn)`, 'ICONiQ White, Officer\'s Choice Blue, Sterling Reserve B7; Golden Mist brandy, Srishti whisky', '~₹900-1,200', `ICONiQ ${sa('FY26').iconiqVol} mn cases (+88%); the others fell ~19% together; both get new packs in H2FY27`],
      [`Premium (~${ST.premium} mn)`, 'Sterling Reserve B10, Kyron brandy', '~₹1,500', 'Small; strongest in defence canteens; a premium whisky launch is promised for H2FY27'],
      [`Super-premium to luxury (~${ST.superPremiumLuxury} mn)`, 'ABD Maestro (80% owned; actor Ranveer Singh is partner): Arthaus blended malt Scotch and The Collective (34-year-old, 60 decanters), Woodburns, Yello Designer and Aodh Irish whiskies, Zoya and Pumori gins, Segredo Aldeia rum, Rangeela vodka, Russian Standard vodka (distributed for Roust)', '~₹1,500-5,300', 'Ten brands built, bought or partnered in a year; ~₹40 cr of revenue and ~₹41 cr of losses in FY26; 11 states, ~5,500 outlets'],
      { hl: true, cells: ['**Total P&A (all tiers above Mass Premium)**', '', '', `**${sa('FY26').paVol} mn cases, ₹${n0(sa('FY26').paRev)} cr, ₹${n0(sa('FY26').paReal)} a case: ${sa('FY26').paShareVol}% of volume, ${sa('FY26').paShareValue}% of brand sales**`] },
    ], source: SRCB } },
    { callout: `**So what:** ABD is a volume company learning to be a value company. Its P&A realisation (₹${n0(sa('FY26').paReal)} a case) is two-thirds of Radico's (₹1,834) because ICONiQ sells barely above Officer's Choice Blue; the real premium range is a start-up. The investment case is that mix, cheaper Scotch and own distilleries lift a 14% EBITDA margin towards 18%. The business today earns that margin on working capital of ${n1(F.owcPct)}% of sales, most of it money owed by state governments.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: one brand built over 35 years, two decades of disputes around it, and a company that only became profitable after its 2024 IPO',
  blocks: [
    { exhibit: { type: 'table', title: 'Timeline', head: ['When', 'What happened'], wide: [1], rows: C.history.items.map(h => [h.d, rup(h.e)]), source: 'Company presentations and AR FY26; India Ratings; press reports (2012, 2025, 2026)' } },
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['Action', 'Impact'], wide: [1], rows: [
      ['IPO, July 2024: 3.56 cr new shares at ₹281 (₹1,000 cr) and a ₹500 cr sale by promoters', 'Share count 24.4 cr → 27.97 cr; interest ₹173 cr (FY24) → ₹125 cr (FY25); profit ₹2 cr → ₹195 cr. Pre-FY25 EPS (~₹0.1) is no guide to anything'],
      ['Acquisitions FY25-FY26: Minakshi distillery (Dec-2024), Woodburns/Pumori/Segredo Aldeia brands (Feb-2025), UTO Asia (Jun-2025), Moradabad site (Jan-2026), 50% of Kion (Mar-2026)', 'Small individually (₹54 cr in FY25; up to ₹70 cr for Moradabad); intangibles ₹73 cr → ₹149 cr; minority interest appears (₹23 cr) and attributable profit now differs from profit after tax'],
      ['ABD Maestro (80%) set up in FY25', 'Loss ~₹41 cr in FY26 with no tax credit: reported tax rate 29.9% before one-offs, 33% in Q1FY27'],
      ['Earlier-year tax settlement, Q4FY26', `₹${FY26.oneOff.total} cr charged (₹${FY26.oneOff.tax} cr tax, ₹${FY26.oneOff.interest} cr interest): reported EPS ₹${FY26.eps}, ₹${n1(FY26.epsBeforeOneOffs)} before it. Our valuation history uses the latter`],
      ['Dividends: ₹3.6 (FY25), ₹5.4 (FY26)', '52% and 66% of reported EPS; ₹151 cr for FY26, paid in FY27'],
      ['ESOP: 32 lakh options at ₹445.5 (Jan-2026)', 'Up to 1.1% dilution from Jan-2027; cost ₹5-6 cr a quarter'],
    ], source: 'AR FY26 (notes 21, 42, 46, 61, 62); Q4FY26 call; Screener.in' } },
    { callout: '**Why the history matters for valuation.** There is no five-year earnings record to anchor a multiple: profit was near zero until the quarter after the IPO. We therefore value ABD on its own forward P/E only from November 2024, after the first quarter of sustained profit, and compare it with its three listed alcobev peers over the same window (see Valuation).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: `Industry: ~${ST.totalMnCases} mn cases growing 3-4% a year; a tenth of the volume (premium and above) earns ~${ST.premiumAboveProfitShare}% of the profit, and every state writes its own rules`,
  blocks: [
    { p: `India drinks about ${ST.totalMnCases} mn cases of branded spirits a year, excluding ~${ST.cheap} mn of cheap liquor. Euromonitor puts IMFL at ${EU.imflVolCY25} mn cases in 2025 (+${EU.imflVolGrowthCY25}%; value +${EU.imflValueGrowthCY25}%) and expects ${EU.volCagr26to30}% volume and ${EU.valueCagr26to30}% value growth a year to 2030: people are drinking slightly more and noticeably better. The profit pool is top-heavy. On ABD's own estimates, the mass-premium tier (~${ST.massPremium} mn cases) and prestige tier (~${ST.prestigeSemiPremium} mn) hold most of the volume, but "premium and above" (~${ST.premium + ST.superPremiumLuxury} mn cases, ~${ST.premiumAboveVolShare}% of volume) earns ~${ST.premiumAboveProfitShare}% of the industry's net contribution, with three times (premium) to seven times (luxury) the net contribution per case of the prestige tier. United Spirits (Diageo) and Pernod Ricard own that end; Radico is building into it; ABD sells mostly in the two lower tiers. Alcohol is taxed and regulated by each state: excise, licences, who may distribute and what price the maker receives. That makes pricing power a political question and working capital a function of how fast state corporations pay.` },
    { pair: [
      { type: 'hbar', title: `Where the volume is: ${ST.massPremium + ST.prestigeSemiPremium} mn of ${ST.totalMnCases} mn cases sit in the two tiers where ABD is strong`, unit: 'Million cases a year (FY25, industry and company estimates; excludes ~120 mn of cheap spirits)', x: ['Prestige & semi-premium', 'Mass premium', 'Premium', 'Super-premium to luxury'], series: [{ name: 'Cases', values: [ST.prestigeSemiPremium, ST.massPremium, ST.premium, ST.superPremiumLuxury], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation (slide 30)' },
      { type: 'hbar', title: 'Net revenue per case: ABD ₹839-1,261, Radico\'s P&A ₹1,834', unit: '₹ per 9-litre case, net of excise, FY26', x: ['Radico P&A', 'ABD P&A', 'ABD Mass Premium & Others', 'Radico Regular'], series: [{ name: 'Realisation', values: [1834, sa('FY26').paReal, sa('FY26').mpReal, 634], fmt: 'num' }], labels: 'all', highlight: 'ABD P&A', source: 'Company earnings presentations (ABD, Radico Khaitan), FY26' },
    ] },
    { exhibit: { type: 'table', title: 'State rules and trade policy that matter to ABD', head: ['Where', 'What changed and what it means'], wide: [1], rows: IND.regulation.map(r => [r.k, rup(r.v)]), source: 'ABD calls and presentations; India Ratings (19-Aug-2026); United Spirits and Radico Khaitan FY26 reports and Q1FY27 calls' } },
    { exhibit: { type: 'table', title: 'Input costs', head: ['Input', 'Position'], wide: [1], rows: IND.inputs.map(r => [r.k, rup(r.v)]), source: 'AR FY26; Q4FY26 and Q1FY27 calls; India Ratings; peers\' Q1FY27 calls' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the premiumisation tailwind reach ABD? One brand catches it; the rest of the portfolio and the luxury start-up do not yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Sector tailwinds against ABD\'s numbers', head: ['Tailwind', 'Reaches ABD?', 'Evidence'], wide: [2], rows: [
      ['Premiumisation: P&A grows ~12% a year vs ~5% for the industry (Jefferies)', 'Partly', `ICONiQ White: 5.7 mn → 10.7 mn cases. But it sells at the lowest prestige price, P&A realisation rose only 1.1% in FY26, and ABD's other prestige brands lost ~19% of volume: part of ICONiQ's growth is ABD's own customers`],
      ['Luxury and craft spirits', 'Not yet', 'ABD Maestro: ~₹40 cr of revenue against ₹475 cr for Radico\'s luxury range; EBITDA-neutral only in its third year (FY28) on management\'s own plan'],
      ['Steady volume growth in mass brands', 'No', `Mass Premium & Others −4% in FY26, +2.3% in Q1FY27; Officer's Choice already has 40%+ of a flat segment and its price per case is falling`],
      ['India-UK trade deal (Scotch duty 150% → 75%)', 'Yes, on cost', 'ABD imports bulk Scotch for blending: 130-140bp of margin in a full year. It also makes imported whisky cheaper on the shelf above ABD\'s brands'],
      ['Benign grain-spirit prices', 'Yes, but cyclical', 'Most of the 860bp gross-margin gain since FY24; only a third of ENA is made in-house until FY28'],
      ['State reforms (Andhra reopening, Karnataka slabs)', 'Partly', 'Andhra volumes doubled and Karnataka helps ICONiQ; Telangana (20-25% of revenue) pays late and Maharashtra\'s new rules hurt mass brands'],
      ['Exports of Indian spirits', 'Yes, small', `₹${FY26.exportsNet} cr (+14%), 39 countries, ~1.3x domestic profitability on a third of the working capital`],
    ], source: 'Company presentations and calls; Jefferies (29-Jun-2026); India Ratings; GAM Research' } },
    { callout: '**Verdict:** ABD is a recovery and self-help story more than a premiumisation story. Its profit growth to FY29 depends on three internal levers (ICONiQ volume, plants and cheaper Scotch) and one external one (Telangana). The sector tailwind that investors pay 50-60x for at Radico reaches ABD mainly through a single brand priced one step above its mass product.' },
  ],
};

module.exports = { business, history, industry, tailwind };
