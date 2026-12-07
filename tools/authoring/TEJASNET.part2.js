// Tejas report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./TEJASNET.ctx');
const { C, D, SA, SQ, QL, n0, n1 } = X;
const B = C.business, BS = C.bsnl, rup = s => String(s).replace(/Rs ?/g, '₹');
const f26 = SA.find(r => r.fy === 'FY26'), f25 = SA.find(r => r.fy === 'FY25'), f24 = SA.find(r => r.fy === 'FY24');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Optical, broadband and radio equipment, designed in Bengaluru and built by contract manufacturers',
  blocks: [
    { p: `${rup(B.what)} Tejas reports one segment. Revenue comes from product shipments (83% of FY26), services (installation, maintenance, software; 16%) and, in FY24-25, the telecom PLI incentive booked as other operating revenue (₹468 cr in FY25). ~2,300 employees, most in R&D; ${B.patents.filed} patent filings, ${B.patents.granted} granted (Q1FY27).` },
    { exhibit: { type: 'table', title: 'Three product families', head: ['Family', 'Products', 'Customers', 'Where it stands (30-Sep-2026)'], wide: [1, 3], rows: [
      ['Optical transport', 'DWDM/OTN up to 1.2-1.6 Tbps a channel; TJ1600-D3 data-centre interconnect (launched MWC Mar-2026)', 'Indian Tier-1 telcos, hyperscaler DCI, utilities, African wholesale carriers', 'Steady grower; 100G/400G shipments to two Tier-1 telcos in Q1FY27; DCI product in customer trials'],
      ['Broadband access and routing', 'GPON/XGS-PON (FTTx), IP/MPLS routers, converged access', 'Tier-1 telcos (pan-India home broadband), BharatNet III (7 of 12 router packages)', '17,000+ of ~60,000 BharatNet routers shipped by Mar-26; FTTx footprint expanded in Q1FY27'],
      ['Wireless (RAN)', '4G/5G radios (incl. 32TR/64TR massive MIMO), baseband, core; D2M broadcast (Saankhya)', 'BSNL via TCS; NEC (5G radios for a European customer); a South-American operator; South Asia 4G', 'BSNL 100,000 sites live; add-on LoI for 18,685 sites; first international 5G wins'],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 presentations and calls' } },
    { pair: [
      { type: 'stacked', title: 'Products dominate; services are a steady ₹170-180 cr', unit: '₹ crore', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'Products', values: [f24.productsCr, f25.productsCr, f26.productsCr], fmt: 'num' }, { name: 'Services', values: [f24.servicesCr, f25.servicesCr, f26.servicesCr], fmt: 'num' }, { name: 'Other operating (PLI, scrap)', values: [f24.otherOpCr, f25.otherOpCr, f26.otherOpCr], fmt: 'num' }], minLabel: 150, source: 'AR FY26, MD&A 6.4' },
      { type: 'column', title: 'International share of revenue by quarter: 12-21%, then 50% in Q1FY27', unit: '% of revenue', x: SQ.filter(q => q.intlPct != null).map(q => q.q), series: [{ name: 'International', values: SQ.filter(q => q.intlPct != null).map(q => q.intlPct), fmt: 'pct0' }], labels: 'all', source: 'Quarterly calls and presentations' },
    ] },
    { callout: '**How it makes money:** Tejas designs the hardware and software, buys the chips, optics and components, and has EMS partners build the boxes. Gross margin depends on the mix: optical and access products to private telcos earn the most; large radio programmes (BSNL) earn less but bring scale. R&D, people and overheads are largely fixed, so profit swings with volume: +₹447 cr in FY25, −₹909 cr in FY26. Government-linked work (BSNL acceptance milestones, BharatNet) also brings long receivable cycles.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'Twenty-six years: a start-up, a Tata takeover and one giant order',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['Apr-2000', 'Incorporated in Bengaluru; Arnob Roy (MD & CEO from Apr-2026) is a co-founder', 'Optical and access equipment for Indian and export carriers'],
      ['Jun-2017', 'IPO at ₹257 a share (₹776.69 cr: 1.75 cr new shares plus a ₹326.69 cr offer for sale); listed 27-Jun-2017', 'FY17-19 revenue ₹750-900 cr, operating margin 18-22%'],
      ['FY20', 'Revenue −57% to ₹391 cr; loss ₹237 cr', 'Then losses again in FY22 and FY23'],
      ['29-Jul-2021', `Tata Sons (Panatone Finvest) invests ₹1,850 cr: 1.94 cr shares plus 5.23 cr warrants at ₹258; open offer`, 'Panatone 52.45% after Series A (8-Apr-2022), 56.38% after Series B; 53.40% at Mar-2026 (ESOP dilution)'],
      ['FY22-FY23', 'Acquisition of Saankhya Labs (chip design, broadcast/D2M); merged into Tejas (scheme approved 29-Sep-2022); 38.7 lakh shares issued to its minorities in FY25', 'Goodwill ₹212 cr; ₹169 cr NCI liability reversed to equity'],
      ['Aug-2023', `BSNL 4G: ₹${n0(BS.original.valueCr)} cr order from TCS for ~100,000 sites (TCS-C-DOT-Tejas consortium)`, 'Revenue ₹920 cr (FY23) → ₹2,471 cr (FY24) → ₹8,923 cr (FY25); PLI ₹468 cr in FY25'],
      ['FY26', 'BSNL supplies over; add-on PO delayed; inventory and warranty provisions ₹279 cr; MD & CEO Anand Athreya resigned (20-Jun-2025)', 'Revenue ₹1,103 cr, loss ₹909 cr; net debt ₹3,531 cr'],
      ['Apr-May 2026', 'Arnob Roy MD & CEO (15-Apr-2026); AVS Prasad CFO (16-May-2026); NEC 5G radio contract; DCI product launched', 'Order book ₹1,514 cr (+49% YoY)'],
      ['15-Jul to 27-Aug-2026', `BSNL Phase IX.2 add-on (₹${n0(BS.phaseIX2.valueCr)} cr, ${n0(BS.phaseIX2.sites)} sites, to TCS and ITI); TCS LoI to Tejas ₹${n0(BS.tcsLoi.valueCr)} cr for ${n0(BS.tcsLoi.sites)} sites`, 'Stock +8.8% to ~₹556 on 28-Aug-2026; ₹486 on 30-Sep-2026'],
    ].map(r => r.map(rup)), source: 'AR FY26 (corporate information, notes 33 and 41); Tejas and Panatone announcements (29-Jul-2021, 8-Apr-2022); Communications Today (1-Sep-2026); Screener.in prices' } },
    { callout: '**So what:** the share price tells the story: ₹201 the week before the Tata deal, ₹1,439 (weekly close) in Jul-2024 at the height of BSNL deliveries, ₹304 in Jan-2026, ₹486 on 30-Sep-2026. Each step was about one owner or one customer, not about a broad base of business.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Telecom equipment: a global oligopoly; India opened a door with "trusted sources", PLI and BSNL',
  blocks: [
    { p: rup(D.industry.summary) },
    { p: '**Who else does this.** Radio: Ericsson, Nokia and Samsung supply Jio, Airtel and Vi; Huawei and ZTE are largely excluded in India on security grounds. Optical and routing: Ciena, Nokia, Cisco, Juniper and Huawei globally; in India also HFCL, STL and ITI (ITI also builds BSNL sites). Tejas\'s partners are its route abroad: NEC (Japan) for 5G radios and Rakuten Symphony for Open RAN.' },
    { callout: '**So what:** Tejas competes with companies whose R&D budgets are ~50-100x its own. It wins where policy favours a domestic or trusted vendor (BSNL, BharatNet, utilities, defence) and in niches where its optical and access products are cost-competitive. International 5G wins in FY27 are the first evidence that its radios can sell without Indian policy support.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Tejas? BSNL yes; AI and data-centre traffic only partly; private-telco 5G radio not yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches revenue?', 'Reaches profit?', 'Evidence'], wide: [3], rows: [
      ['BSNL indigenous 4G (and a later 5G upgrade)', 'Yes, in waves', 'Partly', 'FY25 revenue ₹7,329 cr from TCS and record profit; FY26 ₹28 cr; add-on LoI ₹1,537 cr (Aug-2026); AMC not yet started'],
      ['AI and data-centre traffic (DCI, 400G-1.2T optical)', 'Yes, small', 'Likely', 'Hyperscaler DCI network win (Q4FY26); 100G/400G to two Tier-1 telcos (Q1FY27); TJ1600-D3 in trials'],
      ['Home fibre broadband (FTTx) and BharatNet III', 'Yes', 'Yes', 'Pan-India FTTx footprint with a Tier-1 telco; 7 of 12 BharatNet router packages'],
      ['5G in emerging markets', 'Starting', 'Not yet', 'NEC 5G radios for a European customer; end-to-end 5G network in South America; South Asia 4G'],
      ['Indian private-telco radio (Jio, Airtel, Vi)', 'No', 'No', 'Private operators buy radios from global vendors; Tejas sells them optical and access gear'],
      ['Telecom PLI', 'Lost for FY26', 'Lost', 'Not eligible in FY26 (revenue below the threshold); ₹467.7 cr recognised in FY25'],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 presentations and calls' } },
    { pair: [
      { type: 'column', title: 'Operating EBITDA by quarter: ₹535 cr (Q2FY25) to −₹294 cr (Q2FY26)', unit: '₹ crore', x: QL, series: [{ name: 'EBITDA (excl. other income)', values: SQ.map(q => q.ebitdaOp), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'line', title: 'Operating margin by quarter', unit: 'EBITDA margin excl. other income (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', source: 'Screener.in' },
    ] },
    { callout: `**Verdict:** the one tailwind that reached Tejas in full was BSNL, and it is episodic. Q1FY27 revenue (₹${n0(SQ.at(-1).rev)} cr) was double the year before, driven by international 5G radios and domestic optical/FTTx, but operating EBITDA was still ₹${n0(SQ.at(-1).ebitdaOp)} cr. AI and data-centre demand is a genuine opportunity for the optical line; it has not yet been large enough to show up in profit.` },
  ],
};

module.exports = { business, history, industry, tailwind };
