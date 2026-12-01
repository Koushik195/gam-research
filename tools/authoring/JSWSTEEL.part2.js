// JSW Steel report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./JSWSTEEL.ctx');
const { C, D, SA, PF, Q1, n0, n1 } = X;
const BU = C.business, EV = D.events;
const yrs = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s largest steelmaker: ~32 MTPA in India outside its joint ventures, going to 50 MTPA by FY30-31',
  blocks: [
    { p: `JSW Steel is the flagship of the Sajjan Jindal-led JSW group. It makes flat steel (hot-rolled, cold-rolled, galvanised and colour-coated sheet, electrical steel, tinplate) and long steel (TMT bars, wire rod, special alloy bars) at three integrated blast-furnace sites: **Vijayanagar** in Karnataka (19.5 MTPA of crude steel including JSW Vijayanagar Metallics, JVML), **Dolvi** in Maharashtra (10 MTPA, going to 15 MTPA by Sep-2027) and **Salem** in Tamil Nadu (special and alloy longs), plus Raigarh (longs), a 0.9 MTPA DRI unit at Salav and the coating plants of JSW Coated Products. Abroad it owns an electric-arc furnace and plate and pipe mills in Ohio and Texas (1.5 MTPA) and a rail mill at Piombino in Italy; both were loss-making for years and are now around break-even. In FY26 it sold 29.6 MT of steel and reported revenue of ₹1,85,470 cr. On 27-Mar-2026 Bhushan Power & Steel's 4.5 MTPA Sambalpur plant moved into a 50:50 joint venture with JFE Steel of Japan; pro forma without it, FY26 sales were 26.55 MT and adjusted EBITDA ₹28,888 cr.` },
    { exhibit: { type: 'table', title: 'Where the steel is made (crude steel capacity)', head: ['Site', 'Capacity', 'What it makes', 'Next step'], wide: [2, 3], rows: [
      ['Vijayanagar, Karnataka (incl. JVML)', '19.5 MTPA', 'HR, CR, galvanised/galvalume, electrical steel, TMT, wire rod', 'BF-3 3→4.5 MTPA lit Jun-2026; JVML Phase-II +5 MTPA (₹26,000 cr) by FY30'],
      ['Dolvi, Maharashtra', '10 MTPA', 'HR, TMT', 'Phase-III to 15 MTPA by Sep-2027'],
      ['Salem, Tamil Nadu', '~1 MTPA', 'Special and alloy long products', 'Value-added bar and wire'],
      ['Raigarh, Chhattisgarh (ex-Monnet)', 'Longs', 'Rebars, alloy steel, slabs, billets', '1 MTPA structural and rail mill FY29-FY30'],
      ['Kadapa (AP) and Utkal (Odisha)', 'New', 'EAF + structurals (Kadapa); integrated plant (Utkal)', 'Kadapa 1 MTPA by FY29; Utkal 5 MTPA by FY30 (pellets FY28)'],
      ['USA (Ohio, Texas) and Italy (Piombino)', '1.5 MTPA (US)', 'EAF slabs, plate and pipe; rails', 'Ohio caster upgrade done; Italian rail-mill modernisation (EUR33 mn grant)'],
      ['JSW JFE Steel (Sambalpur, JV, 50%)', '4.5 MTPA', 'HR, CR, coated, longs', '10 MTPA by 2030 (potential 15 MTPA)'],
    ], source: 'AR FY26 (manufacturing map, strategy pages); Q1FY27 presentation (17-Jul-2026) p.10, 42-43' } },
    { pair: [
      { type: 'column', title: 'Steel sales doubled in six years: 14.9 → 29.6 MT', unit: 'Consolidated steel sales (MT)', x: [...yrs, 'FY26 PF', 'FY27E'], series: [{ name: 'Sales volume', values: [...yrs.map(f => SA.find(a => a.fy === f).salesMt), PF.salesMt, X.SB.volume[0]], fmt: 'n1' }], labels: 'all', source: 'AR FY26 ten-year summary; Q1FY27 presentation (pro forma ex-BPSL); FY27E = company guidance' },
      { type: 'column', title: 'Value-added and special products: 61% of Q1FY27 sales', unit: '% of India sales, Q1FY27', x: ['Value-added & special', 'Other'], series: [{ name: 'Share', values: [61, 39], fmt: 'pct0' }], labels: 'all', source: 'Q1FY27 presentation p.27' },
    ] },
    { p: `**Raw materials decide the margin.** A tonne of steel needs about 0.7 t of coking coal, and iron ore and coking coal together make up about 60% of the cost (management, Q4FY26 call). JSW owns 25 iron-ore mines in Karnataka and Odisha (13 operating) but buys almost all its coking coal from abroad. The plan is 50% captive iron ore and ~25% captive coking coal by FY31 (the Mozambique MdR deposit, Indian blocks, a BCCL linkage of ~5 MT and the Dugda washery taken over in Jun-2026; a 30% economic interest in Illawarra Metallurgical Coal in Australia). Until then JSW is a price-taker on its largest input.` },
    { callout: `**So what:** this is a volume-growth story (sales guided to 28.6 MT in FY27, ~+10% a year to FY29 on our numbers) wrapped around a commodity margin. What JSW controls is cost, mix and capacity; what it does not control (steel prices, coking coal, imports) moved EBITDA per tonne between ₹8,000 and ₹21,500 over FY20-FY26.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Built by acquisition and expansion; the BPSL saga ended in a joint venture that cut net debt by ~₹37,000 cr',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['NCLT Sep-2019 → FY22', 'Bhushan Power & Steel (BPSL, Sambalpur) acquired through Piombino Steel under the insolvency code (₹19,700 cr resolution plan; NCLAT upheld it 17-Feb-2022)', 'Added ~3 MT of sales in FY22 (15.1 → 18.2 MT) and its debt'],
      ['2-May-2025 → 26-Sep-2025', 'Supreme Court rejected the BPSL resolution plan and ordered liquidation (2-May-2025); recalled after review petitions (31-Jul-2025); plan upheld on 26-Sep-2025 (Kalyani Transco v. Bhushan Power & Steel)', 'Five months of existential risk on ~10% of capacity; removed before the JV'],
      ['30-Jan-2025', 'JSW JFE Electrical Steel (50:50 with JFE) bought thyssenkrupp Electrical Steel India, Nashik (net ₹4,004 cr); expansion to 350,000 tpa CRGO by FY28 (₹5,845 cr)', 'Equity-accounted; a small, high-value niche'],
      ['3-Dec-2025 → 30-Jun-2026', 'BPSL\'s steel business sold to JSW JFE Steel (a JV with JFE) on 27-Mar-2026 for ₹29,475 cr; JFE paid ₹7,875 cr for 25% (30-Mar) and ₹7,875 cr for another 25% (30-Jun)', '₹18,051 cr exceptional gain in FY26; BPSL deconsolidated; net debt down ~₹37,000 cr'],
      ['25-Mar-2026', '92.19% of Minas de Revuboe (MdR) coking coal deposit, Mozambique, for US$74.24 mn', 'Coking coal security from ~CY28; capex to come'],
      ['17/20-Apr-2026', '50:50 JV with POSCO for a 6 MTPA greenfield plant in Odisha (~2031)', 'Future equity commitment; not in our numbers'],
      ['May-2026', 'BMM Ispat (0.9 MTPA; 58.47% owned by promoter-group JSW Projects) to be merged in at an EV of ₹6,400 cr (1 JSW share per 18 BMM shares); QIP (₹7,000 cr) and NCDs with warrants (₹7,000 cr) approved', 'BMM in FY27 volume guidance; new shares not yet issued'],
      ['21-Aug-2026', 'Shareholders approved the merger of Piombino Steel (holder of the JV stake; JSW 82.65%) into JSW Steel: ~6.54 cr new shares to promoter entity JSW Shipping & Logistics', 'Pending NCLT on 30-Sep-2026; promoter stake would rise to ~46.7%'],
    ], source: 'AR FY26 note 48(a) and note 10; Q4FY26 and Q1FY27 presentations; LiveLaw (26-Sep-2025); Bar & Bench (Jul-2025); company filings via press (3-Dec-2025, 25-Mar-2026, 17-Apr-2026, 14-May-2026, 21-Aug-2026)' } },
    { p: `**The BPSL round trip.** JSW bought BPSL out of insolvency, turned the plant around and then nearly lost it: on 2-May-2025 the Supreme Court set aside the resolution plan and ordered liquidation, citing delays in implementing it. After review petitions by JSW and the lenders the court recalled that judgment and, on 26-Sep-2025, upheld the plan. Ten weeks later JSW announced the JFE deal. The accounting result: a ₹18,051 cr gain (exceptional, FY26), a ₹2,301 cr deferred gain held as a liability, the JV carried at nil, and ₹3,192 cr of FY26 profit going to BPSL's minority holders. The economic result: JSW swapped a consolidated 4.5 MTPA plant and its debt for cash and a 50% stake (41.3% look-through while Piombino has an outside shareholder) in a JV that plans 10 MTPA by 2030.` },
    { callout: '**Governance angle:** two of the recent deals (BMM Ispat and the Piombino merger) involve promoter-group entities receiving new JSW shares. Both were approved by shareholders or are subject to it, and the Piombino swap looks close to value-neutral on our numbers (see valuation), but they deserve scrutiny.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian steel: demand +7-9% a year, prices protected by a safeguard duty until Apr-2028, imports the swing factor',
  blocks: [
    { p: `${D.industry.demand} ${D.industry.trade}` },
    { exhibit: { type: 'table', title: 'What drives Indian steel prices and spreads (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'Direction for JSW'], wide: [1], rows: [
      ['Demand', 'FY26 ~164 MT (100 MT in FY20); +8.3% in Q1FY27; 7-9% expected for FY27', 'Supportive: room for JSW\'s +10% volume growth'],
      ['Safeguard duty on flat imports', EV.safeguard, 'Supportive but stepping down; ends Apr-2028'],
      ['Imports', 'India a net exporter in FY26, a net importer again in Q1FY27 (imports +22% QoQ); 85% of imports are flats', 'Negative: the swing factor for HRC prices'],
      ['Steel prices', EV.prices, 'Strong into Sep-2026; history says highs do not last'],
      ['Coking coal', D.industry.costs, 'Negative in Q2FY27, easing from Q3'],
      ['Capacity', D.industry.capacity, 'Risk of oversupply in flats from FY28'],
    ], source: 'JSW Q1FY27 and Q4FY26 calls (17-Jul and 14-May-2026); Business Today (31-Dec-2025, 18-Aug-2026); PL (18-Jul-2026); Emkay (17-Jul-2026); IDBI Capital (7-Sep-2026)' } },
    { p: D.competition },
    { callout: '**So what:** the industry backdrop on 30-Sep-2026 was about as good as it gets for an Indian steelmaker: demand growing 7-9%, a safeguard duty in place, HRC at a multi-year high. That is exactly when a cyclical forecaster should be careful. We assume spreads ease from FY28 as the duty steps down and new capacity arrives (ours and others\').' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do India\'s steel tailwinds reach JSW\'s shareholders? Volumes yes; margins only while protection lasts',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches JSW', 'Verdict'], wide: [1], rows: [
      ['Infrastructure and construction demand', 'Construction & infra 36% of Q1FY27 domestic sales; record institutional sales', 'Reaches it (volume)'],
      ['Auto, renewables, appliances', 'Auto +18% and renewables +24% YoY in Q1FY27; VASP 61% of sales; CRGO JV with JFE', 'Reaches it (mix and margin)'],
      ['Import protection', 'Safeguard duty since Apr-2025: EBITDA/t ₹8,682 (FY25) → ₹10,834 (FY26) → ₹14,997 (Q1FY27)', 'Reaches it, for as long as it lasts (to Apr-2028)'],
      ['Capacity growth', '~7 MTPA added by Sep-2027; 50 MTPA (excl. JVs) by FY30-31', 'Reaches it if spreads hold; returns depend on the cycle'],
      ['Raw-material security', 'Captive iron ore ~30%, target 50%; coking coal captive from ~CY28', 'Slow: most benefit after FY29'],
      ['Green steel / decarbonisation', 'GreenEdge brand, first export order in Q1FY27; scrap use +16%', 'Mostly a cost for now'],
    ], source: 'Q1FY27 presentation and call; AR FY26; GAM' } },
    { callout: `**Verdict:** the volume tailwind is real and largely in JSW's own hands (projects on time so far: BF-3 in Jun-2026; Dolvi Phase-III due Sep-2027). The margin tailwind is borrowed from trade policy. In Q1FY27 JSW earned ₹${n0(Q1.adjEbitdaPerT)} per tonne; pro forma FY26 it earned ₹${n0(PF.adjEbitdaPerT)}. We do not capitalise Q1.` },
  ],
};

module.exports = { business, history, industry, tailwind };
