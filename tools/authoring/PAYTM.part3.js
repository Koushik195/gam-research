// Paytm report, part 3: revenue lines and our build, unit economics (contribution to EBITDA to profit), moat.
const X = require('./PAYTM.ctx');
const { C, D, F, AJ, A, n0, n1, sa, sq, SQ, Q1, FY26, BL, LINES, build, adjE, adjM } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const NM = BL.names;
const gr = k => BL.growth[k].map(v => (v >= 0 ? '+' : '−') + Math.abs(v) + '%').join(' / ');
const QS = SQ.filter(q => q.payments != null);
const K = C.kpis;

const segments = {
  id: 'segments', nav: 'Revenue lines & our build', kicker: 'Segments', title: 'Financial services is the profit engine; payments is the funnel, and MDR could make it a profit line too',
  blocks: [
    { h: 'Payment services' },
    { p: rs(`Payment services revenue grew ${Math.round((Q1.payments / Q1.paymentsQ1FY26 - 1) * 100)}% in Q1FY27 to ₹${n0(Q1.payments)} cr. Merchant GMV grew ${Q1.gmvGrowth}% (24% in Q3FY26, 27% in Q4FY26) as Paytm won back share after 2024, and the processing margin (what Paytm keeps after paying banks and card networks) is now "comfortably above 4bps" of GMV, up from ~3bp, because more payments come through credit cards on UPI, EMI and Postpaid, which carry MDR. Net payment revenue was ₹${Q1.netPaymentRevenue} cr in Q1FY27 (+${Q1.nprGrowthComparable}% excluding the PIDF subsidy, +${Q1.nprGrowthReported}% reported): device rent per merchant has slipped as Paytm cut prices for high-engagement merchants. Payment processing charges were ${'0.11'}% of GMV.`) },
    { h: 'Distribution of financial services' },
    { p: rs(`Financial-services revenue grew 52% in FY26 to ₹${n0(FY26.finserv)} cr and ${Math.round((Q1.finserv / Q1.finservQ1FY26 - 1) * 100)}% in Q1FY27 to ₹${n0(Q1.finserv)} cr. Merchant loans are the core: more than half of disbursements go to repeat borrowers, and partners' bucket-1 resolution runs at 83-90% with expected credit loss of 4.5-5.0% (Q1FY27 release). Postpaid (a credit line on UPI) and personal loans are growing, and management expects Postpaid to contribute "meaningful revenue and EBITDA from FY 2028 onwards". Paytm stopped disclosing the value of loans distributed after Q4FY25 (merchant loans ₹${n0(K.loansDistributed.merchantLoansFY25)} cr in FY25).`) },
    { pair: [
      { type: 'column', title: 'Revenue by line, by quarter', unit: '₹ crore', x: QS.map(q => q.q), series: [{ name: 'Payment services', values: QS.map(q => q.payments), fmt: 'num' }, { name: 'Financial services', values: QS.map(q => q.finserv), fmt: 'num' }, { name: 'Marketing', values: QS.map(q => q.marketing), fmt: 'num' }], labels: 'all', source: 'Q1FY27 earnings release p.12; Q4FY26 release p.13' },
      { type: 'line', title: `Financial services' share of revenue: ${Math.round(sa('FY24').finserv / sa('FY24').revenue * 100)}% (FY24) → ${Math.round(Q1.finserv / Q1.revenue * 100)}% (Q1FY27)`, unit: '% of revenue', x: ['FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Financial services share', values: [...['FY24', 'FY25', 'FY26'].map(y => Math.round(sa(y).finserv / sa(y).revenue * 1000) / 10), Math.round(Q1.finserv / Q1.revenue * 1000) / 10], fmt: 'pct' }], labels: 'all', source: 'AR FY26; Q1FY27 release; GAM calculation' },
    ] },
    { exhibit: { type: 'table', title: 'Our revenue build by line (₹ crore)', head: ['Line', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Growth FY27-29E'], wide: [0], rows: [
      ...LINES.map(k => [NM[k], n0(BL.base[k]), ...build.map(r => n0(r[k])), gr(k)]),
      ['of which UPI MDR (in payments)', '–', ...BL.mdr.map(n0), '0.4% on merchant UPI above ₹2,000 from 15-Oct-2026'],
      { hl: true, cells: ['**Total revenue**', `**${n0(FY26.revenue)}**`, ...build.map(r => `**${n0(r.rev)}**`), '{{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}'] },
    ], source: 'Q4FY26 earnings release p.13 (FY26); GAM estimates (the model\'s revenue is checked against this build)' } },
    { p: rs(`**Why these numbers.** ${AJ.build._growthWhy}`) },
  ],
};

const f24 = sa('FY24'), f25 = sa('FY25'), f26 = sa('FY26');
const economics = {
  id: 'economics', nav: 'Unit economics', kicker: 'Unit economics', title: `Contribution ${FY26.cpPct}%, EBITDA ${n1(FY26.ebitda / FY26.revenue * 100)}% of revenue (FY26): the gap is indirect cost, which Paytm has cut by a sixth`,
  blocks: [
    { p: `Paytm reports a contribution profit (revenue less payment processing charges, cashback and other direct costs), then EBITDA after indirect costs: staff (including the ESOP charge), software and cloud, marketing and other. Since FY27 it no longer publishes "EBITDA before ESOP" or other adjusted numbers, so its EBITDA and Screener's are the same. Below EBITDA, interest on the cash pile (₹${n0(FY26.otherIncome)} cr in FY26 before exceptional items) was larger than EBITDA itself in FY26.` },
    { exhibit: { type: 'table', title: 'From revenue to net profit (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], rows: [
      ['Revenue', n0(f24.revenue), n0(f25.revenue), n0(f26.revenue), n0(sq('Q1FY26').revenue), n0(Q1.revenue)],
      ['Contribution profit', n0(f24.cp), n0(f25.cp), n0(f26.cp), n0(sq('Q1FY26').cp), n0(Q1.cp)],
      ['Contribution margin', f24.cpPct + '%', f25.cpPct + '%', f26.cpPct + '%', sq('Q1FY26').cpPct + '%', Q1.cpPct + '%'],
      ['Indirect costs (incl. ESOP)', n0(f24.cp - f24.ebitdaCo), n0(f25.cp - f25.ebitdaCo), n0(FY26.indirect), n0(Q1.indirectQ1FY26), n0(Q1.indirect)],
      ['of which ESOP charge', n0(f24.esop), n0(f25.esop), n0(f26.esop), 'n.d.', 'n.d.'],
      ['EBITDA (company)', n0(f24.ebitdaCo), n0(f25.ebitdaCo), n0(FY26.ebitda), n0(Q1.ebitdaQ1FY26), n0(Q1.ebitda)],
      ['Exceptional items', n0(f24.exceptional), n0(f25.exceptional), n0(f26.exceptional), n0(sq('Q1FY26').exceptional), '0'],
      { hl: true, cells: ['**Net profit**', `**${n0(f24.pat)}**`, `**${n0(f25.pat)}**`, `**${n0(f26.pat)}**`, `**${n0(Q1.patQ1FY26)}**`, `**${n0(Q1.pat)}**`] },
    ], source: 'Q4FY25 and Q4FY26 earnings releases, AR FY26, Q1FY27 release p.12-13. FY24 exceptional includes the ₹227 cr Payments Bank impairment; FY25 the ₹1,345 cr ticketing gain less ₹522 cr of ESOP acceleration and impairments; FY26 the ₹190 cr First Games loan write-off. FY25 ESOP excludes ₹492 cr booked as exceptional.' } },
    { bullets: [
      `**Direct costs:** payment processing charges ₹${n0(FY26.processingCharges)} cr (0.11% of GMV), cashback ₹${n0(FY26.cashback)} cr and other direct costs ₹${n0(FY26.otherDirect)} cr in FY26. Contribution margin is guided at "mid-50s": Q1FY26's 60% was flattered by the PIDF subsidy.`,
      `**Indirect costs:** ₹${n0(FY26.indirectFY25)} cr in FY25 → ₹${n0(FY26.indirect)} cr in FY26; in Q1FY27 +6% y/y against revenue +28% (47% of revenue vs 56%). Sales and service staff cost rose 27% (more feet on the street in smaller towns); the "cost of building the platform" fell 3% (AI-led productivity, software and cloud −5%).`,
      `**Our path:** EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for FY27-29E (₹{{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr), after an ESOP charge of ₹${AJ.adjBridge.esop.join(' / ')} cr (EBITDA before ESOP ${adjM.map(n1).join('% / ')}%, our estimate).`,
    ] },
  ],
};

const moatRows = [
  ['Merchant footprint', `${Q1.devices} crore paying device merchants, 5.0 crore registered merchants; Soundbox at "1.57 crore storefronts"`, 'Strong'],
  ['Data for lending', 'Daily payment flows of each merchant feed partners\' underwriting; >50% of merchant-loan disbursements to repeat borrowers', 'Moderate-strong'],
  ['Consumer app', `${Q1.mtu} crore monthly users; UPI GTV growing 2.2x the industry, but PhonePe and Google Pay are larger`, 'Moderate'],
  ['Payment acceptance itself (UPI)', 'Free to merchants until the Oct-2026 MDR, and contested by every bank and app', 'Weak'],
  ['Regulatory standing', 'PA licences granted in 2025 after the Payments Bank shutdown; wallet licence applied for; lending depends on partners and RBI rules', 'Weak-moderate'],
  ['Balance sheet', `₹${n0(C.balanceMar26.companyCash)} cr of own cash, no debt`, 'Strong'],
];
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: reach and merchant data, not the payment itself',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: moatRows.map(r => [r[0], r[1], `**${r[2]}**`]), source: 'Q1FY27 earnings release pp.3-5, 13; GAM Research' } },
    { p: rs(D.moat) },
    { h: 'What the bears say' },
    { bullets: D.critiques.map(rs) },
    { callout: '**Verdict:** a narrow moat built on distribution: the largest merchant base in Indian payments and the data to lend against it. It supports fast growth in loan distribution while lenders are willing; it does not protect Paytm from a regulator or from PhonePe pricing devices at zero.' },
  ],
};

module.exports = { segments, economics, moat };
