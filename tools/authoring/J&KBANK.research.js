// J&K Bank report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// franchise, spread and NIM, asset quality, deposits and funding, capital and ECL, ROA tree, moat, Q1FY27 and guidance,
// earnings quality, ownership, governance, forecasts, street, valuation, risks, glossary, statement notes).
// Shared inputs in J&KBANK.ctx.js. Forecast and valuation figures are live tokens that follow assumptions.json.
const X = require('./J&KBANK.ctx');
const { F, V, SG, n0, n1, n2, pc, pc1, price, pbMult, bvSep28, PB21, PB23, fwdPb, fwdPbNow, trailPbNow, rating, ST, Q1, mv, bvps26, SET, tpMed, ecl, sensRows } = X;
const P2 = require('./J&KBANK.part2'), P3 = require('./J&KBANK.part3'), P4 = require('./J&KBANK.part4'), P5 = require('./J&KBANK.part5'), P6 = require('./J&KBANK.part6');
const pNav = price / Q1.navPerShare, post23 = sensRows[2];

const cover = {
  headline: 'J&K Bank earned its re-rating in FY23-FY26; now growth is coming from low-yield corporate loans outside the Valley and ECL ends the free provisions. At 0.78x forward book it trades well above its own history',
  lead: `Jammu & Kashmir Bank is an old private-sector bank controlled (59.4%) by the administrations of the Union Territories of J&K and Ladakh: ₹1.28 lakh crore of net advances and ₹1.73 lakh crore of deposits (Jun-2026), 62% of loans and 83% of deposits in J&K and Ladakh, where it is the government's banker. After losses in FY17 and FY20 and a 2019 board overhaul, ROE rose from ~7% to 15-16% in FY24-FY26 (consolidated, Screener book; 17-18% on the bank's own basis), helped by near-zero provisions. Q1FY27 broke the run: NIM fell to 3.28% and profit 12.5%, while loans outside J&K grew 63%, mostly to corporates, funded by costly term deposits. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E and ROE of ~13%, below the 13.7% cost of equity. The street (one broker with a dated note: Anand Rathi, Buy ₹${n0(tpMed)}) values it on **price to book**. Applying **${pbMult}x to Sep-28E book of ₹${n0(bvSep28)}** (its own ${n2(PB21.med)}x median forward P/B since Apr-2021 × the PSU-bank set's ${pc1(SET.move)} move) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The recovery was real, but provisions did a lot of the work', p: `Profit rose from ₹428 cr (FY21) to ₹2,360 cr (FY26). Of the ₹2,427 cr rise in pre-tax profit, about ₹1,020 cr came from provisions falling from ₹1,050 cr to ₹29 cr, helped by recoveries from written-off loans and upgrades. From 1-Apr-2027 the RBI's ECL rules apply: a one-time charge to reserves of up to ₹1,600-1,700 cr (management: "slightly lesser"; we use ~₹${n0(ecl)} cr) and higher running provisions. We model credit cost of 0.30% / 0.45% / 0.45% for FY27-29E.` },
    { h: 'Growth has moved to where the bank has no edge', p: 'In the year to Jun-2026 advances in J&K and Ladakh grew 10% while those in the rest of India grew 62.6% to ₹49,729 cr, 73% of them corporate loans. The rest-of-India book is now 38% of the total, funded by deposits with only a 12.2% CASA ratio. Corporate loans rose from 24% to 34% of the bank\'s book in a year. Fast growth into unfamiliar books deserves caution at a bank whose FY20 needed ₹2,523 cr of NPA provisions (standalone) and produced a ₹1,139 cr loss.' },
    { h: 'The home franchise is strong and hard to attack', p: 'In J&K and Ladakh the bank has 872 branches, 48% CASA and the government\'s accounts; it convenes the Union Territory Level Bankers\' Committee, the only private-sector bank to do so. That gives it cheap, sticky deposits and a captive retail book (56% of J&K loans), but also a concentration in one security-sensitive region: tourism and security events move both growth and asset quality.' },
    { h: 'The stock already prices the recovery', p: `At ₹${n1(price)} the stock trades at ${n2(fwdPbNow)}x our FY28E book (after the ECL charge), ${n2(trailPbNow)}x Mar-26 book and ${n2(pNav)}x the bank's Jun-26 NAV of ₹${n2(Q1.navPerShare)}, against a forward median of ${n2(PB21.med)}x since Apr-2021. Even from Apr-2023, after the FY23 recovery year, the rule gives ${n2(post23[1])}x (₹${n0(X.tpAt(post23[1]))}). Justified P/B on ~13% ROE is ${n2(mv('jpb').mult)}x (₹${n0(mv('jpb').value)}): the stock is close to what a 13% ROE bank is worth. The value we would underwrite is ₹${n0(X.tpAt(post23[1]))}-${n0(mv('jpb').value)}, which brackets the price; the rule's target sits below it.` },
  ],
  keyRows: [['Advances (₹ cr)', 'aum', 'num'], ['Advances growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NII ÷ avg advances', 'nim', 'pct'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by early November 2026): whether NIM recovers from 3.28% toward the ~3.5% guided, and whether rest-of-India corporate growth slows.',
    'The Tier-I capital raise approved by shareholders on 21-Mar-2026 (₹750 cr QIP planned, "revising the quantum" upward): size and price; a raise below book would dilute book per share.',
    'ECL transition from 1-Apr-2027: the final one-time impact (guided below ₹1,600-1,700 cr) and how it is spread.',
    'Kotak Mahindra Bank\'s RBI approval (6-May-2026) to acquire up to 9.99%: any purchase would change the shareholder base; none disclosed by 30-Sep-2026.',
    'Completion of the 0.5% PNB MetLife stake sale (~₹120 cr) and any resumption of dividends (none for FY26).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QQ = SG.quarterly.filter(q => q.advJkl);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Advances: flat in FY19-FY22, ~15% a year since', unit: 'Net advances at March (₹ \'000 crore); FY27-29E GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Advances', ref: 'fin.aum', scale: 0.001, fmt: 'num' }], labels: 'all', source: 'Company earnings updates, Screener.in; GAM estimates' },
      { type: 'stacked', title: 'The rest of India took the growth in the year to Jun-2026', unit: 'Gross advances by region (₹ \'000 crore), quarter-end', x: QQ.map(q => q.q), series: [
        { name: 'J&K and Ladakh', values: QQ.map(q => Math.round(q.advJkl / 100) / 10), fmt: 'n1' },
        { name: 'Rest of India', values: QQ.map(q => Math.round(q.advRoi / 100) / 10), fmt: 'n1' },
      ], minLabel: 15, source: 'Earnings Update Jun-2026 p5, p8-9' },
    ] },
    { pair: [
      { type: 'column', title: 'Credit cost: 4% in FY20, about zero in FY24-26', unit: 'Provisions ÷ average advances (%); FY27-29E GAM', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', source: 'Company, Screener.in; GAM estimates' },
      { type: 'line', title: 'Yield falls faster than funding cost after the rate cuts', unit: 'Interest earned ÷ avg advances, interest expended ÷ avg funding, NII ÷ avg advances (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Yield (all interest ÷ advances)', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }, { name: 'NII ÷ advances', ref: 'fin.nim', fmt: 'pct' }], labels: 'ends', min: 3, max: 14, source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Book per share: dips in FY28E with the ECL charge', unit: 'Book value per share at March (₹, Screener basis)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'BVPS', ref: 'fin.bvps', fmt: 'num' }], labels: 'all', highlight: 'FY28E', source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'ROE peaked at 16% in FY24; ~13% from FY27E', unit: 'ROE and ROA on total assets (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: -20, max: 20, source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: 0.3-0.5x in 2021-22, ${n2(fwdPbNow)}x now`, unit: `Price ÷ next full-year book (x), neutral to the 2021-23 share issues; orange line = our ${pbMult}x`, x: fwdPb.filter(x => x[0] >= '2018-04-01').map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPb.filter(x => x[0] >= '2018-04-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: Math.round(PB21.med * 100) / 100, text: `Median since Apr-2021: ${n2(PB21.med)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book per share; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Anand Rathi (29-Jul-2026), GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P3.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
