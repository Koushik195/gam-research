// Paytm report, part 2: what the company does, history and corporate actions, industry and regulation, tailwind test.
const X = require('./PAYTM.ctx');
const { C, D, A, n0, n1, sa, sq, Q1, FY26, BS } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const pct = (a, c) => Math.round(a / c * 100);
const gr = (a, c) => `${a >= c ? '+' : '−'}${Math.abs(Math.round((a / c - 1) * 100))}%`;

const business = {
  id: 'business', nav: 'What Paytm does', kicker: 'The business', title: 'Payments bring the merchants in; loan distribution makes the money',
  blocks: [
    { p: rs(C.business.what) },
    { p: rs(`${C.business.scale} ${C.business.model}`) },
    { exhibit: { type: 'table', title: 'The revenue lines, FY26', head: ['Line', 'What it is', 'Revenue (₹ cr)', 'Share', 'Growth FY26 / Q1FY27', 'How it earns'], wide: [1, 5], rows: [
      ['Payment services', 'Merchant payments (Soundbox, card machines, online gateway), consumer payments (UPI app, bill payments)', n0(FY26.payments), `${pct(FY26.payments, FY26.revenue)}%`, `${gr(FY26.payments, FY26.paymentsFY25)} / ${gr(Q1.payments, Q1.paymentsQ1FY26)}`, 'Device subscription rent; MDR on cards, EMI and credit on UPI; processing margin "comfortably above 4bps" of GMV after paying banks and networks'],
      ['Distribution of financial services', 'Merchant loans, personal loans and Postpaid (credit line on UPI) for partner banks and NBFCs; equity broking, MTF and wealth (Paytm Money); insurance', n0(FY26.finserv), `${pct(FY26.finserv, FY26.revenue)}%`, `${gr(FY26.finserv, FY26.finservFY25)} / ${gr(Q1.finserv, Q1.finservQ1FY26)}`, 'Sourcing and collection fees from lenders; broking and MTF income; no lending from Paytm\'s own balance sheet'],
      ['Marketing services', 'Advertising, deals and the remains of commerce (ticketing sold to Zomato in FY25)', n0(FY26.marketing), `${pct(FY26.marketing, FY26.revenue)}%`, `${gr(FY26.marketing, FY26.marketingFY25)} / ${gr(Q1.marketing, Q1.marketingQ1FY26)}`, 'Fees from brands and partners'],
      ['Other operating revenue', 'Mostly the government\'s PIDF device subsidy, which ended in Dec-2025', n0(FY26.other), `${pct(FY26.other, FY26.revenue)}%`, `${gr(FY26.other, FY26.otherFY25)} / ${gr(Q1.other, Q1.otherQ1FY26)}`, 'Subsidy; gone from FY27'],
      { hl: true, cells: ['**Total**', '', `**${n0(FY26.revenue)}**`, '**100%**', `${gr(FY26.revenue, FY26.revenueFY25)} / ${gr(Q1.revenue, Q1.revenueQ1FY26)}`, `Contribution margin ${FY26.cpPct}% (FY26), ${Q1.cpPct}% (Q1FY27)`] },
    ], source: 'Q4FY26 earnings release p.13 (6-May-2026); Q1FY27 earnings release pp.3-5, 12 (20-Jul-2026)' } },
    { pair: [
      { type: 'column', title: `Merchant GMV: ₹${sq('Q1FY26').gmv} lakh cr (Q1FY26) → ₹${Q1.gmv} lakh cr (Q1FY27), +${Q1.gmvGrowth}%`, unit: 'Merchant GMV (₹ lakh crore, quarter)', x: ['Q1FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'GMV', values: ['Q1FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'].map(q => sq(q).gmv), fmt: 'n1' }], labels: 'all', source: 'Paytm earnings releases' },
      { type: 'column', title: `Subscription merchants: 1.07 crore (Mar-24) → ${Q1.devices} crore (Jun-26)`, unit: 'Crore merchants on a device plan', x: ['Mar-24', 'Mar-25', 'Jun-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Devices', values: [1.07, 1.24, 1.30, 1.51, 1.57], fmt: 'n2' }], labels: 'all', source: 'Paytm earnings releases (Q4FY25, Q4FY26, Q1FY27)' },
    ] },
    { callout: `**So what:** payments revenue is under 0.1% of the money that flows through Paytm, and UPI, most of that flow, has paid nothing. The business works because the merchant relationship (the Soundbox on the counter) lets Paytm sell loans, and because costs have been cut hard. Revenue per rupee of GMV is low; revenue per merchant is what matters.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From wallet to merchant platform: an IPO at ₹2,150, the Payments Bank shutdown, and a rebuild on other banks\' rails',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['Nov-2021', 'IPO at ₹2,150 a share (3.86 cr new shares; net proceeds ₹8,113 cr)', 'The cash pile; the stock has not traded at the issue price since'],
      ['FY2023', 'Buyback of 1.56 cr shares', 'Share count ~64 cr since'],
      ['31-Jan-2024', 'RBI action against Paytm Payments Bank (associate, 49%) under section 35A: no new deposits, top-ups or UPI on PPBL after 15-Mar-2024; the nodal accounts of Paytm and its PA arm had to close', 'FY25 revenue −31%; loan distribution paused; stake fully impaired (₹227 cr, FY24)'],
      ['14-Mar-2024', 'NPCI approves Paytm as a third-party UPI app with Axis, HDFC, SBI and Yes Bank', 'Payments rebuilt on partner banks'],
      ['Q2FY25', 'Ticketing business sold to Zomato for ₹2,014 cr', '₹1,345 cr one-off gain in FY25'],
      ['Dec-2024', 'PayPay (Japan) rights sold; proceeds kept in USD assets', 'Cash up; lower yield, currency gains in reserves'],
      ['Apr-2025', 'Founder gives up 2.1 cr ESOPs; SEBI case on the grant settled in May-2025 without admission', '₹492 cr accelerated charge (FY25, exceptional); lower stock pay since'],
      ['Aug-Dec 2025', 'Payment Services subsidiary (PPSL) licensed as an online, offline and cross-border payment aggregator; offline business moved to it on 30-Nov-2025', 'Removes a long-standing licence overhang'],
      ['24-Apr-2026', 'RBI cancels the Payments Bank\'s licence; liquidation ordered on 8-Jul-2026', '"No direct financial or operational impact" (AR FY26); the stake was already written off'],
      ['15-Sep-2026', 'NPCI announces a 0.4% MDR on merchant UPI payments above ₹2,000 from 15-Oct-2026', 'A new revenue line (our ₹550 cr in FY28E)'],
    ], source: 'AR FY26 (21-Aug-2026) notes 10, 44-49 and secretarial audit; RBI press releases 31-Jan-2024, 24-Apr-2026, 28-Jul-2026; NPCI 14-Mar-2024; Q4FY25 release; press as dated' } },
    { p: rs(`**Why the Payments Bank matters for the numbers.** Paytm owned 49% of Paytm Payments Bank (PPBL), which held its wallets, FASTags and UPI handle. After the RBI's January-2024 action, Paytm moved its UPI business to four partner banks, lost the wallet, and lenders paused loans sourced through it, so FY25 revenue fell from ₹${n0(sa('FY24').revenue)} cr to ₹${n0(sa('FY25').revenue)} cr. The RBI gave as grounds for cancelling the licence in Apr-2026 that the bank's affairs were conducted in a manner detrimental to depositors, that "the general character of the management" was prejudicial to depositors' interests, and that it had failed to comply with licence conditions (RBI press release, 24-Apr-2026, as summarised). Paytm's annual report says the cancellation has "no direct financial or operational impact on the Group".`) },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry & regulation', kicker: 'Industry', title: 'Indian payments: UPI took the volume for free; MDR on UPI is about to change that, a little',
  blocks: [
    { p: rs(D.industry.structure) },
    { p: rs(`**The new UPI fee.** ${D.industry.mdr}`) },
    { p: rs(`**Competition.** ${D.industry.competition}`) },
    { bullets: [
      '**Licences:** PPSL holds RBI payment-aggregator authorisations (online Nov-2025; offline and cross-border Dec-2025, per press reports) and has applied for a wallet (prepaid instrument) licence. Paytm Europe received a Luxembourg payment-institution licence on 2-Jul-2026.',
      '**Subsidies gone:** the PIDF device subsidy ended in Dec-2025 (₹54 cr of Q1FY26 revenue, ₹8 cr in Q1FY27) and the FY26 UPI incentive was still "yet to be finalised" in May-2026. Management says it has calibrated the business to be profitable without them.',
      '**Lending rules:** Paytm sources loans for lenders; some carry a default-loss guarantee (financial-guarantee liability ₹209 cr at Mar-26, ₹315 cr a year earlier). RBI rules on such guarantees and on digital lending cap how much risk Paytm can take.',
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the digital-payments tailwind reach Paytm\'s shareholders? Through loans, devices and now MDR, not through UPI volume itself',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Question', 'Evidence', 'Verdict'], wide: [1], rows: [
      ['Is the market growing?', 'Paytm\'s consumer UPI GTV +45% y/y in Q1FY27 against ~20% for the industry (company estimate, NPCI)', '**Yes**'],
      ['Is Paytm gaining share?', `Merchant GMV +${Q1.gmvGrowth}% in Q1FY27 (27% in Q4FY26); subscription merchants ${Q1.devices} crore (+21%); MTU ${Q1.mtu} crore (+8%)`, '**Yes, after losing it in 2024**'],
      ['Does it reach revenue?', `Revenue +${Math.round((Q1.revenue / Q1.revenueQ1FY26 - 1) * 100)}% in Q1FY27; net payment revenue +${Q1.nprGrowthComparable}% excluding PIDF but only +${Q1.nprGrowthReported}% reported, as device rent per merchant fell`, '**Partly**'],
      ['Does it reach margins?', `EBITDA margin ${sq('Q1FY26').marginPct}% → ${sq('Q1FY27').marginPct}% in a year; contribution margin ${Q1.cpPctQ1FY26}% → ${Q1.cpPct}% (PIDF gone)`, '**Yes, through cost cuts**'],
      ['Does it reach shareholders?', `ROE ${n1(A.roe[X.b])}% in FY26; we forecast {{F.roe.2|pct}} by FY29E; no dividend`, '**Not yet**'],
    ], source: 'Q1FY27 earnings release pp.3-4, 12-13; GAM Research' } },
    { callout: '**Verdict:** the payments boom mostly went to UPI, which paid acquirers nothing. Paytm has grown anyway by selling what UPI alone cannot: devices, credit and card acceptance, and loans to the merchants it serves. The MDR on large UPI payments would be the first time the volume itself pays; how much reaches Paytm is not yet known.' },
  ],
};

module.exports = { business, history, industry, tailwind };
