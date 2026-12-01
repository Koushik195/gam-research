// Radico Khaitan report, part 2: what the company does, history & corporate actions, industry, tailwind test.
const X = require('./RADICO.ctx');
const { C, D, F, n0, n1, pc, sa, FY26, P, shortName, cagr, LINES, ROOT, fs, path } = X;
const EU = D.industry.euromonitor, a23 = sa('FY23'), a26 = sa('FY26'), a21 = sa('FY21');
const rawSales = (sym, y) => { const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')), pl = S.tables['profit-loss'], i = pl.periods.indexOf(`Mar ${y}`); return i >= 0 ? pl.rows.Sales[i] : null; };
const g3 = sym => n1(cagr(rawSales(sym, 2023), rawSales(sym, 2026), 3));
const SRCN = { ar26: 'AR FY26', 'ar26 MD&A': 'AR FY26 MD&A', q1call: 'Q1FY27 call', q4call: 'Q4FY26 call', q1fy27ppt: 'Q1FY27 presentation', q4fy26ppt: 'Q4FY26 presentation', fta: 'India Briefing (CETA schedule)', 'ar26 note 32': 'AR FY26 note 32', 'ar26 note 48': 'AR FY26 note 48' };
const srcName = s => s.split(';').map(x => SRCN[x.trim()] || x.trim()).join('; ');
const rup = t => String(t ?? '').replace(/Rs ?(?=[0-9])/g, '₹');
const share = v => n1(v / FY26.netRevenue * 100);
const rev = ['FY24', 'FY25', 'FY26'];

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What Radico does: makes ~37 million cases of vodka, whisky, brandy, rum and gin a year, nearly half of them premium, plus bulk spirit; India\'s largest vodka maker and a growing luxury house',
  blocks: [
    { p: `Radico Khaitan started in 1943 as Rampur Distillery, making spirit for other brands and the armed forces, and launched its first own brand (8PM whisky) only in 1998. Today it sells 38 mn cases a year (36.6 mn of its own brands plus 1.7 mn made by licensees for a royalty) through 100,000+ retailers and 10,000 bars and restaurants, and exports to 100+ countries (8% of IMFL value). Its revenue has four parts. **Prestige & Above (P&A)**, ₹${n0(a26.paRev)} cr in FY26 (${share(a26.paRev)}% of net revenue, 16.7 mn cases): Magic Moments vodka (~60% of Indian vodka; 8.6 mn cases and ~₹1,500 cr), 8PM Premium Black and After Dark whiskies, Royal Ranthambore, Morpheus brandy, 1965 Spirit of Victory rum, and the **luxury** range (₹475 cr): Rampur Indian single malts, Jaisalmer Indian craft gin (50% of Indian luxury gin), Sangam world malt, Rampur 1943 Virasat and The Spirit of Kashmyr vodka. **Regular & Others**, ₹${n0(a26.regRev)} cr (${share(a26.regRev)}%, 19.9 mn cases): 8PM, Contessa rum, Old Admiral brandy and regional brands, sold "only in those states where we make money". **Other IMFL**, ₹${n1(a26.otherImfl)} cr: mostly royalty income. **Non-IMFL**, ₹${n0(a26.nonImfl)} cr (${share(a26.nonImfl)}%): bulk ENA and malt spirit sold to other bottlers, animal feed made from spent grain (₹150 cr), PET bottles and scrap.` },
    { pair: [
      { type: 'column', title: 'Net revenue by line: P&A from 47% (FY24) to 51% (FY26) and ~64% by FY29E', unit: '₹ crore, standalone; FY27-29E = GAM', x: [...rev, ...F.years], series: [{ name: 'Prestige & Above', values: [...rev.map(y => sa(y).paRev), ...LINES.map(r => Math.round(r.paRev))], fmt: 'num' }, { name: 'Regular & other IMFL', values: [...rev.map(y => Math.round(sa(y).regRev + sa(y).otherImfl)), ...LINES.map(r => Math.round(r.regRev + r.other))], fmt: 'num' }, { name: 'Non-IMFL', values: [...rev.map(y => sa(y).nonImfl), ...LINES.map(r => Math.round(r.non))], fmt: 'num' }], labels: 'none', source: 'Earnings presentations; GAM estimates' },
      { type: 'column', title: `Revenue per case: P&A ₹${n0(a26.paRev / a26.paVol * 10)} vs Regular ₹${n0(a26.regRev / a26.regVol * 10)} (FY26)`, unit: '₹ per 9-litre case, standalone', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'P&A', values: [1510, 1547, 1600, 1717, 1801, 1834], fmt: 'num' }, { name: 'Regular', values: [603, 606, 626, 634, 649, 634], fmt: 'num' }], labels: 'all', source: 'Investor presentation (May-2026)' },
    ] },
    { callout: '**How the money is made.** A P&A case brings in ~2.9x the net revenue of a regular case and a much higher margin, so Radico\'s profit depends on (1) mix (P&A was 77% of IMFL revenue in Q1FY27, 67% a year earlier), (2) its own grain spirit and malt (backward integration keeps premium liquid in-house), (3) state price approvals and excise structures in 30-odd states, and (4) A&SP of 6-8% of IMFL revenue, spent on visibility, in-shop, digital and bars because mass liquor advertising is banned. Non-IMFL keeps the distilleries full but earns ~9-11%.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a bulk-spirit distillery to a brand house: 8PM (1998), Magic Moments (2006), Rampur (2016), and a debt-funded distillery build-out (FY22-24)',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: C.history.items.map(h => [h.d, rup(h.e), ({
      '1943': 'A distiller and bottler for others for 55 years', '1998': 'Start of the brand business', '2006': 'The vodka franchise behind today\'s growth',
      '2016': 'Luxury: ₹475 cr of FY26 revenue', 'FY22-FY24': 'Sitapur adds 109 mn litres a year; FY23 EPS −16%; borrowings peak', 'Feb-2022': '~₹46 cr tied up; amalgamation pending',
      'FY25-FY26': 'Regular volume +31% in FY26; a high base for FY27', 'Jul/Aug-2025': 'Maharashtra (3-4% of sales) industry −35%', 'Oct/Dec-2025': '₹38.9 cr; distribution of bottled-in-origin luxury brands',
      'May-2026': 'Payout from ~15% to 20%', 'Jul-2026': 'Guidance: P&A volume >25%, margin ~20%' }[h.d] || '')]), source: 'Investor presentation (May-2026); AR FY26; Screener.in' } },
    { callout: '**Why it matters:** Radico is a family-run company (Dr Lalit Khaitan, chairman, and his son Abhishek Khaitan, MD since the brand pivot) that built every brand itself and has never bought one. The FY22-24 capex cycle is the only period when it borrowed heavily; with that repaid, the business is as clean as it has been in two decades.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: `Indian IMFL: ${EU.imflVolCY25} mn cases growing ~${EU.imflVolGrowthCY25}% in volume and ~${EU.imflValueGrowthCY25}% in value (CY2025); white spirits +${EU.whiteVolCY25}%; a state-by-state market where policy matters as much as consumers`,
  blocks: [
    { p: `Euromonitor data in Radico's annual report put Indian-made foreign liquor (IMFL) at ${EU.imflVolCY25} mn 9-litre cases in CY2025 (+${EU.imflVolGrowthCY25}% volume, +${EU.imflValueGrowthCY25}% value, ~₹${n0(EU.imflValueCY25Bn * 100)} cr at retail) and expect ${EU.volCagr26to30}% volume and ${EU.valueCagr26to30}% value growth a year to CY2030. Whisky is two-thirds of volume but grows slowly (+${EU.whiskyVol}% in CY2025); **white spirits** (vodka, gin) grew +${EU.whiteVolCY25}% in volume and +${EU.whiteValueCY25}% in value, and vodka's share rose from ${EU.vodkaVolShareCY24}% to ${EU.vodkaVolShareCY25}% of volume (${EU.vodkaValueShareCY24}% to ${EU.vodkaValueShareCY25}% of value) against ~28% of spirits globally. Per-capita IMFL consumption is only ~${EU.perCapitaLitres} litres. The constraints are Indian: each state sets excise, licensing and prices and sometimes runs wholesale or retail; mass advertising is banned; Gujarat and Bihar are dry; country liquor competes at the bottom.` },
    { exhibit: { type: 'table', title: 'Policy and cost drivers to 30-Sep-2026', head: ['Driver', 'What happened', 'Source'], wide: [1], rows: [...D.industry.regulation, ...D.industry.inputs].map(r => [r.k, rup(r.v), srcName(r.src)]), source: 'AR FY26 MD&A; Q4FY26 and Q1FY27 calls; India Briefing' } },
    { exhibit: { type: 'table', title: `Listed Indian alcobev companies at the ${X.ASOF_TXT} close`, head: ['Company', 'Mkt cap (₹ cr)', 'Trailing P/E (x)', 'EV/EBITDA (x)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'ROE', 'Note'], wide: [7], rows: ['RADICO', 'UNITDSPR', 'ABDL', 'TI', 'UBL'].map(s => [shortName(s), n0(P[s].mcapCr), n1(P[s].pe), n1(P[s].evEbitda), n0(P[s].revenue), `${n1(P[s].ebitdaMargin)}%`, `${n1(P[s].roe)}%`, D.peers.notes[s] || 'The company']), source: 'Screener.in via asof-peers.js (multiples scaled to the NSE close); Pernod Ricard India and other leaders are unlisted' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the premiumisation tailwind reach Radico? Yes, more than any listed peer; the question is how long vodka carries it',
  blocks: [
    { p: `Radico captures the tailwind better than anyone listed: P&A volume grew ${n1(cagr(a21.paVol, a26.paVol, 5))}% a year from FY21 to FY26 and P&A revenue ${n1(cagr(a23.paRev, a26.paRev, 3))}% a year from FY23, against Indian IMFL value growth of ~6-7%. Consolidated revenue grew ${g3('RADICO')}% a year FY23-26, against ${g3('UNITDSPR')}% at United Spirits (FY23 including RCB), ${g3('ABDL')}% at Allied Blenders, ${g3('TI')}% at Tilaknagar and ${g3('UBL')}% at United Breweries (beer). Much of it is vodka, where Radico's share is ~60% and the category is growing ~20% a year; and FY26 was flattered by Andhra Pradesh, where the reopening of private retail gave Radico a ~25% share. The P&A share of own volume is still only ~46% (53% in Q1FY27), so mix has room to run.` },
    { exhibit: { type: 'table', title: 'Tailwind test scorecard', head: ['Test', 'Evidence', 'Verdict'], wide: [1], rows: [
      ['Category growth', `IMFL value +${EU.imflValueGrowthCY25}% (CY25); Radico P&A revenue +${n1(cagr(a23.paRev, a26.paRev, 3))}% a year FY23-26`, 'Passes'],
      ['Share of the premium shift', 'P&A volume 21% CAGR since FY21; Karnataka Q1FY27: industry P&A +9%, Radico +83%', 'Passes'],
      ['White spirits', 'Vodka ~4% of IMFL volume (28% globally); Magic Moments +43% in Q1; flavours 75% of the brand', 'Passes, but crowding'],
      ['Pricing', 'P&A realisation +1-5% a year; flat in Q1FY27 as vodka dilutes the mix; state price rises ~60-75bp', 'Neutral'],
      ['Policy', 'Andhra and Karnataka positive; Maharashtra negative but small (3-4%); Tamil Nadu and Bihar optional upside', 'Mostly positive'],
      ['Costs', 'Grain benign (helped FY26-Q1FY27); glass +15% and West Asia packaging hit; 90% biofuel energy', 'Neutral'],
    ], source: 'GAM Research from company presentations and calls, Euromonitor (AR FY26), Screener.in' } },
  ],
};

module.exports = { business, history, industry, tailwind };
