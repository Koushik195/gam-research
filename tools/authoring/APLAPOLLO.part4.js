// APL Apollo report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./APLAPOLLO.ctx');
const { C, D, F, A, AS, b, Q1, n0, n1, n2, pc, epsCagr, withEps, streetEps28, ebitdaT } = X;
const G = Object.fromEntries(Object.entries(C.guidance).map(([k, v]) => [k, String(v).replace(/Rs ?(?=[0-9])/g, '₹')])), OH = D.ownership;

const guidance = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: volume −6%, but EBITDA per tonne held at ₹5,522; management kept its 15-20% volume guide',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'Q4FY26', 'Comment'], wide: [4], rows: [
      ['Sales volume (kt)', n0(Q1.volumeKt), '794', '925', '−6% YoY, −19% QoQ: UAE, SG Premium, gas shortage, dealer destocking'],
      ['Revenue', n0(Q1.revenue), '5,170', '6,269', '+8% YoY on higher steel prices; incl. ₹240 cr of trading'],
      ['EBITDA (excl. other income)', n0(Q1.ebitda), '372', '511', '+11% YoY; 7.3% margin'],
      ['EBITDA per tonne (₹)', n0(Q1.ebitdaT), '4,683', '5,525', 'Gross profit +₹1,000/t QoQ from pricing'],
      ['Other income / interest / depreciation', `${n0(Q1.otherIncome)} / ${n0(Q1.interest)} / ${n0(Q1.dep)}`, '26 / 33 / 54', '36 / 32 / 59', ''],
      ['Net profit / EPS (₹)', `${n0(Q1.pat)} / ${n2(Q1.eps)}`, '237 / 8.55', '354 / 12.76', '+11% YoY'],
      ['Operating cash flow / capex / net cash', `${n0(Q1.ocf)} / ${n0(Q1.capex)} / ${n0(Q1.netCash)}`, '–', '– / – / 1,532', 'Inventory +₹456 cr as sales fell'],
    ], source: 'Q1FY27 presentation (1-Aug-2026); Screener.in' } },
    { exhibit: { type: 'table', title: 'What management has said (4-May and 3-Aug-2026)', head: ['Topic', 'Guidance', 'Our reading'], wide: [1, 2], rows: [
      ['FY27 volume', G.fy27Volume, `We model ${n0(F.volume[0] / 1000)} kt (+${n1(AS.volume.growth[0])}%): Q2-Q4 would need +21% YoY for 4 Mn t`],
      ['FY27 EBITDA', G.fy27Ebitda, `Our FY27E EBITDA ₹{{F.ebitda.0|num}} cr (+{{F.ebitdaGrowth.0|pct}}) is below the guide because volume is`],
      ['EBITDA per tonne', G.ebitdaT, `₹${n0(ebitdaT[0])} / ₹${n0(ebitdaT[1])} / ₹${n0(ebitdaT[2])} FY27-29E`],
      ['Capacity', '5 Mn t to 8 Mn t by FY28 (2 Mn t greenfield, 1 Mn t debottlenecking); Gorakhpur Sep-2026, Siliguri Q4FY27, New Malur by Dec-2027', 'We do not need 8 Mn t: our FY29E volume is 5.0 Mn t'],
      ['Capex', G.capex, `₹${n0(AS.capex[0])} / ₹${n0(AS.capex[1])} / ₹${n0(AS.capex[2])} cr`],
      ['Cash use', G.cash, 'We assume a 25% payout; a buyback would add to EPS'],
      ['Returns', G.roce, 'Our ROE {{F.roe.1|pct}} in FY28E'],
    ], source: 'Q4FY26 call (4-May-2026); Q1FY27 call (3-Aug-2026)' } },
    { callout: '**So what:** the spread held up in a quarter when volume fell 19% QoQ, which supports the pricing-power argument. The volume miss is the problem: APL Apollo has guided 15-20% volume growth for several years and delivered 21% (FY25) and 11% (FY26). July\'s 300 kt+ and the August-September targets put Q2 near 1.0 Mn t if they are met; Q2FY27 results are due by mid-November 2026.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: GREEN. Cash conversion is strong and there are no material one-offs; the risk is inventory swings',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Cash conversion', 'Operating cash flow ₹1,112 cr (FY24), ₹1,219 cr (FY25), ₹2,103 cr (FY26) vs EBITDA ₹1,193 / 1,199 / 1,808 cr (Screener); 89-133% of EBITDA since FY23', 'Green'],
      ['One-off items', 'Exceptional items after tax: +₹26 cr (FY25), −₹5 cr (FY26); under 4% of profit. EPS before them differs by <₹1', 'Green'],
      ['Inventory gains and losses', 'Steel-price falls cut the spread (₹1,821/t in Q2FY25); rises help. Q4FY26 and Q1FY27 had rising steel prices, which may have flattered EBITDA per tonne', 'Amber'],
      ['Other income', `₹106 cr (FY26): interest on deposits ₹69 cr, forex ₹19 cr, export-obligation amortisation ₹11 cr (AR note 28); our FY27E ₹{{F.otherIncome.0|num}} cr`, 'Green'],
      ['Government grants', 'SGST and other state incentives recognised as other operating revenue (₹34 cr in FY26) and netted against costs; ₹108 cr of SGST refunds receivable', 'Amber'],
      ['Customer concentration', 'One customer above 10% of FY26 revenue (AR note 27), not named', 'Amber'],
      ['Disclosure', 'Segment EBITDA per tonne dropped from Q1FY27 ("competitors used it")', 'Amber'],
    ], source: 'Annual Report FY26 (notes 27-28, 37); Q4FY26 and Q1FY27 presentations and calls; Screener.in' } },
    { callout: '**Accounting flag: GREEN.** Profit turns into cash, working capital is funded by suppliers, and there are no large one-offs. We note two smaller items: state-incentive income, and the loss of segment disclosure from Q1FY27, which makes the mix harder to track.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group (the Sanjay Gupta family, through S Gupta Holding Pvt Ltd) held ${n2(OH.promoters)}%, foreign institutions ${n2(OH.fii)}%, domestic institutions ${n2(OH.dii)}% and the public ${n2(OH.public)}%, across ${(OH.shareholders / 1e5).toFixed(2)} lakh holders. Named holders (${OH.namedAsOf}): ${OH.named.map(r => `${r[0]} ${r[1]}%`).join('; ')}. Pledged shares: ${OH.pledge}. ${OH.history}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (%)', head: ['', 'Mar-2021', 'Mar-2023', 'Mar-2025', 'Mar-2026', 'Jun-2026'], rows: [
    ['Promoters', '37.00', '31.16', '28.31', '28.25', '28.25'], ['Foreign institutions', '24.20', '25.71', '31.78', '37.52', '35.12'], ['Domestic institutions', '10.04', '11.08', '16.74', '16.05', '18.58'], ['Public and others', '28.76', '32.05', '23.17', '18.18', '18.04'],
  ], source: 'BSE shareholding pattern via Screener.in' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: GREEN-AMBER. A founder who takes no salary and a clean balance sheet; a falling promoter stake and less disclosure',
  blocks: [
    { p: `Chairman and MD: ${C.management.cmd}. Chief Strategy Officer: ${C.management.cso}. CFO: ${C.management.cfo}. Director - Operations & Group CFO: ${C.management.ops}. Auditor: ${C.management.auditor}.` },
    { verdicts: [
      ['Pay', 'Good', 'The CMD drew nil remuneration in FY26; whole-time director 44x the median employee (AR FY26)', 'The founder is paid through the dividend, like other shareholders.'],
      ['Capital discipline', 'Good', 'Capacity doubled with capex of ₹600-860 cr a year; net cash ₹1,532 cr; ROCE 32-37%', 'No large acquisitions, no leverage.'],
      ['Promoter stake', 'Moderate', '37.0% (Mar-2021) to 28.3%: Tricoat-merger dilution and sales (1.08% in Jun-2024 at ₹1,619); no pledge', 'A low stake for a founder-run company; no selling seen in FY26-Q1FY27.'],
      ['Related parties', 'Moderate', 'Group companies Apollo Pipes, SG Mart and SG Finserv; related-party purchases 0.45% and sales 0.003% of totals (FY26 BRSR); a shared-services company is being set up', 'Small today; worth watching as group services are pooled.'],
      ['Guidance and disclosure', 'Moderate', 'Volume guidance missed in FY26 and Q1FY27; segment margins withdrawn from Q1FY27', 'Treat volume guidance as a ceiling.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Annual Report FY26; Q1FY27 call; BSE shareholding' },
  ],
};

const col = s => `${s.broker} (${s.date.slice(8, 10)}-${s.date.slice(5, 7)})`;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}, below the street because we assume slower volume',
  blocks: [
    { p: `Volume +${n1(AS.volume.growth[0])}% / +${n1(AS.volume.growth[1])}% / +${n1(AS.volume.growth[2])}%; revenue per tonne +${AS.revPerUnitGrowth.join('% / +')}%; EBITDA per tonne ₹${n0(ebitdaT[0])} / ₹${n0(ebitdaT[1])} / ₹${n0(ebitdaT[2])}, i.e. a margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr; other income ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr (6% on net cash plus ₹30 cr); interest ₹{{as.interest.0|num}} / ₹{{as.interest.1|num}} / ₹{{as.interest.2|num}} cr; tax 24.5%. EPS grows ~${Math.round(epsCagr)}% a year from FY26's ₹${n2(A.eps[b])} to FY29E.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (excl. other income)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; net of borrowings incl. FDs in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates. The engine holds working capital at FY26\'s −2.7% of revenue.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (post-results notes standing on 30-Sep-2026)', head: ['', 'GAM', ...withEps.map(col)], rows: [
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', ...withEps.map(s => n1(s.eps.FY27E))],
      ['EPS FY28E (₹)', '{{F.eps.1|n2}}', ...withEps.map(s => n1(s.eps.FY28E))],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}**`)] },
    ], source: `Broker notes as listed in the street chapter (read). Median broker FY28E EPS ₹${n1(streetEps28)}; consensus ₹52 / ₹64 for FY27-28E as printed by IDBI Capital (3-Aug-2026).` } },
    { callout: `**Where we differ.** Our FY28E EPS of ₹{{F.eps.1|n2}} is ${pc((F.eps[1] / streetEps28 - 1) * 100)} vs the brokers' median ₹${n1(streetEps28)}. The gap is volume: SBICAP models +14% and +22% for FY27-28E and the others ~11-15% a year; we model +${n1(AS.volume.growth[0])}% and +${n1(AS.volume.growth[1])}% because Q1 started 6% down and the company has missed volume guidance before. On EBITDA per tonne we are close to the street (SBICAP ₹5,379 / ₹5,891; we ₹${n0(ebitdaT[0])} / ₹${n0(ebitdaT[1])}).` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
