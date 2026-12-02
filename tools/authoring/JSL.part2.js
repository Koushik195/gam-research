// Jindal Stainless report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./JSL.ctx');
const { C, D, SA, Q1, n0, n1, bld, EPT } = X;
const EV = D.events;
const yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s largest stainless-steel maker: 4.2 MTPA of melt capacity, half of it at Jajpur, 1.2 MTPA in Indonesia',
  blocks: [
    { p: `Jindal Stainless (JSL) makes stainless steel: slabs, hot- and cold-rolled coil, plates, sheets, precision strip, coin blanks, razor-blade steel, wire rod and rebar, in more than 120 grades across the 200 series (nickel-light, for utensils and pipes), the 300 series (nickel-bearing, the industrial workhorse) and the 400 series (ferritic, for appliances, autos and railway wagons). In Q1FY27 the mix was 35% / 47% / 18%. It sold **2.57 MT in FY26** (8% exported) for revenue of ₹${n0(C.business.fy26.revenue)} cr; Indian consumption was 5.16 MT. It melts mostly scrap in electric arc furnaces (70-75% scrap at Jajpur, 85-90% at Hisar), adding nickel, ferrochrome and ferro-alloys. The O.P. Jindal family (promoters, 62%) runs it: Ratan Jindal is Chairman and Abhyuday Jindal Managing Director.` },
    { exhibit: { type: 'table', title: 'Where the steel is made', head: ['Unit', 'What it does', 'Capacity / status (Mar-2026)'], wide: [1, 2], rows: [
      ['Jajpur, Odisha (JSL)', 'Integrated melt shop, hot and cold rolling; ferrochrome', '2.2 MTPA melt; HRAP 1.1 MTPA and CRAP 0.17 MTPA due ~end-Q3FY27'],
      ['Hisar, Haryana (JSL)', 'Melt shop; precision strip, coin blanks, blade steel, special products', '0.8 MTPA melt; cold-rolling expansion (₹900 cr with Kharagpur, May-2026)'],
      ['Jindal United Steel (100%)', 'Hot strip mill and cold rolling next to Jajpur', '3.2 MTPA hot strip mill, 0.2 MTPA cold roll'],
      ['Chromeni Steels (100%), Mundra', 'Cold rolling', '0.6 MTPA; 80-85% utilised in Q1FY27'],
      ['JSL Super Steel (ex-Rathi, 100%); Rabirun (100%)', 'Long products (wire rod, rebar); pipes and tubes', '0.16 MTPA; 50 KTPA; Rabirun cold rolling from FY28'],
      ['PT Glory Metal Indonesia (49%)', 'Stainless melt shop next to nickel (NPI route)', '1.2 MTPA, commissioned FY26; associate from 1-Jul-2026'],
      ['PT Cosan Metal Industry (49%), Indonesia', 'Nickel pig iron (RKEF) smelter', '0.2 MTPA NPI; raw-material security'],
      ['Iberjindal (95%), Spain; Jindal Stainless Steelway; JSL Lifestyle', 'Service centres, fabrication, consumer products', 'Distribution and value added'],
    ], source: 'AR FY26 (MD&A p.290-292, group structure note); Q4FY26 call (5-May-2026); Q1FY27 call (4-Aug-2026)' } },
    { pair: [
      { type: 'column', title: 'Sales volume: 1.67 MT (FY22, merged) → 2.57 MT (FY26) → our 3.3 MT (FY29E)', unit: 'Finished-goods sales (MT)', x: [...yrs, ...bld.map(r => r.y)], series: [{ name: 'Sales volume', values: [...yrs.map(f => SA.find(a => a.fy === f).salesMt), ...bld.map(r => r.vol)], fmt: 'n1' }], labels: 'all', source: 'ICICI Direct (5-Aug-2026) table, Q4FY26 presentation; GAM estimates. FY21 is JSL alone (before the merger).' },
      { type: 'column', title: 'Q1FY27 grade mix: the 300 series is nearly half', unit: '% of sales volume, Q1FY27', x: ['200 series', '300 series', '400 series'], series: [{ name: 'Share', values: [35, 47, 18], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 call (4-Aug-2026)' },
    ] },
    { callout: `**So what:** JSL is a converter. Its raw materials (scrap, nickel, ferrochrome) and its selling prices both move with the global nickel and stainless cycle, so what it keeps is a spread: EBITDA of ₹${n0(EPT.FY25)}-${n0(EPT.FY26)} a tonne in FY25-26 and ₹${n0(Q1.ebitdaPerT)} in Q1FY27. Growth comes from tonnes (India's demand +6-8% a year, its own capacity) and from mix (more cold-rolled and special grades).` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From debt restructuring to a merged, cash-generating market leader in a decade',
  blocks: [
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['1970', 'Founded by O.P. Jindal', 'Promoter-controlled since'],
      ['FY15-FY16', 'Losses after the Jajpur build-out; corporate debt restructuring; the business was split into JSL (Jajpur) and JSL Hisar', 'Borrowings ₹11,289 cr at Mar-15; net loss ₹556 cr in FY16 (Screener)'],
      ['29-Dec-2020 → 2-Mar-2023', EV.merger, 'Shares 52.5 cr → 82.3 cr; FY22 restated (EPS ₹38.70, not Screener\'s ₹58.59)'],
      ['FY22-FY23', `Bought the remaining 74% of Jindal United Steel (₹958 cr); Jajpur melt 1.1 → 2.1 MTPA (AR FY23)`, 'Combined melt ~3 MTPA in India'],
      ['FY24', 'Agreed 49% of PT Cosan Metal Industry (nickel pig iron) for US$64 mn (AR FY23)', 'Associate; profit share swings with nickel'],
      ['Jun-2024 → FY25', EV.chromeni + ' ' + EV.rathi, 'Goodwill ₹899 cr (Mar-25) → ₹1,247 cr (Mar-26)'],
      ['FY26', 'PT Glory Metal (1.2 MTPA melt, 49%) commissioned ahead of schedule; consolidated from 1-Jul-2025; anti-dumping petition filed (Jul-2025)', 'Melt capacity 4.2 MTPA; minorities ₹91 cr'],
      ['Mar-Apr 2026', 'West Asia conflict: LPG and propane cut off for industry; Jajpur switched to piped gas', 'Q1FY27 volume −7.3% YoY'],
      ['1-Jul-2026', 'PT Glory Metal becomes an associate (JSL gives up the right to appoint the majority of its board)', 'Leaves the consolidated revenue and EBITDA from Q2FY27; slab rights unchanged'],
      ['9-Sep-2026', 'DGTR public hearing in the anti-dumping probe (China, Indonesia, Vietnam)', 'No duty by 30-Sep-2026'],
    ], source: 'AR FY23 (board\'s report, notes 31-33), AR FY26; Screener.in; Business Today (29-Dec-2020); Q4FY26 and Q1FY27 calls' } },
    { callout: '**Pattern:** the last decade turned a group that nearly failed on debt into a single, lowly geared company that funds expansion from cash. The share price followed (from under ₹100 in early 2021 to ₹747 on 30-Sep-2026), and so did the multiple the market pays: a re-rating that matters for our valuation.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian stainless: 5.2 MT of demand growing 6-8% a year; China and Indonesia set the price',
  blocks: [
    { p: `${D.industry.demand} ${D.industry.trade}` },
    { exhibit: { type: 'table', title: 'What drives JSL\'s prices and spreads (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'Direction for JSL'], wide: [1], rows: [
      ['Demand', 'FY26 5.16 MT (+7.5%); 3.6 kg per head vs ~7 kg globally; railways, metros, autos, white goods strong in Q1FY27', 'Supportive; JSL says it sells all it makes'],
      ['Imports', 'China and Vietnam (often via ASEAN) and Indonesia; no safeguard on stainless', 'The main cap on prices'],
      ['Trade remedies', EV.trade, 'A duty would lift spreads; none in our base'],
      ['Nickel and alloy prices', D.industry.prices, 'Prices pass through with a lag; nickel-heavy 300 series gains when nickel rises'],
      ['Energy and scrap', D.industry.costs, 'A Q1 hit, easing by Aug-2026'],
      ['Exports', 'EU quotas limit Europe (30-40% of JSL exports); new markets Japan, Korea, Brazil; CBAM readiness', 'Small (8-11% of volume), margin-led'],
    ], source: 'AR FY26 (MD&A, ISSDA, World Stainless); Q1FY27 presentation and call; PL (5-Aug-2026)' } },
    { p: D.competition },
    { callout: '**So what:** India is the fastest-growing large stainless market and JSL is its biggest producer, but its prices are set at import parity by China (~64% of world output) and Indonesia. Trade policy (anti-dumping, QCO) is the swing factor for margins; the volume tailwind is real and steady.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do India\'s stainless tailwinds reach JSL\'s shareholders? Volume yes; price only with trade protection',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches JSL', 'Verdict'], wide: [1], rows: [
      ['Demand growth 6-8% a year', 'JSL sales +8.1% in FY26 to 2.57 MT (market +7.5%); target 3.5 MT by FY29', 'Reaches it'],
      ['Railways and metros (Vande Bharat moving to austenitic grades; K-RIDE mandate)', 'Coach demand healthy in Q1FY27; wagons slower', 'Reaches it, in higher-value grades'],
      ['Import protection (ADD, QCO)', 'Petition since Jul-2025; hearing 9-Sep-2026; QCO suspended to Mar-2027', 'Not yet; upside if granted'],
      ['Nickel security (Indonesia)', `NPI smelter EBITDA ~US$3,000/t of nickel in Q4FY26; melt shop ramping`, 'Partly: security and a small profit share, with policy risk'],
      ['Downstream mix', 'Cold rolling 2.05 → 2.67 MTPA by FY28; HRAP end-FY27', 'Reaches it if on time'],
      ['Decarbonisation (EAF, scrap, green hydrogen, renewables)', 'Low-carbon route; CBAM-ready; 315 MW hybrid power', 'Helps exports to Europe; small in numbers'],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 calls; GAM' } },
    { callout: `**Verdict:** the volume tailwind reaches JSL and its balance sheet lets it build ahead of demand. The margin tailwind is borrowed: Q1FY27's ₹${n0(Q1.ebitdaPerT)} a tonne came with a nickel-led price rise, and the import cap has not moved. We capitalise volume growth (${n1(bld[0].vol)} → ${n1(bld[2].vol)} MT by FY29E) but not Q1's spread.` },
  ],
};

module.exports = { business, history, industry, tailwind };
