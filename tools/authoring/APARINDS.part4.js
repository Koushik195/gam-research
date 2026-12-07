// Apar Industries report, part 4: Q1FY27 and the outlook, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./APARINDS.ctx');
const { C, D, F, A, b, n0, n1, n2, pc, Q1, SQ, ST, ttmOI, segM, shares } = X;
const OH = D.ownership, MG = C.management, G = C.guidance, F26 = C.fy26, OI = F26.otherIncome, FC = F26.financeCost;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: EBITDA +63%, profit +78%, a record quarter built mostly on oils',
  blocks: [
    { p: `Revenue rose ${Q1.revenueYoY}% to ₹${n0(Q1.revenue)} cr (domestic +36.9%, exports +12.4%; exports ${Q1.exportsPct}% of revenue, US ${Q1.usRevenueYoY}%). Company EBITDA rose ${Q1.ebitdaCoYoY}% to ₹${Q1.ebitdaCo} cr (${Q1.ebitdaCoMargin}%); on Screener's basis ₹${Q1.ebitdaScr} cr (${Q1.ebitdaScrMargin}%). Of the ₹313 cr EBITDA increase, ₹224 cr came from oils (₹105 cr to ₹${Q1.oilEbitda} cr), ₹52 cr from cables and ₹35 cr from conductors. Profit was ₹${Q1.pat} cr (EPS ₹${Q1.eps}, on 4.02 cr shares before the QIP). PL Capital had expected EBITDA of ₹542 cr and Nomura says EBITDA was 48% above its estimate. Working capital stayed at ${Q1.wcDays} days and utilisation at ${Q1.utilisation}.` },
    { exhibit: { type: 'table', title: 'What management said (Q4FY26 call, 28-May-2026; Q1FY27 call, 24-Jul-2026)', head: ['Topic', 'Statement'], wide: [1], rows: [
      ['Guidance', `${G.noGuidanceQ1}; standing medium-term guidance from May`],
      ['Conductors', `EBITDA ${G.conductorPerMt}; clearances deferred by customers without aluminium hedges are temporary (penalties for project delay)`],
      ['Oils', 'Q1 margin from contract-priced inventory sold at higher market prices; a ₹93 cr provision taken; inventory cut to limit a reversal; would not say whether margins repeat'],
      ['Cables', `${G.cableMargin}; ${G.cableGrowth}; US data-centre approvals; new US order inflow rising`],
      ['US tariffs', 'Section 232: 50% on aluminium, rod and conductors, assessed on the whole product; customers paying it; Section 301 for India ~10%'],
      ['Capex', `₹${n0(G.capexFy27)} cr in FY27: ${G.capexSplit}; utilisation ${G.utilisationQ4}`],
      ['Near term (May)', 'Short-term slowdown: high metal prices and premiums, freight and war premiums, manpower shortages; H2 usually stronger'],
    ], source: 'Q4FY26 and Q1FY27 call transcripts and updates (BSE)' } },
    { pair: [
      { type: 'column', title: 'Company EBITDA: ₹394 cr (Q1FY25) to ₹814 cr (Q1FY27)', unit: 'EBITDA post open-period forex (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA', values: SQ.map(q => q.ebitdaCo), fmt: 'num' }], labels: 'all', source: 'Company earnings-call updates' },
      { type: 'stacked', title: 'Division EBITDA by quarter: the Q1FY27 jump is oils', unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'Conductors', values: SQ.map(q => q.cdEbitda), fmt: 'num' }, { name: 'Oils', values: SQ.map(q => q.oilEbitda), fmt: 'num' }, { name: 'Cables', values: SQ.map(q => q.cbEbitda), fmt: 'num' }], minLabel: 80, source: 'Company earnings-call updates' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean books; profit swings with inventory gains and depends on supplier credit',
  blocks: [
    { p: `The audit opinion is unmodified (${F26.auditor}). One-offs are small: ₹${F26.exceptional} cr of exceptional labour-code charges in FY26 (${F26.exceptionalWhat}) plus ₹31 cr of Q4FY26 one-offs inside operating profit (${F26.q4OneOffs}). Other income was ₹${n1(OI.total)} cr in FY26 (interest ₹${n1(OI.interest)} cr, investment gains ₹${n1(OI.investmentGains)} cr, write-backs ₹${n1(OI.writtenBack)} cr, other ₹${n1(OI.misc)} cr); ₹${n0(ttmOI)} cr on Screener over the four quarters to Jun-2026. The bigger issues are timing and funding. Inventory gains and losses run through EBITDA (oils in Q1FY27; conductor hedging mismatches in other years), so one quarter says little. Finance cost was ₹${n1(FC.total)} cr in FY26, of which ₹${n1(FC.acceptances)} cr was interest on supplier-finance acceptances, ₹${n1(FC.otherBorrowingCost)} cr other borrowing costs, ₹${n1(FC.forex)} cr forex and only ₹${n1(FC.borrowings)} cr interest on borrowings: the business is financed by its suppliers' banks. Cash from operations was 50% of EBITDA in FY26 and negative in FY24.` },
    { exhibit: { type: 'table', title: 'Accounting checklist', head: ['Item', 'What we found', 'Flag'], wide: [1], rows: [
      ['Audit opinion', 'Unmodified (C N K & Associates LLP)', 'Green'],
      ['Exceptional items', '₹33 cr FY26 labour code (₹26 cr after tax, ~₹6 a share); none in Q1FY27', 'Green'],
      ['Inventory gains', 'Q1FY27 oil EBITDA ₹329 cr vs ₹84-105 cr a quarter in FY26; ₹93 cr provision already taken', 'Amber'],
      ['Acceptances in trade payables', '₹5,014 cr at Mar-2026 (₹4,080 cr a year earlier); interest ₹253 cr', 'Amber'],
      ['Forex', 'Open-period forex sits in finance cost; company EBITDA is "post open-period forex"; Screener reclassifies part of it', 'Watch'],
    ], source: 'AR FY26 notes 28, 33, 37; earnings-call updates' } },
    { callout: '**Accounting flag: GREEN; earnings-quality flag: AMBER.** Nothing is hidden, but the FY27 earnings base contains a one-quarter oil gain we treat as non-recurring in FY28-29E, and the reported net-debt figure understates the leverage carried in acceptances.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The Desai family held ${n2(OH.promoters)}% at Jun-2026 (no pledge): ${OH.named} The public held ${n2(OH.public)}% across ~${n0(OH.shareholders)} holders; DIIs ${n2(OH.diis)}% and FIIs ${n2(OH.fiis)}%. ${OH.afterQip}.` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a capable founding family, generous pay and a habit of raising equity at highs',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Leadership', `${MG.cmd}; ${MG.md}; ${MG.cfo}`, 'Good'],
      ['Execution', 'Revenue 3.6x in five years; premium mix 41% to 50%; US and European utility approvals; CARE upgrade to AA', 'Good'],
      ['Capital allocation', 'Capex rising to ₹1,500 cr; QIPs in Nov-2023 (₹1,000 cr) and Aug-2026 (₹2,500 cr) rather than more debt; payout ~25%', 'Fair'],
      ['Pay', MG.pay, 'Amber'],
      ['Disclosure', 'Quarterly division revenue, EBITDA, volumes, per-unit EBITDA, order books, premium mix and export mix; a division EBITDA-to-PAT bridge', 'Very good'],
      ['Guidance', 'Medium-term only (₹35-36k/MT conductors, 10-11% cables); none on Q1FY27 call during the QIP', 'Neutral'],
      ['Board', 'Seven directors, four independent, one woman (CARE, Mar-2026)', 'Adequate'],
    ], source: 'AR FY26; CARE (9-Sep-2026); company calls' } },
  ],
};

const pl = ST.find(s => s.broker === 'PL Capital'), adj = 4.0174 / shares; // PL's EPS is on 4.02 cr pre-QIP shares
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|num}} / ₹{{F.eps.1|num}} / ₹{{F.eps.2|num}}; below the street from FY28E',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (Screener basis; conductors ${segM('cd').map(n1).join(' / ')}%, oils ${segM('oil').map(n1).join(' / ')}%, cables ${segM('cb').map(n1).join(' / ')}%, less ₹{{as.unallocated.0|num}}-{{as.unallocated.2|num}} cr of unallocated costs); depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr; other income ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr; interest ₹{{F.interest.0|num}} / ₹{{F.interest.1|num}} / ₹{{F.interest.2|num}} cr; tax {{as.taxRate.0|pct}}; 4.19 cr shares. EPS grows ${pc((F.eps[0] / A.eps[b] - 1) * 100)} in FY27E (on the pro forma FY26 EPS of ₹${n2(A.eps[b])}), ${pc((F.eps[1] / F.eps[0] - 1) * 100)} in FY28E as the oil gain drops out, and ${pc((F.eps[2] / F.eps[1] - 1) * 100)} in FY29E.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Interest', ref: 'fin.interest' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; cash + investments net of debt in forecasts, before the QIP cash)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', 'PL Capital (25-Jul), as published', 'PL on 4.19 cr shares'], rows: [
      ['Revenue FY27E (₹ cr)', '{{F.sales.0|num}}', '28,296', '28,296'],
      ['Revenue FY28E (₹ cr)', '{{F.sales.1|num}}', '32,831', '32,831'],
      ['EBITDA FY28E (₹ cr)', '{{F.ebitda.1|num}}', '2,851', '2,851'],
      ['EPS FY27E (₹)', '{{F.eps.0|num}}', n1(pl.eps.FY27E), n1(pl.eps.FY27E * adj)],
      ['EPS FY28E (₹)', '{{F.eps.1|num}}', n1(pl.eps.FY28E), n1(pl.eps.FY28E * adj)],
      { hl: true, cells: ['**GAM vs PL, FY28E EPS (same share count)**', '', '', `**${pc((F.eps[1] / (pl.eps.FY28E * adj) - 1) * 100)}**`] },
    ], source: 'PL Capital Q1FY27 note (25-Jul-2026), read in full. Nomura (Jul-2026) expects a 19% EBITDA CAGR over FY26-29F (Moneycontrol summary); no EPS published in our sources.' } },
    { callout: `**Where we differ:** FY27E is close to PL. In FY28E we are lower because we take oils back to ~6.8% (PL keeps them higher) and hold conductor profit near ₹47,000/MT while PL lets EBITDA grow ~12%; Nomura's 19% EBITDA CAGR (FY26-29F) would put FY29 EBITDA at ₹3,240-3,480 cr (Screener or company FY26 base) vs our ₹{{F.ebitda.2|num}} cr. The bigger difference with the street, though, is the multiple, not the earnings.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
