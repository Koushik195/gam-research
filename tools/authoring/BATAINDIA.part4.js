// Bata India report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs street.
const X = require('./BATAINDIA.ctx');
const { C, D, F, A, AS, SQ, n0, n1, pc1, b, OI26, FY26, Q1, BS, ST, GP, sa, sq } = X;
const G = C.guidance;
const yoy = (a, p) => pc1((a / p - 1) * 100);
const [q1a, q4, q1] = [sq('Q1FY26'), sq('Q4FY26'), sq('Q1FY27')];

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: `Q1FY27: revenue +${n1((Q1.revenue / Q1.revenueQ1FY26 - 1) * 100)}%, underlying PBT +${Math.round((Q1.adjPbt / Q1.adjPbtQ1FY26 - 1) * 100)}%: a third quarter of slow recovery`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'y/y'], rows: [
      ['Revenue', n0(q1a.consRev), n0(q4.consRev), n0(q1.consRev), yoy(q1.consRev, q1a.consRev)],
      ['EBITDA (Ind AS 116)', n0(q1a.consEbitda), n0(q4.consEbitda), n0(q1.consEbitda), yoy(q1.consEbitda, q1a.consEbitda)],
      ['EBITDA margin', q1a.consMarginPct + '%', q4.consMarginPct + '%', q1.consMarginPct + '%', ''],
      ['Exceptional items (pre-tax charge)', n1(q1a.exceptional), n1(q4.exceptional), n1(q1.exceptional), ''],
      ['Profit before tax, before exceptional items and FX (company)', n1(Q1.adjPbtQ1FY26), '–', n1(Q1.adjPbt), yoy(Q1.adjPbt, Q1.adjPbtQ1FY26)],
      { hl: true, cells: ['**Net profit**', `**${n0(q1a.consPat)}**`, `**${n0(q4.consPat)}**`, `**${n0(q1.consPat)}**`, `**${yoy(q1.consPat, q1a.consPat)}**`] },
      ['Franchise stores (period end)', String(q1a.franchiseStores), String(q4.franchiseStores), String(q1.franchiseStores), ''],
      ['Gross margin', Q1.grossMarginQ1FY26 + '%', '–', Q1.grossMarginPct + '%', '+130 bp'],
    ], source: 'Screener.in (consolidated quarterly results); Q1FY27 presentation (12-Aug-2026) and call (13-Aug-2026); MOSL results update (13-Aug-2026). Q4FY26 profit was cut by the ₹28.1 cr VRS charge and a ₹22.0 cr FX loss.' } },
    { bullets: [
      `**Growth:** revenue +3.9% (volume +${Q1.volumeGrowthPct}%, price/mix ~+1.6%); e-commerce +${Q1.ecomGrowthPct}%, bata.com +${Q1.bataComGrowthPct}%; franchise +28 stores in the quarter; Hush Puppies and Floatz ahead of the mass range, North Star weak while lines were cut (Elara, Axis).`,
      `**Margins:** gross margin +130 bp (+230 bp before the mix shift to franchise and online); advertising ×${Q1.adSpendX} y/y; employee cost −2% after VRS; EBITDA margin ${q1.consMarginPct}% vs ${q1a.consMarginPct}%. Profit growth came from lower depreciation (₹${Q1.dep} cr) and interest (₹${Q1.interest} cr) as leases on closed stores ran off, and from lower staff cost.`,
      `**No guidance:** ${G.none} ${G.ads}`,
      `**Costs:** ${G.rm} ${G.vendors}`,
      `**Network and product:** ${G.network} ${G.product}`,
      `**Leadership:** Sanjay Rao is CEO from 24-Aug-2026 and MD from 1-Oct-2026; Gunjan Shah's term ends on 30-Sep-2026 (Business Standard, 18-Jun-2026). An interim dividend of ₹${Q1.interimDividend} a share (₹321 cr) was declared with the results.`,
    ] },
    { callout: '**Why it matters:** Q1 confirms the repair (cleaner stock, more full-price sales, cost out) but not yet the growth. Volume +2.3% after a GST cut and with more franchise stores is modest. The test is Q3-Q4FY27, when the new range is in stores and the advertising step-up should show in company-store sales.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean audit, but "one-offs" every year and two accounting rules that flatter EBITDA',
  blocks: [
    { bullets: [
      `**Exceptional items recur.** VRS charges in FY24 (₹40.9 cr), FY25 (₹10.8 cr) and FY26 (₹42.4 cr), a labour-code charge (₹6.7 cr, FY26), a land gain (₹134.0 cr, FY25). Each is a one-off, but restructuring has been continuous for three years. We value on EPS before them (house practice) and do not forecast new ones; a new CEO may bring more.`,
      `**Other income includes lease gains.** FY26 other income before exceptional items ₹${n1(OI26.total)} cr: bank interest ₹${n1(OI26.bankInterest)} cr, unwinding of deposits ₹${n1(OI26.unwinding)} cr, **gains on lease terminations ₹${n1(OI26.leaseGains)} cr** (closing stores early books a gain under Ind AS 116; FY25 ₹${n1(OI26.leaseGainsFY25)} cr), fund gains ₹${n1(OI26.mfGains)} cr. We forecast ₹{{F.otherIncome.0|num}} / {{F.otherIncome.1|num}} / {{F.otherIncome.2|num}} cr as cash falls after the ₹34 dividend; Q1FY27 was ₹${Q1.otherIncome} cr.`,
      `**Ind AS 116** puts ~₹410 cr of store rent below EBITDA (right-of-use depreciation ₹291 cr, lease interest ₹117 cr). Compare PBT, not EBITDA, with pre-FY20 years and with franchise-heavy peers.`,
      `**The Hush Puppies licence is capitalised (Ind AS 38).** Minimum royalties were booked as a ₹257.8 cr intangible with a matching US-dollar liability, so ~₹51 cr a year of royalty shows as amortisation and interest, not opex (it flatters EBITDA by ~1.5 pp), and rupee moves create FX gains or losses (₹${n1(FY26.fxLossLicence)} cr loss in FY26).`,
      `**Cash conversion is good.** Operating cash ₹${n0(C.cashflow.FY26.cfo)} cr in FY26 vs EBITDA ₹${n0(A.ebitda[b])} cr (${Math.round(C.cashflow.FY26.cfo / A.ebitda[b] * 100)}%), helped by ₹107 cr less inventory; after lease and licence payments, ~₹${n0(C.cashflow.FY26.cfo - C.cashflow.FY26.capex - C.cashflow.FY26.leasePrincipal - C.cashflow.FY26.leaseInterest - C.cashflow.FY26.licencePrincipal - C.cashflow.FY26.licenceInterest)} cr was left.`,
      `**Tax** ~25.5% (statutory 25.17% plus disallowances).`,
    ] },
    { callout: `**Accounting flag: AMBER.** Unmodified audit by ${C.governance.auditor.split(' (')[0]}, full disclosure of exceptional items and related parties. AMBER because "one-off" charges have recurred for three years and two accounting rules (leases, the capitalised licence) move ~₹460 cr of rent and royalty below EBITDA: judge Bata on PBT and on cash after rent.` },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The global Bata group (${OH.promoters}) owns ${OH.categories.promoters}% (Jun-2026). Domestic institutions own ${OH.categories.dii}% (LIC ${OH.named['Life Insurance Corporation of India']}% and Mirae Asset funds ${OH.named['Mirae Asset Mutual Fund (schemes)']}% at Mar-2026), foreign investors ${OH.categories.fii}% and the public ${OH.categories.public}%. ${OH.trend}.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Holders', head: ['Holder', 'Stake'], wide: [0], rows: [['Bata (BN) B.V. (promoter, Jun-2026)', OH.categories.promoters + '%'], ['Life Insurance Corporation of India (Mar-2026)', OH.named['Life Insurance Corporation of India'] + '%'], ['Mirae Asset Mutual Fund schemes (Mar-2026)', OH.named['Mirae Asset Mutual Fund (schemes)'] + '%'], ['All domestic institutions (Jun-2026)', OH.categories.dii + '%'], ['Foreign portfolio investors (Jun-2026)', OH.categories.fii + '%'], ['Public and others (Jun-2026)', OH.categories.public + '%']], source: 'AR FY26 shareholding note (Mar-2026); shareholding pattern for the quarter ended 30-Jun-2026 (Screener.in categories)' } },
  { callout: '**Our read:** a strategic parent with a bare majority, which sold ~2.8% in 2022 (~₹613 cr at ~₹1,860 a share) but has not sold since. Two domestic institutions hold ~20%; if either keeps selling, it weighs on the stock regardless of earnings.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a clean board and audit; the issues are group fees and a CEO change',
  blocks: [
    { p: `${C.management.map(m => `${m.name}: ${m.role}`).join('; ')}. ${C.governance.board} Auditor: ${C.governance.auditor}.` },
    { verdicts: [
      ['Audit and accounts', 'Strong', C.governance.auditor + '.', 'Low accounting risk; exceptional items fully disclosed.'],
      ['Board', 'Moderate', 'Independent chairman (Ashwani Windlass); four of eight directors independent; two parent nominees.', 'Adequate; the parent controls strategy.'],
      ['Related parties and the parent', 'Moderate', `Technical fees, royalty and service fees of ₹${n0(GP.FY26.techFeesGFS + GP.FY26.royaltyBataBrands + GP.FY26.serviceFees)} cr in FY26 (+23%), reported as arm's length.`, 'A steady charge on minorities, rising faster than revenue.'],
      ['Succession', 'Moderate', 'Gunjan Shah (2021-26) cut costs and stock but did not restore growth; Sanjay Rao (ex-Nike, Zara) from Aug/Oct-2026.', 'New strategy risk; possible new restructuring costs.'],
      ['Capital allocation', 'Moderate', 'No debt, high payouts (₹34 a share in FY27), little capex; Hush Puppies licence renewed at ~₹258 cr of minimum royalties.', 'Shareholder-friendly, but cash is not being used to grow.'],
      ['Disclosure', 'Moderate', 'Quarterly presentations and calls; no like-for-like growth, store-count history or numerical guidance.', 'Investors cannot track company-store productivity.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (directors\' report, related-party note, corporate governance report); company calls; Business Standard (18-Jun-2026)' },
  ],
};

const mo = ST.find(s => s.broker === 'Motilal Oswal' && !s.pre), ax = ST.find(s => s.broker === 'Axis Securities' && !s.pre), el = ST.find(s => s.broker === 'Elara Securities');
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}, in line with MOSL, above Axis and Elara',
  blocks: [
    { p: `Revenue comes from the channel build (retail +${AS.build.retailGrowth.join('% / +')}%, non-retail +${AS.build.nonRetailGrowth.join('% / +')}%): {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}. EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (gross-margin gains and vendor savings partly spent on advertising and franchise margins). Depreciation ${AS.depRateOnGrossBlock}% of gross block (₹{{F.dep.0|num}} cr in FY27E = the Q1 run-rate), finance cost (leases and the licence) ₹{{F.interest.0|num}} / {{F.interest.1|num}} / {{F.interest.2|num}} cr, other income ₹{{F.otherIncome.0|num}} / {{F.otherIncome.1|num}} / {{F.otherIncome.2|num}} cr, tax ${AS.taxRate[0]}%, no exceptional items. FY27 dividends are the ₹34 already declared; 60% payout after. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Finance cost', ref: 'fin.interest' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n1' }, { name: 'Capex (cash + licence)', ref: 'fin.capex' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. FY24-26 reported profit includes exceptional items.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM FY27E', 'Street FY27E', 'GAM FY28E', 'Street FY28E', 'GAM FY29E', 'Street FY29E'], rows: [
      ['Revenue (₹ cr)', '{{F.sales.0|num}}', `${n0(mo.revenue.FY27E)} / ${n0(ax.revenue.FY27E)} / ${n0(el.revenue.FY27E)}`, '{{F.sales.1|num}}', `${n0(mo.revenue.FY28E)} / ${n0(ax.revenue.FY28E)} / ${n0(el.revenue.FY28E)}`, '{{F.sales.2|num}}', '–'],
      { hl: true, cells: ['**EPS (₹)**', '**{{F.eps.0|n1}}**', `**${n1(mo.eps.FY27E)} / ${n1(ax.eps.FY27E)} / ${n1(el.eps.FY27E)}**`, '**{{F.eps.1|n1}}**', `**${n1(mo.eps.FY28E)} / ${n1(ax.eps.FY28E)} / ${n1(el.eps.FY28E)}**`, '**{{F.eps.2|n1}}**', `**${n1(mo.eps.FY29E)} / ${n1(ax.eps.FY29E)} / ${n1(el.eps.FY29E)}**`] },
    ], source: 'MOSL (13-Aug-2026) / Axis Securities (14-Aug-2026) / Elara (20-Aug-2026) result updates. No dated consensus before 30-Sep-2026 was found.' } },
    { callout: `Our EPS is close to MOSL's and above Axis and Elara, mainly because we hold depreciation near the Q1 run-rate (Axis has more) and assume no further exceptional items. EPS compounds ~${Math.round(X.epsCagrFwd)}% a year over FY26-29E from the FY26 base before exceptional items (₹${n1(sa('FY26').epsBeforeExceptional)}), but FY29E (₹{{F.eps.2|n1}}) is still below FY23's ₹${n1(sa('FY23').epsBeforeExceptional)}.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
