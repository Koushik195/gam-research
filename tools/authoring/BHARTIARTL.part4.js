// Bharti Airtel report, part 4: moat, Q1FY27, earnings quality, ownership, governance, forecasts vs street.
const X = require('./BHARTIARTL.ctx');
const { D, F, A, Q1, Q1Y, n0, n1, pc, seg, coEbitda, ST, medOf } = X;
const O = D.ownership.categories;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A real moat in a three-player market, but pricing power is shared with Jio',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: [
      ['Spectrum and network scale', 'Strong', '3.47 lakh towers, 12 lakh mobile broadband base stations, 5.4 lakh km of fibre; spectrum is auctioned and scarce'],
      ['Customer quality (ARPU, postpaid)', 'Strong', 'ARPU ₹264 vs Jio ₹216 and Vi ₹177 (Q1FY27); 30 mn postpaid; revenue share 39.7%, +~400 bps in five years'],
      ['Market structure', 'Strong', 'Three private players plus BSNL; entry needs spectrum, towers and years of losses'],
      ['Pricing power', 'Moderate', 'No tariff increase since Jul-2024; Airtel follows or moves with Jio, it does not lead alone'],
      ['Towers (Indus)', 'Strong', 'Largest tower company; long contracts with all three operators'],
      ['Africa', 'Moderate', '#1 or #2 in 13 of 14 markets; currency and regulatory risk'],
      ['Enterprise / data centres', 'Moderate', '~12% data-centre market share (management); capital-hungry, crowded'],
    ], source: 'Q1FY27 KPI workbook and call; AR FY26; Light Reading (20-Aug-2026)' } },
    { callout: '**Verdict: a wide moat on the network and the customer base, a narrow one on price.** The three-player structure protects returns; but India\'s unlimited-data plans leave little room to charge for use, and Airtel cannot raise prices unless Jio does.' },
  ],
};

const q1 = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: revenue +18%, EBITDA +19%, the Africa stake raised to 79%',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 by segment (₹ crore)', head: ['', 'Revenue', 'YoY', 'EBITDA', 'Margin', 'Margin a year ago'], rows: ['mob', 'home', 'dth', 'ab', 'pas', 'afr'].map(k => [X.SEGNAME[k], n0(Q1[k + 'Rev']), pc((Q1[k + 'Rev'] / Q1Y[k + 'Rev'] - 1) * 100), n0(Q1[k + 'Ebitda']), n1(Q1[k + 'Ebitda'] / Q1[k + 'Rev'] * 100) + '%', n1(Q1Y[k + 'Ebitda'] / Q1Y[k + 'Rev'] * 100) + '%']).concat([{ hl: true, cells: ['**Group**', `**${n0(Q1.coRev)}**`, pc((Q1.coRev / Q1Y.coRev - 1) * 100), `**${n0(Q1.coEbitda)}**`, n1(Q1.coEbitda / Q1.coRev * 100) + '%', n1(Q1Y.coEbitda / Q1Y.coRev * 100) + '%'] }]), source: 'Q1FY27 KPI workbook and press release (4-Aug-2026)' } },
    { p: 'Net income to owners ₹8,167 cr (₹8,057 cr before exceptionals; a ₹353 cr provision to settle a commercial dispute in Africa). Capex ₹13,386 cr; net debt before leases ₹81,852 cr, 0.69x annualised EBITDAaL. On the call (5-Aug-2026) management: (1) said the industry\'s pricing "architecture" must be repaired but gave no tariff timing; (2) explained the Homes slowdown as a deliberate FWA reset; (3) confirmed the 1 GW data-centre plan and that Nxtra will be funded by equity and debt; (4) said Airtel Money is preparing to list in London in H2 2026; (5) launched lending through its own NBFC (disbursals ~₹750 cr a month via Airtel Finance).' },
    { callout: '**Read-across:** a clean quarter. The two soft spots, Homes adds and DTV, are small; the big swing factors (tariffs, Africa currencies) were not tested.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Clean audits; watch the exceptional items, the minorities and the dues outside net debt',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Item', 'What we found'], wide: [1], rows: [
      ['Exceptional items', 'Almost every year: FY26 ₹3,161 cr charge (Q4), Q1FY27 ₹353 cr; FY25 a large gain on consolidating Indus. Our forecasts carry none'],
      ['Minorities', `₹7,128 cr of FY26 profit (21%); falls after the Africa swap. Screener's "Net Profit" is before minorities: we patch it`],
      ['Leases (Ind AS 116)', 'Tower and site rent sits below EBITDA; the company also reports EBITDAaL (after leases): ₹29,840 cr vs EBITDA ₹33,599 cr in Q1FY27'],
      ['Government dues', '₹88,713 cr of spectrum and AGR instalments inside net debt; a ₹34,704 cr sub-judice AGR provision (merged Telenor / Tata Tele) in payables, outside it'],
      ['Restated history', 'Company packs restate FY24-25 as if Indus were consolidated; statutory (Screener) figures are not restated'],
      ['Deferred tax', 'Deferred tax assets ₹20,579 cr at Jun-26 keep cash tax below the book charge in India'],
    ], source: 'Q1FY27 results notes; AR FY26; IR packs' } },
    { callout: '**Verdict: AMBER.** Nothing suggests misreporting, but reported profit is rarely clean (exceptionals, minorities, consolidation gains), and a large AGR provision sits outside the net debt the company and the street quote.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At 30-Jun-2026 the promoter group held ${O.promoters}% (Bharti Telecom 39.5%, Singtel\'s Pastel ~7.3%, ICIL 2.35%), foreign investors ${O.fii}%, Indian institutions ${O.dii}%, the government ${O.government}% and the public ${O.public}% (${n0(D.ownership.shareholders)} shareholders). ${D.ownership.trend}` },
  ...base.blocks,
  { callout: '**So what:** half the shares sit with the two founding partners, so the free float is ~50%. Singtel has been a steady seller of its direct stake; each block sale is a short-term overhang, but domestic funds have absorbed them.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Experienced management and a partner (Singtel) on the board',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Assessment', 'Score'], wide: [1], rows: [
      ['Execution', 'Consistent share gains, cost programme ("War on Waste": ₹11,000 cr of network opex saved in five years), timely payment of government dues', 'GREEN'],
      ['Capital allocation', 'Prepaid ₹65,808 cr of costly spectrum debt; progressive dividend; Africa stake bought with shares, not cash', 'GREEN'],
      ['Related parties', 'ICIL (promoter family) swap at ₹1,923 a share; Indus and Hexacom are related parties; Singtel on the board', 'AMBER'],
      ['Disclosure', 'Detailed quarterly KPI workbooks and IR packs; calls with full transcripts', 'GREEN'],
      ['Regulatory exposure', 'AGR, spectrum and licence-fee disputes recur; government is also a creditor', 'AMBER'],
    ], source: 'Company filings; Q1FY27 and Q4FY26 calls; GAM Research' } },
    { callout: '**Verdict: GREEN-AMBER.** Gopal Vittal (Executive Vice Chairman) and Shashwat Sharma (MD & CEO, India) run a disciplined operation; the related-party swap with the promoter family was at a market price but deserves scrutiny.' },
  ],
};

const streetEps = ST.filter(s => s.eps && s.eps.FY27E);
const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs street', kicker: 'Our forecasts', title: 'Our EPS is close to the street; we assume the tariff increase a little later',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Company EBITDA', n0(X.A26.coEbitda), ...coEbitda.map(n0)],
      ['of which India mobile / Africa', `${n0(X.A26.mobEbitda)} / ${n0(X.A26.afrEbitda)}`, ...[0, 1, 2].map(i => `${n0(seg('mob').adjEbitda[i])} / ${n0(seg('afr').adjEbitda[i])}`)],
      ['EBITDA (Screener basis)', n0(A.ebitda.at(-1)), ...F.ebitda.map(n0)],
      ['Depreciation / finance cost', `${n0(A.dep.at(-1))} / ${n0(A.interest.at(-1))}`, ...[0, 1, 2].map(i => `${n0(F.dep[i])} / ${n0(F.interest[i])}`)],
      ['Net profit to owners', n0(A.pat.at(-1)), ...F.pat.map(n0)],
      { hl: true, cells: ['**EPS (₹)**', `**${n1(A.eps.at(-1))}**`, ...F.eps.map(e => `**${n1(e)}**`)] },
    ], source: 'GAM estimates; FY26 actual (attributable, pro forma on 624.1 cr shares)' } },
    { exhibit: { type: 'table', title: 'EPS vs brokers that publish it (₹)', head: ['Broker (date)', 'FY27E', 'FY28E', 'vs GAM FY28E'], rows: [
      ...streetEps.map(s => [`${s.broker} (${X.shortDate(s.date)})`, n1(s.eps.FY27E), n1(s.eps.FY28E), pc((s.eps.FY28E / F.eps[1] - 1) * 100)]),
      { hl: true, cells: ['**GAM**', `**${n1(F.eps[0])}**`, `**${n1(F.eps[1])}**`, ''] },
    ], source: 'PL Capital and ICICI Securities result notes (6-Aug-2026)' } },
    { callout: '**Where we differ:** the street assumes a 10-15% tariff increase within FY27; we assume ~10% early in FY28. Our FY27E EPS is therefore 4-6% below PL and ICICI Securities; by FY28E we are in between them. We also deduct fewer minorities after the Africa swap.' },
  ],
};

module.exports = { moat, q1, quality, ownership, governance, forecasts };
