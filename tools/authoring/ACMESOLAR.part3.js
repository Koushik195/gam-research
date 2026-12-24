// ACME Solar report, part 3: operations (CUF, generation, realisation, BESS, margin, receivables, leverage,
// capitalisation lag), growth (capacity vs guidance, capex per MW, funding, execution record) and the moat.
const X = require('./ACMESOLAR.ctx');
const { C, D, SA, QS, Q1, F, A, bld, CB, n0, n1, n2, CC, netDebt26 } = X;
const yr = f => SA.find(a => a.fy === f), G25 = yr('FY25'), G26 = yr('FY26'), Q1P = QS.find(q => q.q === 'Q1FY26'), FY = C.fy26;
const ia = f => A.labels.indexOf(f), cwip = f => A.cwip[ia(f)], fa = f => A.fixedAssets[ia(f)];
const ebM = q => n1(q.ebitdaScr / q.sales * 100);
const reEbQ1 = Q1.ebitdaScr - Q1.bessEbitda, reMQ1 = reEbQ1 / Q1.reRev * 100;

const operations = {
  id: 'operations', nav: 'Operations', kicker: 'Operations', title: `Generation up 61% in FY26 and 23% in Q1FY27 at a record 30.9% CUF; batteries already earn a quarter of revenue`,
  blocks: [
    { p: `Generation rose from ${n0(G25.mu)} MU in FY25 to ${n0(G26.mu)} MU in FY26 (+61%), as the 1,200 MW Jaisalmer block (commissioned Dec-2024/Jan-2025) ran a full year, and to ${n0(Q1.mu)} MU in Q1FY27 (+23%). CUF was ${G25.cuf}% in FY25, ${G26.cuf}% in FY26 (diluted by Sikar and the 150 MW wind farm ramping up) and a record ${Q1.cuf}% in Q1FY27 (${Q1P.cuf}% a year earlier): Rajasthan's 2,250 MW made ${Q1.cufRajasthan}%, wind ${Q1.cufWind}%. Plant availability was 99.4% and grid availability 98.7%. Realisation is ~₹3.13/kWh (FY26 revenue ÷ generation), between the ₹2.44 Jaisalmer tariff and older state PPAs at ₹5+.` },
    { exhibit: { type: 'table', title: 'Operating scorecard', head: ['', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], rows: [
      ['Operating capacity, period end (MW)', n0(G25.mw), n0(G26.mw), '~2,700', n0(Q1.mw)],
      ['Generation (MU)', n0(G25.mu), n0(G26.mu), n0(Q1P.mu), n0(Q1.mu)],
      ['CUF (%)', n1(G25.cuf), n1(G26.cuf), n1(Q1P.cuf), n1(Q1.cuf)],
      ['BESS commissioned, period end (MWh)', '0', n0(G26.bessMwh), '0', n0(Q1.bessMwh)],
      ['Revenue (₹ cr, Screener)', n0(G25.sales), n0(G26.sales), n0(Q1P.sales), n0(Q1.sales)],
      ['of which BESS power sales (₹ cr)', '0', 'small, n.d.', '0', n0(Q1.bessRev)],
      ['Operating EBITDA (₹ cr, Screener)', n0(G25.ebitdaScr), n0(G26.ebitdaScr), n0(Q1P.ebitdaScr), n0(Q1.ebitdaScr)],
      ['EBITDA margin (%)', ebM(G25), ebM(G26), ebM(Q1P), ebM(Q1)],
      ['Billed DSO, company (days)', '42', '14', '–', '20 (37 incl. BESS)'],
    ], source: 'AR FY25, AR FY26; Q4FY26 and Q1FY27 presentations; Screener.in. FY25 and Q1FY26 generation derived from the reported growth rates (segments.json).' } },
    { p: `**Batteries.** Q1FY27 BESS revenue was ₹${Q1.bessRev} cr against ~₹39 cr of charging power, giving ₹${Q1.bessEbitda} cr of EBITDA (~${Math.round(Q1.bessEbitda / Q1.bessRev * 100)}%); management puts the annual EBITDA yield on battery capex above 20%. Round-trip efficiency is ~89%, depth of discharge ~93% and state of health 99.9%; batteries run one four-hour cycle a day. On Screener's operating basis the contracted plants made ~${n1(reMQ1)}% in Q1 (₹${n0(reEbQ1)} cr on ₹${n0(Q1.reRev)} cr); the company's "88-89%" includes other income.` },
    { p: `**Receivables, leverage and the capitalisation lag.** Billed DSO fell from 181 days (FY23) to 14 (FY26) as the mix moved to central buyers and the LPS rules forced AP and Telangana to clear arrears (₹42 cr of late-payment surcharge came in with them in FY26). Net debt including leases and capital creditors was ₹${n0(netDebt26)} cr at Mar-26 (company basis ₹12,830 cr; the ₹8,823 cr on operating plants was 3.9x TTM EBITDA incl. other income, 4.4x a year earlier). After the QIP it was ₹12,600 cr at Jun-26 (operating part ₹7,550 cr, 2.9x), and the other ₹5,050 cr funds work in progress that earns nothing yet: CWIP rose from ₹${n0(cwip('FY25'))} cr to ₹${n0(cwip('FY26'))} cr (${Math.round(cwip('FY26') / (fa('FY26') + cwip('FY26')) * 100)}% of fixed assets plus CWIP).` },
    { callout: '**So what:** the operating plants are good and getting better (Rajasthan sun, central buyers, cash in 6-7 days). Earnings in FY27 jump because batteries that cost ~₹93 lakh per MWh are earning ₹30-35 lakh a year on peak-hour sales. That return is far above the 12-14% EBITDA yield a contracted FDRE project earns, and it is the part of the story with the least history.' },
  ],
};

const guide = C.guidance;
const growth = {
  id: 'growth', nav: 'Growth plan & execution', kicker: 'Growth', title: `10 GW and 25 GWh by 2030; transmission has already pushed 870 MW of FY27 capacity into FY28. We model ${bld.map(b => n0(b.addMw)).join(' / ')} MW`,
  blocks: [
    { p: `Management targets 10 GW of contracted generation and 25 GWh of storage by 2030. Of the 5,080 MW under construction, ${n0(C.business.ppaSignedMw - 2990)} MW have PPAs; the rest are LoAs. FY27 guidance has been cut once (1.89 GW in May-2025, 1.5 GW in May-2026) and the Q1FY27 call put the GNA dates for SJVN's 570 MW at Jun-2027 and NTPC's 300 MW hybrid at Sep-2027, although both plants are ready or nearly so; management will not run solar on temporary connectivity and charges batteries from the grid instead. Capex guidance for FY27 went up to ₹15,000-20,000 cr (₹2,958 cr in Q1).` },
    { exhibit: { type: 'table', title: 'Guidance against delivery', head: ['What', 'Guided', 'Delivered / latest'], wide: [2], rows: guide.map(g => [g[0], g[1], g[2]]), source: 'Q4FY25, Q4FY26 and Q1FY27 calls and presentations; AR FY26' } },
    { exhibit: { type: 'table', title: 'Our capacity build', head: ['', 'FY26A', ...F.years], rows: [
      ['Contracted capacity added (MW)', n0(G26.addMw), ...bld.map(r => n0(r.addMw))], ['Operating capacity, year end (MW)', n0(G26.mw), ...bld.map(r => n0(r.endMw))],
      ['Generation, existing 2,990 MW (MU; MU per MW)', n0(G26.mu), ...bld.map((r, i) => `${n0(r.exMu)} (${n2(CB.existing.muPerMw[i])})`)],
      ['Generation, new FDRE/hybrid (MU, time-weighted)', '–', ...bld.map(r => n0(r.newMu))],
      ['Contracted generation revenue (₹ cr)', n0(G26.sales), ...bld.map(r => n0(r.reRev))],
      ['BESS power sales (₹ cr; MWh at year end)', `small (${n0(G26.bessMwh)})`, ...bld.map(r => `${n0(r.bRev)} (${n0(r.mwh)})`)],
      { hl: true, cells: ['**Revenue (₹ cr)**', `**${n0(G26.sales)}**`, ...F.sales.map(v => `**${n0(v)}**`)] },
      ['EBITDA: contracted / BESS (₹ cr)', '–', ...bld.map(r => `${n0(r.reEb)} / ${n0(r.bEb)}`)],
      { hl: true, cells: ['**Operating EBITDA, Screener basis (₹ cr)**', `**${n0(G26.ebitdaScr)}**`, ...F.ebitda.map(v => `**${n0(v)}**`)] },
      ['Capex (₹ cr)', n0(A.capex[ia('FY26')]), ...F.capex.map(n0)],
    ], source: `GAM estimates (assumptions.json capBuild). New capacity at 3.7 MU per contracted MW (~42% CUF) and ₹4.40/kWh in FY27-28 (UC weighted tariff ₹4.4); FY29 additions 3.5 MU and ₹4.00 (LoA tariffs ₹2.52-4.70). Q1FY27 revenue ₹${n0(Q1.sales)} cr leaves ₹${n0((F.sales[0] - Q1.sales) / 3)} cr a quarter for Q2-Q4 FY27E.` } },
    { p: `**Capex per MW and funding.** Batteries cost ~₹93 lakh per MWh installed (~$100/kWh); FY26's ₹3,460 cr of capitalisation included ₹1,000-1,100 cr of batteries. A contracted FDRE MW needs ~2x its capacity in solar and wind plus 3-4 MWh of storage, so we estimate ~₹10 cr per contracted MW all-in (₹6-7 cr excluding batteries built early). Funding so far: IPO ₹2,293 cr net (₹1,795 cr used to repay debt), QIP ₹2,772 cr net, ₹15,000 cr of project debt tied up in FY26 and ₹6,000 cr+ in Q1FY27 (REC, PFC; NaBFID ₹2,309 cr for twelve SPVs), ₹3,300 cr refinanced at ~150 bps less. Debt is tied for ~85% of the PPA-signed book. The group also raised USD 334 million of offshore green bonds in 2021 (AR FY26 timeline); since listing, funding has been project loans, NCDs and the two equity issues.` },
    { callout: `**Our view:** we assume ${bld.map(b => n0(b.addMw)).join(' / ')} MW of additions (${n0(bld[2].endMw)} MW by Mar-29), behind guidance because the grid, not ACME, sets the dates. Batteries are ahead of plan (2 GWh by FY26 end against 1 GWh first guided; ~10 GWh by Mar-27 brought forward from CY27). Capex of ₹${n0(F.capex.reduce((s, v) => s + v, 0))} cr over three years is ~${n1(F.capex.reduce((s, v) => s + v, 0) / F.ebitda.reduce((s, v) => s + v, 0))}x the EBITDA of the same years: without more equity, net debt reaches ~₹${n0(Math.round((-F.treasury[2] - X.QIPNET) / 1000) * 1000)} cr by FY29E.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'An execution and storage edge, not a moat: tariffs are set in auctions everyone can enter',
  blocks: [
    { p: D.moat },
    { verdicts: [
      ['Execution', 'Strong', 'FY25 1,200 MW and FY26 442 MW (vs 450) delivered on time; in-house EPC and O&M', 'The main reason bids turn into EBITDA on schedule'],
      ['Storage', 'Strong (early)', '3.6 GWh running by Jul-2026, ~40% of India\'s commissioned BESS; ~15 GWh ordered (CATL, Hithium)', 'First-mover earnings while the spread is wide'],
      ['Sites and connectivity', 'Medium-strong', '~10 GW of connectivity, 18,000 acres; Rajasthan CUF 32.5% in Q1FY27', 'Cheaper energy per unit of capex'],
      ['Cost of capital', 'Medium', 'AA− (ICRA, CRISIL); 8.4% on operating debt vs ~6.2-8.3% for AAA NTPC Green', 'Thinner margin for error in auctions'],
      ['Pricing', 'None', 'Tariffs set in reverse auctions; BESS spreads set by the market', 'Returns depend on cost and timing, not price'],
    ], head: ['Advantage', 'Verdict', 'Evidence', 'So what'], title: 'Competitive scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls; ICRA/CRISIL (company presentation); GAM Research' },
  ],
};

module.exports = { operations, growth, moat };
