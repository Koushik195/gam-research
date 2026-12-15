// JSW Energy report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./JSWENERGY.ctx');
const { C, D, F, n0, n1, n2, epsAdj, Q1, Q0, ebSep, T, W, H, O } = X;
const OH = D.ownership, CT = OH.categories, GV = C.governance, DG = D.governance, Q = C.q1fy27, F26 = C.fy26, OI = C.otherIncomeNote;
const yoy = (a, b) => `${a >= b ? '+' : '−'}${Math.abs(Math.round((a / b - 1) * 100))}%`;

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: 'Q1FY27: renewables EBITDA +23%, thermal −11%; profit to owners −37% as interest and depreciation catch up',
  blocks: [
    { p: `In the Jun-2026 quarter revenue was ₹5,207 cr (+1%) and operating EBITDA ₹2,873 cr (+3%, Screener). Thermal generation fell 6% to ${n0(Q1.thermalMu)} MU: a 17-day evacuation outage at Mahanadi (~184 MU, treated as force majeure) and Utkal's move from merchant sales to a long-term PPA cut thermal EBITDA 11% to ₹${n0(Q1.thermalEbitda)} cr. Renewables EBITDA rose 23% to ₹${n0(Q1.reEbitda)} cr on new wind and solar capacity even though hydro output fell 26% (weak snowfall in the Sutlej basin). Below EBITDA, depreciation (+20%) and finance cost (+16%) rose with the new plants, and minorities took ₹62 cr: profit to owners fell 37% to ₹${Q.patOwners} cr (EPS ₹${Q.dilutedEps}). The capital raise lowered company net debt to ₹${n0(Q.netDebt)} cr (${Q.ndEbitdaTtm}x trailing EBITDA incl. other income).` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Net generation (MU): thermal / renewables', `${n0(Q0.thermalMu)} / ${n0(Q0.reMu)}`, '–', `${n0(Q1.thermalMu)} / ${n0(Q1.reMu)}`, `${yoy(Q1.thermalMu, Q0.thermalMu)} / ${yoy(Q1.reMu, Q0.reMu)}`],
      ['Thermal EBITDA (before other income)', n0(Q0.thermalEbitda), '–', n0(Q1.thermalEbitda), yoy(Q1.thermalEbitda, Q0.thermalEbitda)],
      ['Renewables EBITDA incl. hydro', n0(Q0.reEbitda), '–', n0(Q1.reEbitda), yoy(Q1.reEbitda, Q0.reEbitda)],
      ['Revenue (Screener)', '5,143', '4,499', '5,207', '+1%'], ['Operating EBITDA (Screener)', '2,789', '2,250', '2,873', '+3%'],
      ['Other income', '271', '356', '232', '−14%'], ['Finance cost / depreciation', '1,306 / 739', '1,608 / 809', '1,519 / 890', '+16% / +20%'],
      ['Profit to owners', '743', '372', '471', '−37%'], ['Cash profit (company)', '–', '–', n0(Q.cashPat), '–'],
    ], source: 'Q1FY27 presentation (22-Jul-2026); Screener.in quarterly results. Profit to owners as reported (Screener profit-for-EPS schedule).' } },
    { exhibit: { type: 'table', title: 'What management said on 22-Jul-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['FY27 delivery', '~3 GW of renewables (1.1 GW done by 8-Jul; 1.5 GW in H1); FY28 "in the same range"'], ['Capex and funding', '₹20,000 cr in FY27; ~₹7,000 cr from equity and JSW Steel shares plus operating cash; ~₹7,500 cr of new debt'],
      ['Leverage', 'Net debt/EBITDA (operating) 4.95x; to stay below 5x through 2030'], ['Hydro', 'July generation above design; full-year design energy expected'],
      ['Mahanadi', 'Call option on the lenders\' 26% exercised; unit 4 (600 MW) 30-40% complete, COD FY28; units 5-6 (1,200 MW) undecided'],
      ['Storage', 'Bhavali pumped storage (MSEDCL) under way; Pune battery plant\'s first external order ~₹440 cr'], ['Acquisitions', 'Maruti Clean Coal (300 MW, EV ₹1,410 cr) and GE\'s Durgapur boiler business pending'],
    ], source: 'Q1FY27 earnings call transcript (filed 27-Jul-2026)' } },
    { callout: `**What we take from it:** Q1 and Q2 are the strongest quarters for wind and hydro (Q1FY26 alone was ~60% of FY26 profit to owners before the tax credit), so Q1FY27's ₹471 cr is not a run-rate. Our FY27E profit to owners of ₹${n0(F.pat[0])} cr assumes normal hydrology for the rest of the year, Mahanadi back to ~85% availability and ~2.85 GW of renewables added.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: FY26 profit was flattered by ₹1,016 cr of tax credits; minorities took ₹523 cr',
  blocks: [
    { p: `The FY26 accounts carry an unmodified audit opinion (Deloitte Haskins & Sells LLP). Five things to know before using reported profit: (1) **deferred-tax credits**: FY26 tax was a net credit of ₹776 cr (PBT ₹1,986 cr, profit ₹2,762 cr) because the company recognised ₹1,016 cr of deferred-tax assets on past losses of acquired companies (₹762 cr + ₹254 cr; AR FY26); total deferred-tax credit was ₹${n0(F26.deferredTaxCredit)} cr; (2) **minorities**: the lenders' 26% of JSW Mahanadi took ₹${F26.nci} cr of FY26 profit; Screener's "net profit" (₹2,762 cr) includes it, so we patch to profit to owners (₹${n0(F26.patOwners)} cr); (3) **exceptional items**: a ₹65 cr one-off loss in Q3FY26 (company; Screener's annual schedule nets to +₹61 cr); (4) **other income** (₹${n0(OI.total)} cr) includes ₹${n0(OI.writeBacks)} cr of write-backs (incl. ₹${n0(OI.gbiWriteBack)} cr of generation-based incentive and ₹${n0(OI.lpsProvisionWriteBack)} cr of late-payment provisions) that we do not repeat; (5) **capitalised interest**: interest on plants being built is added to their cost, so finance cost in the P&L jumps when they start up.` },
    { exhibit: { type: 'table', title: 'From Screener to our basis (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Net profit (Screener, before minorities)', '2,762', 'Company PAT'], ['Less: minorities', `−${F26.nci}`, 'Mainly the lenders\' 26% of JSW Mahanadi'],
      { hl: true, cells: ['**Profit to owners**', `**${n0(F26.patOwners)}**`, 'Our "net profit" (JSWENERGY.patch.js); EPS ₹12.21 on 183.35 cr shares (₹12.74 diluted on the year\'s average)'] },
      ['Less: deferred-tax assets recognised on past losses', '−1,016', 'AR FY26 (₹762 cr + ₹254 cr)'], ['Less: exceptional items (Screener, after tax)', '−41', '+₹61 cr pre-tax in Screener\'s schedule'],
      ['Profit to owners before one-offs', n0(epsAdj[2026] * 175.73), `EPS ₹${n2(epsAdj[2026])} on 175.73 cr shares: the basis of our own-P/E history`],
      ['Memo: write-backs inside other income', n0(OI.writeBacks), 'Not repeated in our forecasts'],
    ], source: 'AR FY26 (notes on other income, deferred tax and business combinations); Screener.in schedules; corporate presentation (May-2026); GAM' } },
    { exhibit: { type: 'table', title: 'Other income: what it was and what we forecast (₹ crore)', head: ['Part', 'FY26', 'FY27E-29E', 'Why'], wide: [3], rows: [
      ['Treasury: interest on deposits, mutual-fund and fair-value gains', n0(OI.interestDeposits + OI.mfGains + OI.fvGains), '550 / 450 / 450', '~5% on ~₹11,000 cr of liquid funds in FY27E (₹12,881 cr at Jun-2026 after the QIP and the JSW Steel sale), ~₹9,000 cr in FY28-29E'],
      ['Interest on loans and other financial assets (incl. late-payment surcharge)', n0(OI.interestLoans + OI.interestOtherFinAssets), '190 / 190 / 190', 'Held at the FY26 level'],
      ['JSW Steel dividend', n0(OI.dividendJswSteel), '14 / 14 / 14', '4.5 cr shares still held after the May-2026 sale, ~₹3 a share'],
      ['Lease income, scrap and miscellaneous', n0(OI.leaseIncome + OI.scrap + OI.misc), '130 / 130 / 130', 'Recurring items'],
      ['Write-backs (incentives, provisions) and FX gains', n0(OI.writeBacks + OI.fxGain), '0 / 0 / 0', 'Not forecast: one-off by nature'],
      { hl: true, cells: ['**Total**', `**${n0(OI.total)}**`, `**${F.otherIncome.map(n0).join(' / ')}**`, 'Built from parts; never a plug'] },
    ], source: 'AR FY26 note 23 (other income); GAM estimates' } },
    { callout: `**Our approach:** forecasts carry no exceptional items and no deferred-tax credits; tax is 24% of PBT plus minorities of ₹350-400 cr a year (falling only once the Mahanadi buy-out completes, at a price not yet disclosed), so our tax-plus-minorities line is ${AS_TAX()} of PBT. That is why our EPS (₹${F.eps.map(n2).join(' / ')}) is well below FY26's reported ₹12.21.` },
  ],
};
function AS_TAX() { return X.AS.taxRate.map(t => `${n1(t)}%`).join(' / '); }

module.exports = Object.assign(require('./JSWENERGY.part4b'), { quarter, quality });
